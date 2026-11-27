import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LazyWebGLViewport } from '../three/LazyWebGLViewport';
import { FinalWatchScene } from '../three/FinalWatchScene';

const STUDY_LINKS = [
  { label: '01. The Movement', to: '/movement' },
  { label: '02. The Tourbillon', to: '/tourbillon' },
  { label: '03. The Chronograph', to: '/chronograph' },
  { label: '04. The Skeleton', to: '/skeleton' },
  { label: '05. The Craftsmanship', to: '/craftsmanship' },
];

export const FinalExperienceSection: React.FC = () => {
  return (
    <section className="border-t border-[#24282B] bg-[#08090A] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Dramatic Typography */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              08 · Eternal Horology
            </p>
            <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.06] text-[#E9E4D9] sm:text-5xl lg:text-6xl [text-wrap:balance]">
              ENGINEERED TO LAST. MADE TO BE REMEMBERED.
            </h2>
            <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#BFC3C5]">
              Every gear ratio, bevel angle, and regulated beat endures across generations—built
              not for a season, but to be serviced, wound, and passed onward.
            </p>

            {/* Direct links into the 5 independent horological chapters */}
            <div className="mt-10 border-t border-[#24282B] pt-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#BFC3C5]/70">
                Continue Exploring Independent Studies
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {STUDY_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex min-h-[44px] items-center justify-between border border-[#24282B] bg-[#111315] px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#E9E4D9] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Final 3D Watch Composition */}
          <div className="lg:col-span-6 border border-[#24282B] bg-[#111315]">
            <div className="relative h-[440px] sm:h-[540px] w-full">
              <LazyWebGLViewport
                cameraPosition={[-0.9, 0.3, 5.2]}
                fov={36}
                priority={3}
                fallbackTitle="Calibre MV-01 Complete"
                fallbackSubtitle="Scroll into view to inspect final timepiece"
              >
                <FinalWatchScene />
              </LazyWebGLViewport>
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#BFC3C5]/70">
                <span>Drag to rotate timepiece</span>
                <span className="font-technical text-[#C6A66B]">CALIBRE MV-01</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
