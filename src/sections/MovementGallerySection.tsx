import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { MOVEMENT_GALLERY } from '../data/movementsData';
import { useQuality } from '../context/QualityContext';

gsap.registerPlugin(ScrollTrigger);

export const MovementGallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useQuality();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.movement-card-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      className="border-t border-[#24282B] bg-[#111315] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-[#24282B] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              05 · Calibre Typology
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal text-[#E9E4D9] sm:text-5xl [text-wrap:balance]">
              The Movement Gallery
            </h2>
          </div>
          <p className="max-w-lg text-sm font-light leading-relaxed text-[#BFC3C5]">
            Five foundational mechanical architectures—from everyday self-winding reliability to
            gravity-averaging tourbillon carriages.
          </p>
        </div>

        {/* 5 Movement Cards (3 top + 2 wide bottom for clean Swiss editorial rhythm) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          {MOVEMENT_GALLERY.map((item, idx) => {
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <article
                key={item.id}
                className={`movement-card-reveal group flex flex-col border border-[#24282B] bg-[#08090A] transition-colors duration-200 hover:border-[#C6A66B]/60 ${spanClass}`}
              >
                <div className="overflow-hidden border-b border-[#24282B]">
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClass={idx < 3 ? 'aspect-[4/3]' : 'aspect-[16/10]'}
                    className="group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A66B]">
                      {item.classification}
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl text-[#E9E4D9]">{item.name}</h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#BFC3C5]">
                      {item.summary}
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-[#BFC3C5]/70">
                      {item.technicalOverview}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#24282B] pt-5">
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-[#BFC3C5]/55">
                          Winding
                        </span>
                        <span className="mt-1 block text-[#E9E4D9]">{item.specs.winding}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-[#BFC3C5]/55">
                          Rate
                        </span>
                        <span className="mt-1 block font-technical text-[#E9E4D9]">
                          {item.specs.frequency}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.16em] text-[#BFC3C5]/55">
                          Reserve
                        </span>
                        <span className="mt-1 block font-technical text-[#E9E4D9]">
                          {item.specs.reserve}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={item.route}
                      className="mt-6 inline-flex w-full min-h-[44px] items-center justify-between border border-[#24282B] bg-[#111315] px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-[#E9E4D9] group-hover:border-[#C6A66B] group-hover:text-[#C6A66B] transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
