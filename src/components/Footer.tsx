import React from 'react';
import { Link } from 'react-router-dom';
import { QualityMode, useQuality } from '../context/QualityContext';

const QUALITY_OPTIONS: { value: QualityMode; label: string; hint: string }[] = [
  { value: 'low', label: 'Low', hint: '1.0x DPR · Simplified geometry' },
  { value: 'medium', label: 'Medium', hint: '1.25x DPR · Balanced PBR' },
  { value: 'high', label: 'High', hint: '1.5x DPR · Full shadows & crystal' },
];

export const Footer: React.FC = () => {
  const { qualityMode, setQualityMode, isSoftwareGl } = useQuality();

  return (
    <footer className="border-t border-[#24282B] bg-[#08090A] text-[#BFC3C5]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Maison Identity */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-editorial text-2xl tracking-[0.16em] text-[#E9E4D9] hover:text-[#C6A66B] transition-colors"
            >
              MAISON VALCOUR
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#BFC3C5]/80">
              Dedicated to the architecture, kinematics, and hand-finishing discipline of traditional
              Swiss mechanical watchmaking.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
              Genève · Vallée de Joux
            </p>
          </div>

          {/* Calibre & Studies Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#E9E4D9]">
              Horological Studies
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              <li>
                <Link to="/movement" className="hover:text-[#C6A66B] transition-colors">
                  01. The Movement
                </Link>
              </li>
              <li>
                <Link to="/tourbillon" className="hover:text-[#C6A66B] transition-colors">
                  02. The Tourbillon
                </Link>
              </li>
              <li>
                <Link to="/chronograph" className="hover:text-[#C6A66B] transition-colors">
                  03. The Chronograph
                </Link>
              </li>
              <li>
                <Link to="/skeleton" className="hover:text-[#C6A66B] transition-colors">
                  04. The Skeleton
                </Link>
              </li>
              <li>
                <Link to="/craftsmanship" className="hover:text-[#C6A66B] transition-colors">
                  05. The Craftsmanship
                </Link>
              </li>
            </ul>
          </div>

          {/* 3D Graphics Quality Mode Selector */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#E9E4D9]">
              3D Render Fidelity
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#BFC3C5]/70">
              {isSoftwareGl
                ? 'Software WebGL detected. Resolution capped at 1.0x for smooth playback.'
                : 'Select real-time Three.js detail level matched to your graphics hardware.'}
            </p>
            <div className="mt-4 inline-flex border border-[#24282B] bg-[#111315] p-1">
              {QUALITY_OPTIONS.map((opt) => {
                const active = qualityMode === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setQualityMode(opt.value)}
                    title={opt.hint}
                    className={`px-3 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#C6A66B] text-[#08090A] font-medium'
                        : 'text-[#BFC3C5] hover:text-[#E9E4D9]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#24282B] pt-8 text-xs text-[#BFC3C5]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Maison Valcour Horlogerie. All rights reserved.</p>
          <p className="tracking-wide">
            Educational mechanical visualization · 28,800 vph reference architecture
          </p>
        </div>
      </div>
    </footer>
  );
};
