import { useState } from 'react';
import { Maximize2, Pause, Play, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface CarouselSlide {
  id: string;
  label: string;
  subtitle: string;
  src: string;
  alt: string;
}

const MODULE_SLIDES: CarouselSlide[] = [
  {
    id: 'mod-1',
    label: 'Módulo 01',
    subtitle: 'Desenergização e Segurança HV',
    src: '/assets/modules/modulo-1.png',
    alt: 'Prévia das páginas do Módulo 1 — Protocolo de desenergização e segurança em alta tensão',
  },
  {
    id: 'mod-2',
    label: 'Módulo 02',
    subtitle: 'Bateria 12V e Conversor DC-DC',
    src: '/assets/modules/modulo-2.png',
    alt: 'Prévia das páginas do Módulo 2 — Bateria auxiliar 12V e diagnóstico do conversor DC-DC',
  },
  {
    id: 'mod-4',
    label: 'Módulo 04',
    subtitle: 'Arrefecimento de Baterias e Inversores',
    src: '/assets/modules/modulo-4.png',
    alt: 'Prévia das páginas do Módulo 4 — Arrefecimento de baterias e inversores',
  },
  {
    id: 'mod-6',
    label: 'Módulo 06',
    subtitle: 'Degradação e Desbalanceamento de Células',
    src: '/assets/modules/modulo-6.png',
    alt: 'Prévia das páginas do Módulo 6 — Diagnóstico de degradação e desbalanceamento de células',
  },
];

export function SolutionMockup() {
  const [paused, setPaused] = useState(false);
  const [zoomSlide, setZoomSlide] = useState<CarouselSlide | null>(null);

  // Duplicate list once for seamless continuous CSS loop (-50% translateX)
  const loopSlides = [...MODULE_SLIDES, ...MODULE_SLIDES];

  return (
    <>
      <div className="w-full">
        {/* Clean control row */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-[#cfe0f4]">
            Prévia das páginas internas · Passe o mouse para pausar ou clique para ampliar
          </p>
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-[#193256] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#9FEF38] hover:text-[#9FEF38] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9FEF38]"
            aria-label={paused ? 'Retomar rolagem automática do carrossel' : 'Pausar rolagem automática do carrossel'}
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{paused ? 'Continuar' : 'Pausar'}</span>
          </button>
        </div>

        {/* Continuous side-by-side carousel track with soft edge fade */}
        <div className="atlas-marquee-wrapper relative overflow-hidden rounded-2xl py-2">
          {/* Left/Right edge gradients blending smoothly into section canvas #254675 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-[#254675] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-16 bg-gradient-to-l from-[#254675] to-transparent"
          />

          <div className="atlas-marquee-track" data-paused={paused}>
            {loopSlides.map((slide, index) => (
              <div
                key={`${slide.id}-${index}`}
                className="shrink-0 pr-4 sm:pr-6"
              >
                <button
                  type="button"
                  onClick={() => setZoomSlide(slide)}
                  className="group mockup-shadow-md flex w-[285px] sm:w-[370px] lg:w-[410px] flex-col overflow-hidden rounded-2xl bg-[#132946] text-left ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-1 hover:ring-[#9FEF38]/65 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9FEF38]"
                  aria-label={`Ampliar prévia do ${slide.label}: ${slide.subtitle}`}
                >
                  <div className="relative aspect-[1312/1199] w-full overflow-hidden bg-[#0c1b30]">
                    <SafeImage
                      src={slide.src}
                      alt={slide.alt}
                      fallbackLabel={slide.label}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d1f38]/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox modal to inspect high-res pages */}
      {zoomSlide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081322]/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="carousel-zoom-title"
          onClick={() => setZoomSlide(null)}
        >
          <div
            className="mockup-shadow-lg relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#132946] ring-1 ring-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0e2038] px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] font-bold text-[#9FEF38] uppercase">
                  {zoomSlide.label}
                </p>
                <h3 id="carousel-zoom-title" className="font-display text-xl sm:text-2xl font-extrabold text-white uppercase">
                  {zoomSlide.subtitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomSlide(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9FEF38]"
                aria-label="Fechar ampliação"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-auto bg-[#0b182b] p-3 sm:p-4">
              <SafeImage
                src={zoomSlide.src}
                alt={zoomSlide.alt}
                fallbackLabel={zoomSlide.label}
                className="mx-auto block h-auto max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
