import { useState } from 'react';
import { Check } from 'lucide-react';
import { ASSETS, FOCUS_AREAS, type FocusArea } from '../data/fisiozannaData';
import { ClinicImage } from './ClinicImage';
import { Reveal, ScrollParallax } from './ScrollMotion';

const TAB_ACCENTS: Record<FocusArea['id'], { active: string; panelBg: string; dot: string }> = {
  motor: { active: 'bg-[#6E9F29] text-white shadow-md', panelBg: 'bg-[#F4FAEA]', dot: '#6E9F29' },
  aprendizaje: { active: 'bg-[#3A8FD6] text-white shadow-md', panelBg: 'bg-[#EAF5FC]', dot: '#3A8FD6' },
  sensorial: { active: 'bg-[#E69815] text-white shadow-md', panelBg: 'bg-[#FFF6E0]', dot: '#E69815' },
  comunicacion: { active: 'bg-[#E86A58] text-white shadow-md', panelBg: 'bg-[#FFF0EC]', dot: '#E86A58' },
  autonomia: { active: 'bg-[#10214B] text-white shadow-md', panelBg: 'bg-[#F3EFFE]', dot: '#10214B' },
};

export function FocusBlocksSection() {
  const [activeId, setActiveId] = useState<FocusArea['id']>('motor');
  const activeFocus = FOCUS_AREAS.find((item) => item.id === activeId) ?? FOCUS_AREAS[0];
  const accent = TAB_ACCENTS[activeFocus.id];

  return (
    <section id="modelo" className="scroll-mt-20 bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Playful Mission / Vision strip */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch pb-16">
          <Reveal variant="left" className="lg:col-span-4 flex flex-col justify-center pr-4">
            <p className="text-sm font-semibold text-[#4B7018] mb-2">Estamos contigo</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B] leading-tight">
              Sabemos que llegar aquí no fue fácil
            </h2>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">
              No buscas solo terapia: buscas respuestas claras, avances reales y un equipo que camine contigo.
            </p>
          </Reveal>

          <Reveal variant="zoom" delay={90} className="lg:col-span-4">
            <div className="h-full rounded-[2rem] bg-[#10214B] text-white p-7 shadow-lg hover:-translate-y-1 transition-transform flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#C2E783] mb-2">Nuestra promesa</p>
              <p className="text-base leading-relaxed text-white/95">
                Un espacio donde tu hijo disfruta venir, tú te sientes escuchado y cada avance se celebra en familia.
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={170} className="lg:col-span-4">
            <div className="h-full rounded-[2rem] bg-[#F4FAEA] p-7 shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#4B7018] mb-2">Nuestro propósito</p>
              <p className="text-base leading-relaxed text-[#10214B]">
                Neurorehabilitación de vanguardia con trato humano para transformar el presente de tu peque.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Enfoques por bloque */}
        <div className="pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <Reveal variant="auto">
              <p className="text-sm font-semibold text-[#4B7018] mb-1">A tu ritmo</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10214B] leading-tight">
                Cinco caminos distintos.{' '}
                <span className="block sm:inline text-[#6E9F29]">Un mismo objetivo.</span>
              </h2>
              <p className="mt-2 text-base text-[#334155]">
                Impulsar la vida diaria de tu hijo eligiendo lo que hoy más necesita.
              </p>
            </Reveal>

            <ScrollParallax offsetY={-32} rotate={8} className="hidden md:block w-28 shrink-0">
              <div className="animate-float-reverse">
                <ClinicImage
                  filename={ASSETS.mascotPlay}
                  alt="Personaje de Fisiozanna jugando con bloques"
                  className="w-full h-auto mix-blend-multiply"
                />
              </div>
            </ScrollParallax>
          </div>

          <Reveal variant="auto" delay={60}>
            <div
              role="tablist"
              aria-label="Enfoques de intervención por bloque"
              className="flex flex-wrap gap-2.5 mb-8"
            >
              {FOCUS_AREAS.map((area) => {
                const isSelected = area.id === activeId;
                const style = TAB_ACCENTS[area.id];
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${area.id}`}
                    id={`tab-${area.id}`}
                    onClick={() => setActiveId(area.id)}
                    className={`px-5 py-3 text-sm font-bold rounded-full transition-all duration-300 whitespace-nowrap shrink-0 hover:-translate-y-0.5 ${
                      isSelected
                        ? `${style.active} scale-[1.04]`
                        : 'bg-[#F3F6FB] text-[#10214B] hover:bg-[#E6EBF5]'
                    }`}
                  >
                    {area.shortTitle}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal variant="zoom" delay={80}>
            <div
              role="tabpanel"
              id={`panel-${activeFocus.id}`}
              aria-labelledby={`tab-${activeFocus.id}`}
              className={`${accent.panelBg} rounded-[2.5rem] p-6 sm:p-10 transition-colors duration-500 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
            >
              <div className="lg:col-span-6">
                <div className="rounded-[2.25rem] overflow-hidden bg-white shadow-xl aspect-[4/3] border-[5px] border-white">
                  <ScrollParallax
                    offsetY={16}
                    minScale={1.04}
                    maxScale={1.11}
                    className="w-full h-full"
                  >
                    <ClinicImage
                      key={activeFocus.id}
                      filename={activeFocus.image}
                      alt={activeFocus.imageAlt}
                      className="w-full h-full object-cover object-top scale-[1.04] animate-image-zoom"
                    />
                  </ScrollParallax>
                </div>
              </div>

              <div
                key={`copy-${activeFocus.id}`}
                className="lg:col-span-6 flex flex-col justify-center animate-panel-pop"
              >
                <p className="text-sm font-semibold text-[#475569] tabular-nums">
                  Bloque {activeFocus.index} de 05
                </p>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#10214B]">
                  {activeFocus.title}
                </h3>
                <p className="mt-2 text-lg font-semibold text-[#182F66]">
                  {activeFocus.summary}
                </p>
                <p className="mt-3 text-base text-[#334155] leading-relaxed">
                  {activeFocus.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeFocus.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#10214B]">
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full flex items-center justify-center bg-white shadow-sm shrink-0"
                      >
                        <Check className="w-4 h-4" style={{ color: accent.dot }} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-white bg-[#10214B] hover:bg-[#6E9F29] rounded-full shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    Consultar {activeFocus.shortTitle.toLowerCase()}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
