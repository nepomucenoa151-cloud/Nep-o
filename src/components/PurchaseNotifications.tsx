import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface PurchaseNotification {
  id: string;
  firstName: string;
  city: string;
  state: string;
  productName: string;
  confirmedAt: string;
}

const POLL_INTERVAL_MS = 30_000;
const CYCLE_INTERVAL_MS = 10_000;
const VISIBLE_DURATION_MS = 6_000;

function formatRelativeTime(isoDate: string): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return 'Agora mesmo';
  const diffMinutes = Math.floor((Date.now() - timestamp) / 60_000);
  if (diffMinutes < 1) return 'Agora mesmo';
  if (diffMinutes < 60) return `Há ${diffMinutes} min`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `Há ${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return diffDays === 1 ? 'Há 1 dia' : `Há ${diffDays} dias`;
}

export function PurchaseNotifications() {
  const [items, setItems] = useState<PurchaseNotification[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Poll confirmed real purchases from backend webhook queue
  useEffect(() => {
    let active = true;

    async function fetchNotifications() {
      try {
        const res = await fetch('/api/notifications/recent', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { notifications?: PurchaseNotification[] };
        if (active && Array.isArray(data.notifications)) {
          setItems(data.notifications);
        }
      } catch {
        // Silent fallback when endpoint is temporarily unavailable
      }
    }

    fetchNotifications();
    const pollTimer = window.setInterval(fetchNotifications, POLL_INTERVAL_MS);
    return () => {
      active = false;
      window.clearInterval(pollTimer);
    };
  }, []);

  // Show confirmed purchase notifications on a 10-second cycle in the bottom-right corner
  useEffect(() => {
    if (dismissed || items.length === 0) {
      setIsVisible(false);
      return;
    }

    let hideTimer: number | undefined;

    const showToast = () => {
      setIsVisible(true);
      hideTimer = window.setTimeout(() => {
        setIsVisible(false);
      }, VISIBLE_DURATION_MS);
    };

    const initialTimer = window.setTimeout(showToast, 2_000);
    const cycleTimer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
      showToast();
    }, CYCLE_INTERVAL_MS);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(cycleTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [items, dismissed]);

  if (dismissed || items.length === 0) {
    return null;
  }

  const current = items[currentIndex % items.length];
  const location = current.city
    ? current.state
      ? `${current.city} · ${current.state}`
      : current.city
    : '';

  return (
    <aside
      aria-live="polite"
      aria-label="Notificação de compra confirmada"
      className={`fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-[330px] transition-all duration-300 ease-out sm:bottom-6 sm:right-6 ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <div className="mockup-shadow-md flex items-start gap-3 rounded-2xl bg-[#132946] p-3.5 text-white ring-1 ring-[#9FEF38]/40">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9FEF38]/15 text-[#9FEF38]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1 pr-1">
          <p className="text-[13px] font-bold leading-snug text-white">
            {current.firstName}
            {location ? <span className="font-normal text-[#bfd3ee]"> · {location}</span> : null}
          </p>
          <p className="mt-0.5 truncate text-xs text-[#d7e4f5]">
            Adquiriu {current.productName}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#9FEF38]">
            Compra confirmada · {formatRelativeTime(current.confirmedAt)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9FEF38]"
          aria-label="Fechar notificações"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
