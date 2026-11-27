import React, { useState } from 'react';
import { Eye, Layers, RotateCcw, Tag } from 'lucide-react';
import { MOVEMENT_COMPONENTS, MovementComponentId } from '../data/componentsData';
import { LazyWebGLViewport } from '../three/LazyWebGLViewport';
import { CameraViewPreset, MovementExplorerScene } from '../three/MovementExplorerScene';

export const MovementExplorerSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<MovementComponentId>('balance-wheel');
  const [viewPreset, setViewPreset] = useState<CameraViewPreset>('reset');
  const [presetVersion, setPresetVersion] = useState(0);
  const [transparentCase, setTransparentCase] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [explodeProgress, setExplodeProgress] = useState(0.18);

  const selectedSpec =
    MOVEMENT_COMPONENTS.find((c) => c.id === selectedId) || MOVEMENT_COMPONENTS[0];

  const triggerPreset = (preset: CameraViewPreset) => {
    setViewPreset(preset);
    setPresetVersion((v) => v + 1);
  };

  const handleReset = () => {
    setTransparentCase(false);
    setExplodeProgress(0.18);
    setSelectedId('balance-wheel');
    triggerPreset('reset');
  };

  return (
    <section
      id="movement-explorer"
      className="border-t border-[#24282B] bg-[#111315] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-[#24282B] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              03 · Interactive Calibre Inspection
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal text-[#E9E4D9] sm:text-5xl [text-wrap:balance]">
              Inside the Movement
            </h2>
          </div>
          <p className="max-w-lg text-sm font-light leading-relaxed text-[#BFC3C5]">
            Drag to orbit, scroll to zoom, or select any mechanical assembly below or directly in
            the 3D calibre to inspect its architectural role.
          </p>
        </div>

        {/* Main Explorer Workspace */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 3D Interactive Viewport + Bottom Control Dock */}
          <div className="lg:col-span-8 flex flex-col border border-[#24282B] bg-[#08090A]">
            <div className="relative h-[460px] sm:h-[560px] lg:h-[620px] w-full">
              <LazyWebGLViewport
                cameraPosition={[-1.1, 0.45, 5.1]}
                fov={38}
                priority={5}
                fallbackTitle="Interactive Calibre Explorer"
                fallbackSubtitle="Scroll into view to activate 3D inspection"
              >
                <MovementExplorerScene
                  variant="movement"
                  viewPreset={viewPreset}
                  presetVersion={presetVersion}
                  selectedComponent={selectedId}
                  onSelectComponent={(id) => setSelectedId(id)}
                  transparentCase={transparentCase}
                  showLabels={showLabels}
                  explodeProgress={explodeProgress}
                  dialTransparency={0.9}
                />
              </LazyWebGLViewport>

              {/* Top-left subtle interaction hint */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 text-[11px] uppercase tracking-[0.2em] text-[#BFC3C5]/70">
                Drag to rotate · Scroll to zoom · Click parts to inspect
              </div>
            </div>

            {/* Unified Bottom Control Dock (Zero Viewport Occlusion) */}
            <div className="border-t border-[#24282B] bg-[#0B0C0E] px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Camera Angle Presets */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['front', 'side', 'movement'] as CameraViewPreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => triggerPreset(preset)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs uppercase tracking-[0.16em] border transition-colors whitespace-nowrap ${
                        viewPreset === preset
                          ? 'border-[#C6A66B] bg-[#C6A66B] text-[#08090A] font-medium'
                          : 'border-[#24282B] bg-[#111315] text-[#BFC3C5] hover:text-[#E9E4D9] hover:border-[#BFC3C5]/40'
                      }`}
                    >
                      {preset === 'movement' ? 'Movement Back' : preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#24282B] bg-[#111315] px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-[#BFC3C5] hover:border-[#C6A66B] hover:text-[#E9E4D9] transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Case Transparency, Labels & Explode Slider */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTransparentCase((v) => !v)}
                    aria-pressed={transparentCase}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors whitespace-nowrap ${
                      transparentCase
                        ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]'
                        : 'border-[#24282B] bg-[#111315] text-[#BFC3C5] hover:text-[#E9E4D9]'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Transparent Case</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowLabels((v) => !v)}
                    aria-pressed={showLabels}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors whitespace-nowrap ${
                      showLabels
                        ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]'
                        : 'border-[#24282B] bg-[#111315] text-[#BFC3C5] hover:text-[#E9E4D9]'
                    }`}
                  >
                    <Tag className="h-3.5 w-3.5" />
                    <span>Labels</span>
                  </button>

                  <label className="flex items-center gap-3 border border-[#24282B] bg-[#111315] px-3 py-1.5 min-h-[38px]">
                    <Layers className="h-3.5 w-3.5 text-[#C6A66B] shrink-0" />
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#BFC3C5] whitespace-nowrap">
                      Explode
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.02}
                      value={explodeProgress}
                      onChange={(e) => setExplodeProgress(parseFloat(e.target.value))}
                      aria-label="Exploded view separation"
                      className="horology-range w-20 sm:w-24"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Selected Component Explanation + 8-Component Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            {/* Selected Component Details Card */}
            <div className="border border-[#24282B] bg-[#08090A] p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#24282B] pb-4">
                <span className="font-technical text-xs text-[#C6A66B]">
                  COMPONENT {selectedSpec.index}
                </span>
                <span className="text-xs italic text-[#BFC3C5]/75">{selectedSpec.frenchTerm}</span>
              </div>

              <h3 className="mt-5 font-editorial text-3xl text-[#E9E4D9]">{selectedSpec.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                {selectedSpec.role}
              </p>

              <p className="mt-5 text-sm font-light leading-relaxed text-[#BFC3C5]">
                {selectedSpec.explanation}
              </p>

              <div className="mt-6 border-t border-[#24282B] pt-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC3C5]/60">
                  Technical Note
                </p>
                <p className="mt-1.5 font-technical text-xs leading-relaxed text-[#E9E4D9]/90">
                  {selectedSpec.mechanicalDetail}
                </p>
              </div>
            </div>

            {/* 8 Component Buttons */}
            <div className="border border-[#24282B] bg-[#08090A]">
              <div className="border-b border-[#24282B] px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-[#BFC3C5]/75">
                Select Movement Assembly
              </div>
              <div className="grid grid-cols-1 divide-y divide-[#24282B]">
                {MOVEMENT_COMPONENTS.map((comp) => {
                  const active = comp.id === selectedId;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedId(comp.id)}
                      className={`flex min-h-[44px] w-full items-center justify-between px-5 py-2.5 text-left transition-colors duration-150 ${
                        active
                          ? 'bg-[#181B1F] text-[#E9E4D9]'
                          : 'bg-transparent text-[#BFC3C5] hover:bg-[#111315] hover:text-[#E9E4D9]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-technical text-xs shrink-0 ${
                            active ? 'text-[#C6A66B]' : 'text-[#BFC3C5]/50'
                          }`}
                        >
                          {comp.index}
                        </span>
                        <span className="truncate text-sm">{comp.name}</span>
                      </span>
                      <span className="text-[11px] italic text-[#BFC3C5]/60 shrink-0 ml-2">
                        {comp.frenchTerm}
                      </span>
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
