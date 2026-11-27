import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmartImage } from '../components/SmartImage';
import { HOROLOGY_IMAGES } from '../data/images';
import { useQuality } from '../context/QualityContext';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    index: '01',
    title: 'Precision',
    description:
      'Micron-level machining tolerances ensure wheel pivots spin cleanly inside synthetic ruby bearings across decades of continuous oscillation.',
  },
  {
    index: '02',
    title: 'Engineering',
    description:
      'Every calibre balances stored mainspring elasticity against frictional loss, converting raw mechanical tension into steady isochronous rhythm.',
  },
  {
    index: '03',
    title: 'Craftsmanship',
    description:
      'Hand-drawn anglage, Geneva striping, and thermally blued screws elevate functional brass plates into enduring micro-architecture.',
  },
  {
    index: '04',
    title: 'Time & Human Expertise',
    description:
      'No machine replaces the watchmaker’s loupe and fingertips when poising a balance wheel or regulating beat error across six orientations.',
  },
];

export const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useQuality();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.philosophy-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 76%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#24282B] bg-[#08090A] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-stretch">
          {/* Left Editorial Thesis */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="philosophy-reveal text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
                02 · Philosophy
              </p>
              <h2 className="philosophy-reveal mt-4 font-editorial text-4xl font-normal leading-[1.08] text-[#E9E4D9] sm:text-5xl lg:text-[3.25rem] [text-wrap:balance]">
                The Art of Mechanical Watchmaking
              </h2>
              <p className="philosophy-reveal mt-6 max-w-xl text-base font-light leading-relaxed text-[#BFC3C5]">
                True haute horlogerie resists obsolescence. Inside a forty-millimeter case,
                hundreds of brass, steel, and corundum elements work in unbroken harmony—measuring
                each second solely through geometry, tension, and human touch.
              </p>
            </div>

            <div className="philosophy-reveal mt-12 grid grid-cols-1 gap-8 border-t border-[#24282B] pt-10 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-technical text-xs text-[#C6A66B]">{pillar.index}</span>
                    <h3 className="font-editorial text-2xl text-[#E9E4D9]">{pillar.title}</h3>
                  </div>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#BFC3C5]/85">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Macro Photography Frame */}
          <div className="philosophy-reveal lg:col-span-6 flex flex-col">
            <div className="relative flex-1 border border-[#24282B] bg-[#111315]">
              <SmartImage
                src={HOROLOGY_IMAGES.craftMacro.src}
                alt={HOROLOGY_IMAGES.craftMacro.alt}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                className="hover:scale-[1.02]"
              />
              <div className="border-t border-[#24282B] bg-[#111315] px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#BFC3C5]">
                <span>Rhodium-plated bridge · Côtes de Genève &amp; hand anglage</span>
                <span className="font-technical text-[#C6A66B]">45° BEVEL · 290 °C BLUED STEEL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
