import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmartImage } from '../components/SmartImage';
import { PROCESS_STAGES } from '../data/processData';
import { useQuality } from '../context/QualityContext';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useQuality();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-header-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const currentStage = PROCESS_STAGES[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#24282B] bg-[#08090A] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="process-header-reveal flex flex-col gap-6 border-b border-[#24282B] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              04 · Manufacture Sequence
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal text-[#E9E4D9] sm:text-5xl [text-wrap:balance]">
              The Making Process
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#BFC3C5]">
            Seven disciplined phases transform raw brass, carbon steel, and synthetic corundum into
            a regulated mechanical timepiece.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* 7-Stage Vertical Sequence */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#24282B] border-y border-[#24282B]">
            {PROCESS_STAGES.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex min-h-[60px] items-center justify-between gap-4 py-4 px-4 text-left transition-colors duration-150 ${
                    active ? 'bg-[#111315]' : 'hover:bg-[#111315]/50'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-technical text-xs shrink-0 ${
                        active ? 'text-[#C6A66B]' : 'text-[#BFC3C5]/50 group-hover:text-[#BFC3C5]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`font-editorial text-2xl truncate ${
                          active ? 'text-[#E9E4D9]' : 'text-[#BFC3C5] group-hover:text-[#E9E4D9]'
                        }`}
                      >
                        {stage.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#BFC3C5]/65 truncate">{stage.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`h-px transition-all duration-200 shrink-0 ${
                      active ? 'w-8 bg-[#C6A66B]' : 'w-3 bg-[#24282B]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Stage Showcase */}
          <div className="lg:col-span-7 flex flex-col border border-[#24282B] bg-[#111315]">
            <SmartImage
              src={currentStage.image}
              alt={currentStage.imageAlt}
              aspectClass="aspect-[16/10]"
              className="hover:scale-[1.015]"
            />
            <div className="flex flex-1 flex-col justify-between p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-technical uppercase tracking-[0.2em] text-[#C6A66B]">
                    Stage {currentStage.step} · {currentStage.subtitle}
                  </span>
                  <span className="font-technical text-[#BFC3C5]/80">
                    {currentStage.toleranceSpec}
                  </span>
                </div>
                <h3 className="mt-4 font-editorial text-3xl text-[#E9E4D9]">
                  {currentStage.title}
                </h3>
                <p className="mt-3 text-base font-light leading-relaxed text-[#BFC3C5]">
                  {currentStage.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#24282B] pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length)
                  }
                  className="text-xs uppercase tracking-[0.18em] text-[#BFC3C5] hover:text-[#C6A66B] transition-colors py-2"
                >
                  ← Previous Stage
                </button>
                <span className="font-technical text-xs text-[#BFC3C5]/60">
                  {activeIndex + 1} / {PROCESS_STAGES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length)}
                  className="text-xs uppercase tracking-[0.18em] text-[#E9E4D9] hover:text-[#C6A66B] transition-colors py-2"
                >
                  Next Stage →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
