import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Cog,
  Cpu,
  Disc,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
  Zap,
} from 'lucide-react';
import { BonusMockups } from './components/BonusMockups';
import { FaqAccordion } from './components/FaqAccordion';
import { HeroMockup } from './components/HeroMockup';
import { InsulationDiagram } from './components/InsulationDiagram';
import { OfferCard } from './components/OfferCard';
import { PurchaseNotifications } from './components/PurchaseNotifications';
import { Reveal } from './components/Reveal';
import { SafeImage } from './components/SafeImage';
import { SolutionMockup } from './components/SolutionMockup';
import {
  ATLAS_MODULES,
  MECHANIC_PROBLEMS,
  PRODUCT_CONFIG,
  type ModuleItem,
  type ProblemItem,
} from './config/product';

function renderProblemIcon(icon: ProblemItem['icon']) {
  const cls = 'h-5 w-5 text-[#F12832]';
  switch (icon) {
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={cls} aria-hidden="true" />;
    case 'disc':
      return <Disc className={cls} aria-hidden="true" />;
  }
}

function renderModuleIcon(icon: ModuleItem['icon']) {
  const cls = 'h-5 w-5 text-[#9FEF38]';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className={cls} aria-hidden="true" />;
    case 'thermometer':
      return <Thermometer className={cls} aria-hidden="true" />;
    case 'cog':
      return <Cog className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#254675] text-white">
      <main>
        {/* 1. PRIMEIRA DOBRA — HERO SECTION */}
        <section id="inicio" className="relative overflow-x-clip bg-[#254675] atlas-grid-surface">
          {/* Top Horizontal Red Banner */}
          <div className="bg-[#F12832] px-4 py-2.5 text-center shadow-md">
            <p className="inline-flex items-center justify-center gap-2 font-display text-sm sm:text-base font-extrabold tracking-[0.14em] text-white uppercase">
              <Zap className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
              <span>ACESSO À OFERTA SOMENTE HOJE !!</span>
            </p>
          </div>

          <div className="atlas-hero-glow">
            <div className="mx-auto max-w-[1160px] px-4 pb-16 pt-10 text-center sm:px-6 sm:pb-20 sm:pt-12 lg:pt-14">
              <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.35rem,5.4vw,4.35rem)] font-extrabold leading-[0.98] tracking-tight text-white uppercase">
                Domine o Diagnóstico de Veículos Híbridos e Elétricos
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-sm sm:text-base lg:text-[17px] font-bold leading-relaxed tracking-[0.02em] text-[#9FEF38] uppercase">
                Aprenda a identificar falhas, entender os sistemas e realizar diagnósticos com um guia prático desenvolvido para a rotina da oficina.
              </p>

              {/* Main Visual Mockup Composition */}
              <div className="mt-8 sm:mt-10">
                <HeroMockup />
              </div>

              {/* Highlight Line Below Mockup */}
              <p className="mt-6 font-display text-xl sm:text-2xl font-extrabold tracking-[0.06em] text-white uppercase">
                {PRODUCT_CONFIG.highlightsSummary}
              </p>

              {/* Primary Hero CTA */}
              <div className="mt-6 flex flex-col items-center justify-center gap-3">
                <a
                  href="#oferta"
                  className="inline-flex min-h-[54px] w-full max-w-[400px] items-center justify-center gap-2 rounded-xl bg-[#9FEF38] px-4 py-3.5 sm:px-7 sm:py-4 font-display text-[17px] sm:text-xl font-extrabold tracking-wide text-[#0f2340] uppercase shadow-[0_16px_38px_-10px_rgba(159,239,56,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b2f45d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#254675]"
                >
                  <span>QUERO ACESSAR O ATLAS AGORA</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-xs sm:text-[13px] text-[#c8d8ec]">
                  Guia digital · Consulta em celular, tablet ou computador
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SEÇÃO — O PROBLEMA DO MECÂNICO */}
        <section className="bg-[#193256] py-16 sm:py-22 border-t border-white/10">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.03] text-white uppercase">
                Você Está Preparado Para Atender Veículos Híbridos e Elétricos?
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#d7e4f5]">
                A tecnologia automotiva está evoluindo. Cada vez mais veículos híbridos e elétricos chegam às oficinas.
              </p>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#c6d7ec]">
                Mas muitos profissionais ainda encontram dificuldades para compreender os sistemas de alta tensão, diagnosticar falhas e realizar procedimentos de manutenção.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {MECHANIC_PROBLEMS.map((problem, idx) => (
                <Reveal key={problem.id} delayMs={idx * 45}>
                  <div className="flex h-full items-start gap-4 rounded-2xl bg-[#22416d] p-5 sm:p-6 ring-1 ring-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#F12832]/50">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F12832]/15">
                      {renderProblemIcon(problem.icon)}
                    </div>
                    <p className="pt-1 text-[15px] font-semibold leading-snug text-white">
                      {problem.title}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 text-center">
              <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#9FEF38] uppercase">
                O conhecimento técnico é o primeiro passo para atender essa nova realidade.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3. SEÇÃO — APRESENTAÇÃO DA SOLUÇÃO */}
        <section className="bg-[#254675] py-16 sm:py-22 border-t border-white/10 overflow-x-clip">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal className="mx-auto max-w-4xl text-center">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.02] text-white uppercase">
                Conheça o <span className="text-[#9FEF38]">Atlas do Mecânico</span>
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-[#e0eaf7]">
                Um guia técnico organizado para ajudar profissionais de oficina a compreender os principais sistemas dos veículos híbridos e elétricos, interpretar sintomas e estruturar diagnósticos com mais segurança e confiança.
              </p>
            </Reveal>

            <Reveal delayMs={70} className="mt-10 sm:mt-12">
              <SolutionMockup />
            </Reveal>
          </div>
        </section>

        {/* 4. SEÇÃO — OS 6 MÓDULOS */}
        <section id="modulos" className="bg-[#193256] py-16 sm:py-22 border-t border-white/10">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9FEF38] uppercase">
                Conteúdo estruturado
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.02] text-white uppercase">
                Os 6 Módulos Técnicos do Atlas
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#cfe0f4]">
                Cada módulo aborda um sistema essencial dos veículos híbridos e elétricos, com foco em raciocínio prático de diagnóstico.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ATLAS_MODULES.map((mod, idx) => (
                <Reveal key={mod.number} delayMs={(idx % 3) * 55}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#22416d] ring-1 ring-white/12 transition-all duration-200 hover:-translate-y-1 hover:ring-[#9FEF38]/55">
                    {/* Visual Header */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#122642]">
                      {mod.useDiagram ? (
                        <InsulationDiagram />
                      ) : (
                        <SafeImage
                          src={mod.image || ''}
                          alt={mod.imageAlt || mod.title}
                          fallbackLabel={`Módulo ${mod.number}`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#22416d] to-transparent" />
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-6 pt-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold tracking-wider text-[#9FEF38] tabular-nums">
                          MÓDULO {mod.number}
                        </span>
                        {renderModuleIcon(mod.icon)}
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl font-extrabold leading-[1.06] text-white uppercase">
                        {mod.title}
                      </h3>

                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#d7e4f5]">
                        {mod.description}
                      </p>

                      {/* Unboxed metadata topics */}
                      <div className="mt-auto pt-5">
                        <div className="border-t border-white/10 pt-3.5 text-xs font-medium text-[#b9cde6]">
                          {mod.topics.map((topic, tIdx) => (
                            <span key={topic}>
                              {tIdx > 0 && (
                                <span aria-hidden="true" className="mx-1.5 text-[#9FEF38]">
                                  ·
                                </span>
                              )}
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SEÇÃO — BÔNUS EXCLUSIVOS */}
        <section id="bonus" className="bg-[#254675] py-16 sm:py-22 border-t border-white/10">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
            <div className="mb-10 text-center">
              <div className="mx-auto mb-4 inline-block bg-[#F12832] px-4 py-1.5 font-display text-sm font-extrabold tracking-[0.14em] text-white uppercase">
                Bônus Inclusos no Acesso
              </div>
              <h2 className="mx-auto max-w-3xl font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.02] text-white uppercase">
                E Ainda Tem Mais! Você Também Recebe <span className="text-[#9FEF38]">2 Bônus.</span>
              </h2>
            </div>

            <BonusMockups />
          </div>
        </section>

        {/* 6. SEÇÃO — OFERTA ESPECIAL */}
        <section
          id="oferta"
          className="relative bg-[#142a4a] py-16 sm:py-24 border-t border-white/10 atlas-offer-glow"
        >
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
            <Reveal className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.02] text-white uppercase">
                Tenha o Seu <span className="text-[#9FEF38]">Atlas do Mecânico!</span>
              </h2>
            </Reveal>

            <Reveal delayMs={60}>
              <OfferCard />
            </Reveal>
          </div>
        </section>

        {/* 9. SEÇÃO — PERGUNTAS FREQUENTES */}
        <section id="duvidas" className="bg-[#254675] py-16 sm:py-22 border-t border-white/10">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6">
            <Reveal className="mb-10 text-center">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.03] text-white uppercase">
                Perguntas Frequentes
              </h2>
              <p className="mt-3 text-[15px] text-[#d0e0f3]">
                Tire suas dúvidas sobre o formato e o conteúdo do Atlas do Mecânico.
              </p>
            </Reveal>

            <Reveal delayMs={50}>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#122642] py-10">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white uppercase">
                Atlas do Mecânico
              </span>
              <p className="mt-1 text-xs text-[#b5cae4]">
                Híbridos e Elétricos · Material técnico digital para referência profissional.
              </p>
            </div>

            <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#c9d9ee]">
              <a href="#modulos" className="hover:text-white transition-colors">
                Módulos
              </a>
              <a href="#bonus" className="hover:text-white transition-colors">
                Bônus
              </a>
              <a href="#oferta" className="hover:text-white transition-colors">
                Oferta
              </a>
              <a href="#duvidas" className="hover:text-white transition-colors">
                Perguntas Frequentes
              </a>
            </nav>
          </div>

          <div className="mt-7 border-t border-white/10 pt-5 text-center md:flex md:items-center md:justify-between md:text-left text-[11.5px] leading-relaxed text-[#9cb4d3]">
            <p>
              © {currentYear} Atlas do Mecânico. Todos os direitos reservados.
            </p>
            <p className="mt-2 md:mt-0">
              Aviso técnico: procedimentos específicos devem sempre ser confirmados na documentação oficial do fabricante.
            </p>
          </div>
        </div>
      </footer>

      <PurchaseNotifications />
    </div>
  );
}
