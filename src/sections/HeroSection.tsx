import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { useQuality } from '../context/QualityContext';
import { LazyWebGLViewport } from '../three/LazyWebGLViewport';
import { HeroWatchScene } from '../three/HeroWatchScene';

gsap.registerPlugin(ScrollTrigger);

const HERO_CHAPTERS = [
  { threshold: 0.0, index: '01', title: 'Emergence from Shadow' },
  { threshold: 0.2, index: '02', title: 'Brushed Steel & Sapphire' },
  { threshold: 0.4, index: '03', title: 'Translucent Dial Reveal' },
  { threshold: 0.62, index: '04', title: 'Calibre Architecture' },
  { threshold: 0.84, index: '05', title: 'Complete Composition' },
];

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const { prefersReducedMotion } = useQuality();
  const [chapterIndex, setChapterIndex] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) {
      progressRef.current = prefersReducedMotion ? 0.92 : 0;
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.9,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          let activeIdx = 0;
          for (let i = HERO_CHAPTERS.length - 1; i >= 0; i -= 1) {
            if (p >= HERO_CHAPTERS[i].threshold) {
              activeIdx = i;
              break;
            }
          }
          setChapterIndex((prev) => (prev === activeIdx ? prev : activeIdx));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToExplorer = () => {
    const target = document.getElementById('movement-explorer');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeChapter = HERO_CHAPTERS[chapterIndex];

  return (
    <section
      ref={containerRef}
      aria-label="Hero 3D Watch Experience"
      className="relative h-[250vh] bg-[#08090A]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Interactive Scroll-Synchronized 3D Watch Scene */}
        <div className="absolute inset-0">
          <LazyWebGLViewport
            cameraPosition={[2.8, 0.9, 6.8]}
            fov={36}
            priority={10}
            alwaysMounted
            fallbackTitle="Calibre MV-01"
            fallbackSubtitle="Time Is An Art"
          >
            <HeroWatchScene progressRef={progressRef} />
          </LazyWebGLViewport>
        </div>

        {/* Subtle bottom & left editorial scrim for WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A] via-transparent to-[#08090A]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-1/2 bg-gradient-to-r from-[#08090A]/80 via-[#08090A]/25 to-transparent"
        />

        {/* Editorial Headline & Subheadline Overlay */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pb-10 pt-24 lg:px-12 lg:pb-14">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A66B]">
              Haute Horlogerie · Genève
            </p>
            <h1 className="mt-4 font-editorial text-5xl font-normal leading-[0.98] tracking-tight text-[#E9E4D9] sm:text-6xl lg:text-7xl [text-wrap:balance]">
              TIME IS AN ART.
            </h1>
            <p className="mt-5 max-w-md text-base font-light leading-relaxed text-[#BFC3C5] sm:text-lg">
              Where precision becomes timeless craftsmanship.
            </p>
          </div>

          {/* Bottom Bar: Narrative Scroll Chapter & Explore CTA */}
          <div className="pointer-events-auto flex flex-col gap-6 border-t border-[#24282B]/80 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#C6A66B]">
                Sequence {activeChapter.index} / 05
              </p>
              <p className="mt-1 font-editorial text-xl text-[#E9E4D9] sm:text-2xl">
                {activeChapter.title}
              </p>
              <div className="mt-3 flex items-center gap-2">
                {HERO_CHAPTERS.map((chap, idx) => (
                  <span
                    key={chap.index}
                    className={`h-[2px] transition-all duration-300 ${
                      idx === chapterIndex ? 'w-8 bg-[#C6A66B]' : 'w-3 bg-[#24282B]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <span className="hidden md:inline text-xs uppercase tracking-[0.2em] text-[#BFC3C5]/75">
                Scroll to reveal internal architecture
              </span>
              <button
                type="button"
                onClick={scrollToExplorer}
                className="inline-flex items-center gap-3 border border-[#C6A66B]/60 bg-[#111315]/90 px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#E9E4D9] hover:bg-[#C6A66B] hover:text-[#08090A] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore the Movement</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
