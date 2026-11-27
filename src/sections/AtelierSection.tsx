import React, { useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { ATELIER_GALLERY } from '../data/movementsData';
import { HOROLOGY_IMAGES } from '../data/images';

export const AtelierSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeItem = ATELIER_GALLERY[selectedIdx];

  return (
    <section className="border-t border-[#24282B] bg-[#111315] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-[#24282B] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              07 · Genève Workshop
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal text-[#E9E4D9] sm:text-5xl [text-wrap:balance]">
              Inside the Atelier
            </h2>
          </div>
          <p className="max-w-lg text-sm font-light leading-relaxed text-[#BFC3C5]">
            Quiet concentration, north-facing daylight, brass tweezers, and optical precision—where
            every sub-millimeter component meets human stewardship.
          </p>
        </div>

        {/* Hero Workshop Panorama */}
        <div className="mt-12 border border-[#24282B] bg-[#08090A]">
          <SmartImage
            src={HOROLOGY_IMAGES.workbench.src}
            alt={HOROLOGY_IMAGES.workbench.alt}
            aspectClass="aspect-[16/9]"
          />
        </div>

        {/* Interactive Atelier Station Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 grid grid-cols-1 gap-3">
            {ATELIER_GALLERY.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex flex-col justify-center border p-5 text-left transition-colors duration-150 ${
                    active
                      ? 'border-[#C6A66B] bg-[#08090A]'
                      : 'border-[#24282B] bg-[#0B0C0E] hover:border-[#BFC3C5]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
                      {item.category}
                    </span>
                    <span className="font-technical text-xs text-[#BFC3C5]/60">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl text-[#E9E4D9]">{item.title}</h3>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 border border-[#24282B] bg-[#08090A] sm:grid-cols-12">
            <div className="sm:col-span-6 border-b border-[#24282B] sm:border-b-0 sm:border-r">
              <SmartImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                aspectClass="aspect-[4/3] sm:h-full sm:aspect-auto"
              />
            </div>
            <div className="sm:col-span-6 flex flex-col justify-between p-7">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                  {activeItem.category}
                </p>
                <h3 className="mt-3 font-editorial text-3xl text-[#E9E4D9]">{activeItem.title}</h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#BFC3C5]">
                  {activeItem.description}
                </p>
              </div>
              <div className="mt-8 border-t border-[#24282B] pt-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC3C5]/60">
                  Bench Instrumentation
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E9E4D9]/90">
                  {activeItem.detailNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
