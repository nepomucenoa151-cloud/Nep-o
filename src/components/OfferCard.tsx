import { useState } from 'react';
import { ArrowRight, Check, Info, Lock, Zap } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';

interface CheckoutButtonProps {
  label: string;
  className?: string;
  size?: 'lg' | 'xl';
}

export function CheckoutButton({ label, className = '', size = 'lg' }: CheckoutButtonProps) {
  const [showConfigNotice, setShowConfigNotice] = useState(false);
  const url = PRODUCT_CONFIG.checkoutUrl.trim();
  const isConfigured = url.startsWith('http://') || url.startsWith('https://');

  const sizeClass =
    size === 'xl'
      ? 'px-8 py-4.5 text-lg sm:text-xl'
      : 'px-7 py-4 text-base sm:text-lg';

  const baseClass = `inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#9FEF38] font-display font-extrabold tracking-wide text-[#0f2340] uppercase shadow-[0_14px_34px_-10px_rgba(159,239,56,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b2f45d] active:translate-y-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#193256] ${sizeClass} ${className}`;

  if (isConfigured) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <span>{label}</span>
        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <button
        type="button"
        onClick={() => setShowConfigNotice(true)}
        className={baseClass}
      >
        <span>{label}</span>
        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
      </button>
      {showConfigNotice && (
        <div
          role="status"
          className="flex max-w-md items-start gap-2.5 rounded-xl bg-[#10233d] px-4 py-3 text-left text-xs leading-relaxed text-[#d7e4f5] ring-1 ring-[#9FEF38]/40"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9FEF38]" aria-hidden="true" />
          <span>
            Configure o link da sua página de pagamento na variável{' '}
            <code className="font-mono font-semibold text-[#9FEF38]">CHECKOUT_URL</code> em{' '}
            <code className="font-mono text-white">src/config/product.ts</code> para ativar o redirecionamento direto.
          </span>
        </div>
      )}
    </div>
  );
}

export function OfferCard() {
  const includedItems = [
    '6 MÓDULOS TÉCNICOS',
    '2 BÔNUS EXCLUSIVOS',
    '+ CHECKLIST DE RECEPÇÃO',
    '+ TABELA DE CONSULTA RÁPIDA (20 DTCs)',
    '+ ACESSO DIGITAL IMEDIATO NO SEU EMAIL',
    '+ BÔNUS EXTRA - SURPRESA',
  ];

  return (
    <div className="mockup-shadow-lg mx-auto w-full max-w-[600px] overflow-hidden rounded-2xl bg-[#193256] ring-1 ring-[#9FEF38]/40">
      {/* Strong red commercial top strip */}
      <div className="flex items-center justify-center gap-2 bg-[#F12832] px-4 py-2.5 font-display text-sm font-bold tracking-[0.12em] text-white uppercase">
        <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
        <span>Oferta Especial · Acesso Digital</span>
      </div>

      <div className="px-6 py-8 sm:px-10 sm:py-10 text-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white uppercase">
          {PRODUCT_CONFIG.brand}
        </h3>
        <p className="mt-1 font-display text-lg font-bold tracking-[0.12em] text-[#9FEF38] uppercase">
          {PRODUCT_CONFIG.edition}
        </p>

        {/* Included checklist */}
        <ul className="mx-auto mt-7 max-w-[420px] space-y-3 text-left">
          {includedItems.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm sm:text-[15px] font-semibold text-[#eaf2fc]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9FEF38]/15 text-[#9FEF38]">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Divider */}
        <div className="my-7 h-px w-full bg-white/12" />

        {/* Price display */}
        <p className="text-xs font-semibold tracking-[0.12em] text-[#bfd3ee] uppercase">
          {PRODUCT_CONFIG.paymentLabel} · {PRODUCT_CONFIG.accessLabel}
        </p>
        <div className="mt-2 font-display text-6xl sm:text-7xl font-extrabold leading-none tracking-tight text-white tabular-nums">
          {PRODUCT_CONFIG.price}
        </div>

        {/* Big CTA */}
        <div className="mt-7 flex justify-center">
          <CheckoutButton
            label="QUERO MEU ATLAS AGORA!"
            size="xl"
            className="sm:w-full"
          />
        </div>

        {/* Exact required footer line under button */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs leading-relaxed text-[#c6d6eb]">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#9FEF38]" aria-hidden="true" />
          <span>{PRODUCT_CONFIG.trustLine}</span>
        </div>
      </div>
    </div>
  );
}
