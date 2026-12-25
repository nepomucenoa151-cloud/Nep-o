import { SafeImage } from './SafeImage';

const HERO_MOCKUP_IMAGE = '/assets/aistudio/Atlas_do_Mec_nico__Guia_Digital_H_brido_0c57afd0.png';

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[1040px] select-none px-1 py-2 sm:py-4">
      {/* Ground shadow glow beneath mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-0 h-12 rounded-full bg-[#091628]/70 blur-2xl"
      />

      <div className="mockup-shadow-lg relative overflow-hidden rounded-2xl ring-1 ring-white/15 bg-[#0e2a50]">
        <SafeImage
          src={HERO_MOCKUP_IMAGE}
          alt="Atlas do Mecânico — Guia Técnico Digital para Veículos Híbridos e Elétricos com tablet, smartphone, checklist de recepção e tabela de códigos DTC"
          fallbackLabel="Atlas do Mecânico — Híbridos e Elétricos"
          loading="eager"
          className="block h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}
