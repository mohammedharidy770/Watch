import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Eye, Layers, RotateCcw, Tag } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { useQuality } from '../context/QualityContext';
import { MovementComponentId } from '../data/componentsData';
import { PROJECTS_DATA, PROJECT_ORDER, ProjectPageData } from '../data/projectsData';
import { LazyWebGLViewport } from '../three/LazyWebGLViewport';
import { CameraViewPreset, MovementExplorerScene } from '../three/MovementExplorerScene';

gsap.registerPlugin(ScrollTrigger);

interface ProjectPageTemplateProps {
  project: ProjectPageData;
  defaultExplode?: number;
  defaultDialTransparency?: number;
  defaultFocusComponent?: MovementComponentId | null;
}

export const ProjectPageTemplate: React.FC<ProjectPageTemplateProps> = ({
  project,
  defaultExplode = 0.12,
  defaultDialTransparency = 0.85,
  defaultFocusComponent = null,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useQuality();

  const [viewPreset, setViewPreset] = useState<CameraViewPreset>('reset');
  const [presetVersion, setPresetVersion] = useState(0);
  const [transparentCase, setTransparentCase] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const [explodeProgress, setExplodeProgress] = useState(defaultExplode);
  const [selectedComponent, setSelectedComponent] = useState<MovementComponentId | null>(
    defaultFocusComponent
  );

  useEffect(() => {
    setViewPreset('reset');
    setPresetVersion((v) => v + 1);
    setTransparentCase(false);
    setShowLabels(false);
    setExplodeProgress(defaultExplode);
    setSelectedComponent(defaultFocusComponent);
  }, [project.slug, defaultExplode, defaultFocusComponent]);

  useEffect(() => {
    const el = pageRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.study-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [project.slug, prefersReducedMotion]);

  const prevProject = PROJECTS_DATA[project.prevSlug];
  const nextProject = PROJECTS_DATA[project.nextSlug];
  const relatedProjects = PROJECT_ORDER.filter((slug) => slug !== project.slug).map(
    (slug) => PROJECTS_DATA[slug]
  );

  const triggerPreset = (preset: CameraViewPreset) => {
    setViewPreset(preset);
    setPresetVersion((v) => v + 1);
  };

  return (
    <main ref={pageRef} className="bg-[#08090A] pt-16">
      {/* Dedicated Hero Section */}
      <section className="border-b border-[#24282B] bg-[#08090A] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-8 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.22em]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#BFC3C5] hover:text-[#C6A66B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Atelier Overview</span>
            </Link>
            <span className="font-technical text-[#C6A66B]">
              Study {project.number} · {project.kicker}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h1 className="font-editorial text-4xl font-normal leading-[1.04] text-[#E9E4D9] sm:text-5xl lg:text-6xl [text-wrap:balance]">
                {project.title}
              </h1>
              <p className="mt-5 text-lg font-light leading-relaxed text-[#C6A66B]">
                {project.subtitle}
              </p>
              <p className="mt-6 text-base font-light leading-relaxed text-[#BFC3C5]">
                {project.introduction}
              </p>

              {/* Quick Specification Preview */}
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#24282B] pt-8">
                {project.specifications.slice(0, 4).map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#BFC3C5]/65">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-technical text-xs text-[#E9E4D9]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Interactive 3D Scene tailored to this project */}
            <div className="lg:col-span-7 border border-[#24282B] bg-[#111315]">
              <div className="relative h-[420px] sm:h-[520px] w-full">
                <LazyWebGLViewport
                  cameraPosition={[-1.0, 0.4, 5.0]}
                  fov={37}
                  priority={8}
                  alwaysMounted
                  fallbackTitle={project.title}
                  fallbackSubtitle={project.kicker}
                >
                  <MovementExplorerScene
                    variant={project.variant}
                    viewPreset={viewPreset}
                    presetVersion={presetVersion}
                    selectedComponent={selectedComponent}
                    onSelectComponent={(id) => setSelectedComponent(id)}
                    transparentCase={transparentCase}
                    showLabels={showLabels}
                    explodeProgress={explodeProgress}
                    dialTransparency={defaultDialTransparency}
                  />
                </LazyWebGLViewport>
                <div className="pointer-events-none absolute top-4 left-4 z-10 text-[11px] uppercase tracking-[0.2em] text-[#BFC3C5]/75">
                  Interactive 3D Calibre · {project.kicker}
                </div>
              </div>

              {/* Compact Bottom Control Bar */}
              <div className="border-t border-[#24282B] bg-[#0B0C0E] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['front', 'side', 'movement'] as CameraViewPreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => triggerPreset(preset)}
                      className={`min-h-[36px] px-3 py-1 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                        viewPreset === preset
                          ? 'border-[#C6A66B] bg-[#C6A66B] text-[#08090A] font-medium'
                          : 'border-[#24282B] bg-[#111315] text-[#BFC3C5] hover:text-[#E9E4D9]'
                      }`}
                    >
                      {preset === 'movement' ? 'Back' : preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setTransparentCase(false);
                      setExplodeProgress(defaultExplode);
                      setSelectedComponent(defaultFocusComponent);
                      triggerPreset('reset');
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#24282B] bg-[#111315] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#BFC3C5] hover:border-[#C6A66B] hover:text-[#E9E4D9]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTransparentCase((v) => !v)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 border px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      transparentCase
                        ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]'
                        : 'border-[#24282B] bg-[#111315] text-[#BFC3C5]'
                    }`}
                  >
                    <Eye className="h-3 w-3" />
                    <span>Case</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLabels((v) => !v)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 border px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      showLabels
                        ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]'
                        : 'border-[#24282B] bg-[#111315] text-[#BFC3C5]'
                    }`}
                  >
                    <Tag className="h-3 w-3" />
                    <span>Labels</span>
                  </button>
                  <label className="flex items-center gap-2 border border-[#24282B] bg-[#111315] px-2.5 py-1 min-h-[36px]">
                    <Layers className="h-3 w-3 text-[#C6A66B]" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.02}
                      value={explodeProgress}
                      onChange={(e) => setExplodeProgress(parseFloat(e.target.value))}
                      aria-label="Exploded view separation"
                      className="horology-range w-20"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#BFC3C5]/75">{project.mechanicalNote}</p>
        </div>
      </section>

      {/* Educational Deep-Dive & Macro Imagery */}
      <section className="border-b border-[#24282B] bg-[#111315] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Chapters */}
            <div className="lg:col-span-7 space-y-12">
              {project.chapters.map((chapter, idx) => (
                <article
                  key={chapter.heading}
                  className="study-reveal border-b border-[#24282B] pb-10 last:border-b-0 last:pb-0"
                >
                  <span className="font-technical text-xs text-[#C6A66B]">
                    CHAPTER 0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-editorial text-3xl text-[#E9E4D9] sm:text-4xl">
                    {chapter.heading}
                  </h2>
                  <p className="mt-4 text-base font-light leading-relaxed text-[#BFC3C5]">
                    {chapter.body}
                  </p>
                  <p className="mt-4 text-sm italic text-[#C6A66B]">{chapter.keyInsight}</p>
                </article>
              ))}
            </div>

            {/* Imagery + Full Technical Specification Sheet */}
            <div className="lg:col-span-5 space-y-8">
              <div className="study-reveal border border-[#24282B] bg-[#08090A]">
                <SmartImage
                  src={project.heroImage}
                  alt={project.heroImageAlt}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="study-reveal border border-[#24282B] bg-[#08090A] p-7">
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                  Technical Architecture Sheet
                </h3>
                <dl className="mt-6 divide-y divide-[#24282B]">
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 py-3 text-xs"
                    >
                      <dt className="text-[#BFC3C5]/75">{spec.label}</dt>
                      <dd className="font-technical text-right text-[#E9E4D9]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="study-reveal border border-[#24282B] bg-[#08090A]">
                <SmartImage
                  src={project.secondaryImage}
                  alt={project.secondaryImageAlt}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Horological Studies */}
      <section className="border-b border-[#24282B] bg-[#08090A] py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#24282B] pb-6">
            <h2 className="font-editorial text-3xl text-[#E9E4D9]">Related Studies</h2>
            <Link
              to="/#movement-explorer"
              className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] hover:underline"
            >
              Return to 3D Explorer
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.route}
                className="group flex flex-col border border-[#24282B] bg-[#111315] transition-colors hover:border-[#C6A66B]"
              >
                <SmartImage src={rel.heroImage} alt={rel.heroImageAlt} aspectClass="aspect-[4/3]" />
                <div className="p-5">
                  <span className="font-technical text-[11px] text-[#C6A66B]">
                    {rel.number} · {rel.kicker}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-2xl text-[#E9E4D9] group-hover:text-[#C6A66B] transition-colors">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Project Navigation */}
      <section className="bg-[#111315]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#24282B] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Link
            to={prevProject.route}
            className="group flex items-center justify-between gap-4 px-6 py-10 lg:px-12 hover:bg-[#08090A] transition-colors"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#BFC3C5]">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Previous Study</span>
              </span>
              <p className="mt-2 font-editorial text-2xl text-[#E9E4D9] group-hover:text-[#C6A66B] transition-colors">
                {prevProject.number}. {prevProject.title}
              </p>
            </div>
          </Link>

          <Link
            to={nextProject.route}
            className="group flex items-center justify-end gap-4 px-6 py-10 text-right lg:px-12 hover:bg-[#08090A] transition-colors"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#BFC3C5]">
                <span>Next Study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <p className="mt-2 font-editorial text-2xl text-[#E9E4D9] group-hover:text-[#C6A66B] transition-colors">
                {nextProject.number}. {nextProject.title}
              </p>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
};
