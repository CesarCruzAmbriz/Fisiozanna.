import { ShieldCheck, Smartphone } from 'lucide-react';
import { ASSETS, CARE_PLUS_ITEMS } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

const SESSION_PILLARS = [
  {
    index: '01',
    title: 'Atención multi-terapeuta',
    description: '1 a 3 especialistas simultáneos en cada sesión.',
    bg: 'bg-[#F4FAEA]',
    badge: 'bg-[#6E9F29]',
  },
  {
    index: '02',
    title: 'PediaSuit, Spider y ortesis dinámicas',
    description: 'Tecnología pionera para alineación y control postural.',
    bg: 'bg-[#EAF5FC]',
    badge: 'bg-[#3A8FD6]',
  },
  {
    index: '03',
    title: 'Resultados en video',
    description: 'Evidencia de logros al finalizar cada cita.',
    bg: 'bg-[#FFF6E0]',
    badge: 'bg-[#D9910D]',
  },
  {
    index: '04',
    title: 'Seguimiento en casa',
    description: 'Hoja de estrategias compartida en tu chat familiar.',
    bg: 'bg-[#FFF0EC]',
    badge: 'bg-[#E86A58]',
  },
];

export function ExperienceAndJourneySection() {
  return (
    <section id="experiencia" className="scroll-mt-20 bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Session Experience */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="left">
              <p className="text-sm font-semibold text-[#4B7018] mb-1">
                Así se siente estar aquí
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B] leading-tight">
                No hablamos solo de terapia,{' '}
                <span className="text-[#6E9F29]">hablamos de vida</span>
              </h2>
              <p className="mt-2.5 text-base text-[#334155]">
                Ciencia, juego y cercanía para que tu peque se sienta seguro y tú nunca camines a ciegas.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4">
              {SESSION_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.index} variant="auto" delay={idx * 70}>
                  <div
                    className={`${pillar.bg} h-full rounded-[1.75rem] p-5 hover:-translate-y-1 transition-transform shadow-sm`}
                  >
                    <span
                      className={`${pillar.badge} text-white font-display text-xs font-bold tabular-nums w-8 h-8 rounded-full inline-flex items-center justify-center mb-3`}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#10214B] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#334155]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <Reveal variant="right" delay={80}>
              <div className="rounded-[2.5rem] overflow-hidden bg-[#F7F8F6] shadow-xl border-[6px] border-[#F4FAEA] aspect-[16/10]">
                <ScrollParallax
                  offsetY={18}
                  minScale={1.06}
                  maxScale={1.14}
                  className="w-full h-full"
                >
                  <ClinicImage
                    filename={ASSETS.multiTherapist}
                    alt="Dos fisioterapeutas de Fisiozanna trabajando simultáneamente con una niña en traje terapéutico sobre rodillos"
                    className="w-full h-full object-cover object-top scale-[1.06]"
                  />
                </ScrollParallax>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4">
              <Reveal variant="zoom" delay={140}>
                <div className="h-full rounded-[1.75rem] bg-[#EAF5FC] p-5 flex items-start gap-3.5 hover:-translate-y-1 transition-transform">
                  <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5 text-[#3A8FD6]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#10214B]">
                      App Fisiozanna
                    </h3>
                    <p className="mt-0.5 text-sm text-[#334155]">
                      Citas y presupuestos en tiempo real.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={210}>
                <div className="h-full rounded-[1.75rem] bg-[#F4FAEA] p-5 flex items-start gap-3.5 hover:-translate-y-1 transition-transform">
                  <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-[#6E9F29]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#10214B]">
                      Seguros médicos
                    </h3>
                    <p className="mt-0.5 text-sm text-[#334155]">
                      Pago directo Mapfre y GNP, o reembolso.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Cuidado Integral: El Plus */}
        <Reveal variant="zoom">
          <div className="relative overflow-hidden rounded-[2.75rem] bg-[#10214B] text-white p-8 sm:p-12 shadow-xl">
            <ScrollParallax
              offsetY={-48}
              offsetX={24}
              className="pointer-events-none absolute -top-16 -right-16"
            >
              <div
                aria-hidden="true"
                className="w-64 h-64 rounded-full bg-[#8BC236]/20"
              />
            </ScrollParallax>
            <ScrollParallax
              offsetY={42}
              offsetX={-24}
              className="pointer-events-none absolute -bottom-20 -left-16"
            >
              <div
                aria-hidden="true"
                className="w-56 h-56 rounded-full bg-[#3A8FD6]/20"
              />
            </ScrollParallax>

            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm font-semibold text-[#C2E783]">
                  Porque tú también importas
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                  Cuidamos de quien lo cuida todo
                </h2>
                <p className="text-sm sm:text-base text-white/85">
                  Mientras tu peque avanza, aquí tienes escucha, respaldo y un respiro pensado para ti.
                </p>
                <div className="rounded-[2rem] overflow-hidden max-w-sm mt-4 border-4 border-white/20 shadow-lg">
                  <ScrollParallax
                    offsetY={16}
                    minScale={1.06}
                    maxScale={1.15}
                    className="w-full h-56"
                  >
                    <ClinicImage
                      filename={ASSETS.wheelchairPhoto}
                      alt="Niño en silla de ruedas sonriendo y apilando aros de colores con su terapeuta"
                      className="w-full h-56 object-cover object-top scale-[1.06]"
                    />
                  </ScrollParallax>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {CARE_PLUS_ITEMS.map((item, idx) => (
                  <Reveal key={item.title} variant="auto" delay={idx * 75}>
                    <div className="h-full rounded-[1.75rem] bg-white/10 backdrop-blur-sm border border-white/15 p-6 flex flex-col justify-between hover:bg-white/15 transition-colors">
                      <div>
                        <h3 className="font-display text-lg font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-white/85 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      {item.note && (
                        <p className="mt-3 pt-3 border-t border-white/15 text-xs font-medium text-[#C2E783]">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
