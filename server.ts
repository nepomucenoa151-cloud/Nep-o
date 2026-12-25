import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const MAX_STORED_PURCHASES = 25;

interface PublicPurchaseNotification {
  id: string;
  firstName: string;
  city: string;
  state: string;
  productName: string;
  confirmedAt: string;
}

const recentPurchases: PublicPurchaseNotification[] = [];
const seenOrderIds = new Set<string>();

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function extractFirstName(fullName: unknown): string {
  const cleaned = sanitizeText(fullName, 64);
  if (!cleaned) return '';
  const first = cleaned.split(' ')[0] ?? '';
  if (!first) return '';
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase().slice(0, 23);
}

function isApprovedStatus(rawStatus: unknown): boolean {
  if (typeof rawStatus !== 'string') return false;
  const normalized = rawStatus.trim().toUpperCase();
  const approvedValues = new Set([
    'PAID',
    'APPROVED',
    'PURCHASE_APPROVED',
    'PURCHASE_COMPLETE',
    'COMPLETED',
    'COMPLETE',
    'CONFIRMED',
    'ORDER_APPROVED',
    'ORDER_PAID',
  ]);
  return approvedValues.has(normalized);
}

function timingSafeSecretMatch(provided: string, expected: string): boolean {
  const providedHash = crypto.createHash('sha256').update(provided, 'utf8').digest();
  const expectedHash = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(providedHash, expectedHash);
}

function getRequestWebhookSecret(req: Request): string {
  const customHeader = req.get('x-webhook-secret');
  if (customHeader) return customHeader.trim();

  const hotmartHeader = req.get('x-hotmart-hottok');
  if (hotmartHeader) return hotmartHeader.trim();

  const authHeader = req.get('authorization');
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }

  return '';
}

function asRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function parseWebhookPayload(body: unknown): {
  orderId: string;
  approved: boolean;
  notification: PublicPurchaseNotification | null;
} {
  const root = asRecord(body);
  const data = asRecord(root.data);
  const buyer = asRecord(data.buyer);
  const purchase = asRecord(data.purchase);
  const productObj = asRecord(data.product);
  const address = asRecord(buyer.address);

  // Hotmart v2 format
  if (root.event === 'PURCHASE_APPROVED' || root.event === 'PURCHASE_COMPLETE') {
    const firstName = extractFirstName(buyer.name);
    const orderId = sanitizeText(purchase.transaction ?? root.id, 80);
    const city = sanitizeText(address.city, 32);
    const state = sanitizeText(address.state, 2).toUpperCase();
    const productName = sanitizeText(productObj.name, 60) || 'Atlas do Mecânico';
    return {
      orderId,
      approved: true,
      notification: firstName
        ? {
            id: crypto.randomUUID(),
            firstName,
            city,
            state,
            productName,
            confirmedAt: new Date().toISOString(),
          }
        : null,
    };
  }

  // Kiwify format
  if (root.order_status || root.Customer || root.Product) {
    const customer = asRecord(root.Customer);
    const kiwifyProduct = asRecord(root.Product);
    const approved = isApprovedStatus(root.order_status);
    const firstName = extractFirstName(customer.full_name ?? customer.first_name);
    const orderId = sanitizeText(root.order_id ?? root.order_ref, 80);
    const city = sanitizeText(customer.city, 32);
    const state = sanitizeText(customer.state, 2).toUpperCase();
    const productName = sanitizeText(kiwifyProduct.product_name, 60) || 'Atlas do Mecânico';
    return {
      orderId,
      approved,
      notification:
        approved && firstName
          ? {
              id: crypto.randomUUID(),
              firstName,
              city,
              state,
              productName,
              confirmedAt: new Date().toISOString(),
            }
          : null,
    };
  }

  // Cakto / Eduzz / generic webhook format
  const customer = asRecord(data.customer ?? root.customer ?? root.buyer);
  const custAddr = asRecord(customer.address ?? root.address);
  const status = root.event ?? root.status ?? data.status ?? purchase.status;
  const approved = isApprovedStatus(status);
  const firstName = extractFirstName(customer.name ?? root.name ?? data.name);
  const orderId = sanitizeText(root.orderId ?? root.order_id ?? data.id ?? root.id, 80);
  const city = sanitizeText(customer.city ?? custAddr.city ?? root.city, 32);
  const state = sanitizeText(customer.state ?? custAddr.state ?? root.state, 2).toUpperCase();
  const productField = asRecord(root.product);
  const productName =
    sanitizeText(
      productObj.name ?? productField.name ?? (typeof root.product === 'string' ? root.product : ''),
      60,
    ) || 'Atlas do Mecânico';

  return {
    orderId,
    approved,
    notification:
      approved && firstName
        ? {
            id: crypto.randomUUID(),
            firstName,
            city,
            state,
            productName,
            confirmedAt: new Date().toISOString(),
          }
        : null,
  };
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '128kb' }));

// Public read endpoint — exposes strictly non-sensitive display data of confirmed purchases
app.get('/api/notifications/recent', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ notifications: recentPurchases });
});

// Authenticated webhook receiver for real payment confirmations
app.post('/api/webhooks/purchase', (req: Request, res: Response) => {
  const configuredSecret = (process.env.WEBHOOK_SECRET ?? '').trim();
  if (!configuredSecret) {
    res.status(503).json({ error: 'Webhook secret not configured on server' });
    return;
  }

  const providedSecret = getRequestWebhookSecret(req);
  if (!providedSecret || !timingSafeSecretMatch(providedSecret, configuredSecret)) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const { orderId, approved, notification } = parseWebhookPayload(req.body);
  if (!approved || !notification) {
    res.status(200).json({ accepted: false, reason: 'event_ignored' });
    return;
  }

  if (orderId && seenOrderIds.has(orderId)) {
    res.status(200).json({ accepted: false, reason: 'duplicate_order' });
    return;
  }

  if (orderId) {
    seenOrderIds.add(orderId);
    if (seenOrderIds.size > MAX_STORED_PURCHASES * 4) {
      const oldest = seenOrderIds.values().next().value;
      if (oldest) seenOrderIds.delete(oldest);
    }
  }

  recentPurchases.unshift(notification);
  if (recentPurchases.length > MAX_STORED_PURCHASES) {
    recentPurchases.length = MAX_STORED_PURCHASES;
  }

  res.status(200).json({ accepted: true, id: notification.id });
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
