import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { LazyWebGLViewport } from '../three/LazyWebGLViewport';
import { PrecisionMotionScene } from '../three/PrecisionMotionScene';

type SpeedOption = {
  label: string;
  value: number;
};

const SPEED_OPTIONS: SpeedOption[] = [
  { label: 'Showcase 1×', value: 1 },
  { label: 'Slow Motion 0.25×', value: 0.25 },
  { label: 'Paused', value: 0 },
];

export const PrecisionMotionSection: React.FC = () => {
  const [speed, setSpeed] = useState<number>(0.25);

  return (
    <section className="border-t border-[#24282B] bg-[#08090A] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Educational Breakdown */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
                06 · Escapement &amp; Oscillator
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-normal text-[#E9E4D9] sm:text-5xl [text-wrap:balance]">
                Precision in Motion
              </h2>
              <p className="mt-5 text-base font-light leading-relaxed text-[#BFC3C5]">
                At the heart of every mechanical timepiece lies a continuous dialogue between two
                opposing forces: the gear train pushing forward from the mainspring, and the
                balance wheel resisting and releasing it in measured beats.
              </p>

              <div className="mt-8 space-y-6 border-t border-[#24282B] pt-8">
                <div>
                  <h3 className="font-editorial text-2xl text-[#E9E4D9]">
                    1. Balance Wheel &amp; Hairspring
                  </h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-[#BFC3C5]/85">
                    The spiral hairspring expands and contracts concentrically, giving the balance
                    wheel a stable natural period largely independent of mainspring torque changes.
                  </p>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl text-[#E9E4D9]">
                    2. Swiss Lever Pallet Fork
                  </h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-[#BFC3C5]/85">
                    At each center crossing, the impulse pin rocks the pallet fork, unlocking one
                    escape wheel tooth while delivering a brief restorative impulse back to the
                    balance.
                  </p>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl text-[#E9E4D9]">
                    3. Escape &amp; Fourth Wheels
                  </h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-[#BFC3C5]/85">
                    With each locking cycle, the 15-tooth escape wheel advances half a tooth space,
                    regulating the entire upstream gear train at an exact cadence.
                  </p>
                </div>
              </div>
            </div>

            {/* Honest Educational Visualization Distinction */}
            <div className="mt-8 border border-[#24282B] bg-[#111315] p-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
                Visualization vs. Physical Simulation
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#BFC3C5]/85">
                A physical 4 Hz Swiss lever escapement delivers 8 discrete locking impacts per
                second (28,800 vibrations/hour)—too rapid for human eyes to follow. This 3D view
                uses a slowed kinematic illustration so pallet-fork rocking and gear ratios remain
                legible rather than simulating rigid-body tooth impacts.
              </p>
            </div>
          </div>

          {/* Right Macro 3D Escapement Viewport */}
          <div className="lg:col-span-7 flex flex-col border border-[#24282B] bg-[#111315]">
            <div className="relative h-[420px] sm:h-[520px] lg:flex-1 lg:min-h-[560px]">
              <LazyWebGLViewport
                cameraPosition={[0.35, -0.75, 2.35]}
                fov={34}
                priority={4}
                fallbackTitle="Escapement & Balance Macro"
                fallbackSubtitle="Scroll into view to observe live kinematics"
              >
                <PrecisionMotionScene kinematicSpeed={speed} />
              </LazyWebGLViewport>

              <div className="pointer-events-none absolute top-4 left-4 z-10 text-[11px] uppercase tracking-[0.2em] text-[#BFC3C5]/75">
                Macro Focus · Balance &amp; Escapement Triad
              </div>
            </div>

            {/* Speed Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#24282B] bg-[#0B0C0E] px-5 py-4">
              <div className="flex items-center gap-2 text-xs text-[#BFC3C5]">
                {speed === 0 ? (
                  <Pause className="h-3.5 w-3.5 text-[#C6A66B]" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-[#C6A66B]" />
                )}
                <span className="uppercase tracking-[0.16em]">Kinematic Cadence</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {SPEED_OPTIONS.map((opt) => {
                  const active = speed === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSpeed(opt.value)}
                      className={`min-h-[38px] px-3.5 py-1.5 text-xs uppercase tracking-[0.15em] border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#C6A66B] bg-[#C6A66B] text-[#08090A] font-medium'
                          : 'border-[#24282B] bg-[#111315] text-[#BFC3C5] hover:text-[#E9E4D9]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
