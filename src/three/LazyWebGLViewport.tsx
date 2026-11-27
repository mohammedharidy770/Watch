import React, { useEffect, useId, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useQuality } from '../context/QualityContext';

interface LazyWebGLViewportProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  priority?: number;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  alwaysMounted?: boolean;
}

export const LazyWebGLViewport: React.FC<LazyWebGLViewportProps> = ({
  children,
  cameraPosition = [0, 0, 5.4],
  fov = 38,
  className = '',
  priority = 0,
  fallbackTitle = 'Calibre MV-01',
  fallbackSubtitle = 'Interactive Mechanical Assembly',
  alwaysMounted = false,
}) => {
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const { config, isSoftwareGl, activeViewportId, reportViewportVisibility, removeViewport } =
    useQuality();
  const [isNearViewport, setIsNearViewport] = useState(alwaysMounted);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
        reportViewportVisibility(id, ratio, priority);
        if (entry.isIntersecting) {
          setIsNearViewport(true);
        }
      },
      {
        rootMargin: '240px 0px 240px 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0],
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      removeViewport(id);
    };
  }, [id, priority, reportViewportVisibility, removeViewport]);

  const isActive = activeViewportId === id || (alwaysMounted && activeViewportId === null);
  const shouldRenderCanvas = (isNearViewport || alwaysMounted) && !contextLost && isActive;

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden bg-[#08090A] ${className}`}>
      {shouldRenderCanvas ? (
        <Canvas
          dpr={config.dpr}
          shadows={config.useShadows}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 50 }}
          gl={{
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance',
            alpha: false,
          }}
          onCreated={({ gl }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.1;

            const canvas = gl.domElement;
            canvas.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
            canvas.addEventListener('webglcontextrestored', () => {
              setContextLost(false);
            });
          }}
        >
          {children}
        </Canvas>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-radial from-[#16191D] via-[#0C0D0F] to-[#08090A] px-6 text-center">
          <div className="h-24 w-24 rounded-full border border-[#C6A66B]/25 flex items-center justify-center mb-5">
            <div className="h-14 w-14 rounded-full border border-[#BFC3C5]/20" />
          </div>
          <p className="font-editorial text-2xl text-[#E9E4D9] tracking-wide">{fallbackTitle}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#BFC3C5]/70">
            {contextLost ? 'Restoring WebGL Viewport…' : fallbackSubtitle}
          </p>
        </div>
      )}
    </div>
  );
};
