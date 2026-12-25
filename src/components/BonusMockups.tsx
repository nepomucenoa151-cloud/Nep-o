import { Check, ClipboardCheck, Table2 } from 'lucide-react';
import { DTC_REFERENCE_LIST } from '../config/product';
import { Reveal } from './Reveal';

export function BonusMockups() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* BONUS 01 — Checklist de Recepção */}
      <Reveal>
        <article className="flex h-full flex-col rounded-2xl bg-[#193256] p-6 sm:p-8 ring-1 ring-white/12 transition-transform duration-200 hover:-translate-y-1">
          {/* Mockup visual sheet */}
          <div className="mockup-shadow-md relative mx-auto mb-7 w-full max-w-[420px] rounded-xl bg-white p-5 text-[#132946]">
            <div className="flex items-start justify-between border-b-2 border-[#254675] pb-3">
              <div>
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#F12832] uppercase">
                  Ficha Técnica · Bônus 01
                </span>
                <h4 className="font-display text-xl font-extrabold leading-none text-[#132946] uppercase mt-0.5">
                  Checklist de Recepção
                </h4>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Veículos Híbridos e Elétricos (HEV / PHEV / BEV)
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#254675] text-[#9FEF38]">
                <ClipboardCheck className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-medium text-slate-500">
              <div className="border-b border-dashed border-slate-300 pb-1">Veículo: _______________</div>
              <div className="border-b border-dashed border-slate-300 pb-1">Km / Placa: ____________</div>
            </div>

            <div className="mt-3.5 space-y-2">
              {[
                'Registro de relatos e sintomas informados pelo cliente',
                'Verificação visual de cabos e conectores laranjas (HV)',
                'Medição da bateria auxiliar de 12V antes de energizar',
                'Nível do arrefecimento do inversor e da bateria',
                'Varredura inicial e anotação de todos os códigos DTC',
              ].map((line) => (
                <div key={line} className="flex items-start gap-2 text-[11.5px] leading-snug text-slate-800">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] bg-[#254675] text-[#9FEF38]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#9FEF38]">
              <span>BÔNUS 01</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-white/75">Ficha prática</span>
            </div>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-white uppercase">
              Checklist de Recepção
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#d7e4f5]">
              Uma ficha prática para organizar a entrada de veículos híbridos e elétricos, registrar sintomas, dados do veículo e verificações iniciais.
            </p>
          </div>
        </article>
      </Reveal>

      {/* BONUS 02 — Tabela de Consulta Rápida de DTCs */}
      <Reveal delayMs={80}>
        <article className="flex h-full flex-col rounded-2xl bg-[#193256] p-6 sm:p-8 ring-1 ring-white/12 transition-transform duration-200 hover:-translate-y-1">
          {/* Mockup visual DTC sheet */}
          <div className="mockup-shadow-md relative mx-auto mb-7 w-full max-w-[420px] rounded-xl bg-white p-5 text-[#132946]">
            <div className="flex items-start justify-between border-b-2 border-[#254675] pb-3">
              <div>
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#F12832] uppercase">
                  Tabela de Referência · Bônus 02
                </span>
                <h4 className="font-display text-xl font-extrabold leading-none text-[#132946] uppercase mt-0.5">
                  Consulta Rápida de DTCs
                </h4>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  20 códigos de sistemas híbridos e elétricos
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F12832] text-white">
                <Table2 className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">
              <div className="grid grid-cols-[62px_1fr] bg-[#254675] px-2.5 py-1.5 text-[10px] font-bold tracking-wide text-white uppercase">
                <span>Código</span>
                <span>Descrição / Ponto inicial</span>
              </div>
              <div className="divide-y divide-slate-200 text-[10.5px]">
                {DTC_REFERENCE_LIST.slice(0, 5).map((item) => (
                  <div key={item.code} className="grid grid-cols-[62px_1fr] items-baseline gap-1 px-2.5 py-1.5">
                    <span className="font-mono font-bold text-[#F12832] tabular-nums">{item.code}</span>
                    <span className="truncate text-slate-700 font-medium">{item.description}</span>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 px-2.5 py-1.5 text-center font-mono text-[10px] font-semibold text-[#254675]">
                + 15 códigos adicionais na tabela completa
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#9FEF38]">
              <span>BÔNUS 02</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-white/75 tabular-nums">20 códigos DTC</span>
            </div>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-white uppercase">
              Tabela de Consulta Rápida de DTCs
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#d7e4f5]">
              Uma tabela de referência com 20 códigos relacionados a sistemas híbridos e elétricos, suas descrições e primeiros pontos de investigação.
            </p>
          </div>
        </article>
      </Reveal>
    </div>
  );
}
