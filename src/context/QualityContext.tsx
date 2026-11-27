import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type QualityMode = 'low' | 'medium' | 'high';

interface QualityConfig {
  dpr: number;
  gearSegments: number;
  cylinderSegments: number;
  useShadows: boolean;
  usePhysicalTransmission: boolean;
  envMapResolution: number;
}

const QUALITY_CONFIGS: Record<QualityMode, QualityConfig> = {
  low: {
    dpr: 1,
    gearSegments: 24,
    cylinderSegments: 28,
    useShadows: false,
    usePhysicalTransmission: false,
    envMapResolution: 128,
  },
  medium: {
    dpr: 1.25,
    gearSegments: 40,
    cylinderSegments: 44,
    useShadows: false,
    usePhysicalTransmission: false,
    envMapResolution: 256,
  },
  high: {
    dpr: 1.5,
    gearSegments: 56,
    cylinderSegments: 64,
    useShadows: true,
    usePhysicalTransmission: true,
    envMapResolution: 256,
  },
};

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function detectInitialQuality(isSoftwareGl: boolean): QualityMode {
  if (isSoftwareGl) return 'low';
  if (typeof window === 'undefined') return 'medium';

  const isMobile = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 8;

  if (isMobile || cores <= 4 || memory <= 4) {
    return 'low';
  }
  if (cores <= 8 && memory <= 8) {
    return 'medium';
  }
  return 'medium';
}

interface ViewportEntry {
  id: string;
  ratio: number;
  priority: number;
}

interface QualityContextValue {
  qualityMode: QualityMode;
  setQualityMode: (mode: QualityMode) => void;
  config: QualityConfig;
  isSoftwareGl: boolean;
  prefersReducedMotion: boolean;
  activeViewportId: string | null;
  reportViewportVisibility: (id: string, ratio: number, priority?: number) => void;
  removeViewport: (id: string) => void;
}

const QualityContext = createContext<QualityContextValue | null>(null);

export const QualityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const [qualityMode, setQualityMode] = useState<QualityMode>(() =>
    detectInitialQuality(isSoftwareGl)
  );

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Coordinate active WebGL scenes so only one heavy WebGL canvas renders at a time
  const viewportsRef = useRef<Map<string, ViewportEntry>>(new Map());
  const [activeViewportId, setActiveViewportId] = useState<string | null>(null);

  const recomputeActive = useCallback(() => {
    let bestId: string | null = null;
    let bestScore = 0;

    viewportsRef.current.forEach((entry) => {
      if (entry.ratio > 0.02) {
        const score = entry.ratio + entry.priority * 0.05;
        if (score > bestScore) {
          bestScore = score;
          bestId = entry.id;
        }
      }
    });

    setActiveViewportId((prev) => (prev === bestId ? prev : bestId));
  }, []);

  const reportViewportVisibility = useCallback(
    (id: string, ratio: number, priority = 0) => {
      viewportsRef.current.set(id, { id, ratio, priority });
      recomputeActive();
    },
    [recomputeActive]
  );

  const removeViewport = useCallback(
    (id: string) => {
      viewportsRef.current.delete(id);
      recomputeActive();
    },
    [recomputeActive]
  );

  const effectiveConfig = useMemo(() => {
    const base = QUALITY_CONFIGS[qualityMode];
    if (isSoftwareGl) {
      return {
        ...base,
        dpr: 1,
        useShadows: false,
        usePhysicalTransmission: false,
      };
    }
    return base;
  }, [qualityMode, isSoftwareGl]);

  const value = useMemo<QualityContextValue>(
    () => ({
      qualityMode,
      setQualityMode,
      config: effectiveConfig,
      isSoftwareGl,
      prefersReducedMotion,
      activeViewportId,
      reportViewportVisibility,
      removeViewport,
    }),
    [
      qualityMode,
      effectiveConfig,
      isSoftwareGl,
      prefersReducedMotion,
      activeViewportId,
      reportViewportVisibility,
      removeViewport,
    ]
  );

  return <QualityContext.Provider value={value}>{children}</QualityContext.Provider>;
};

export function useQuality(): QualityContextValue {
  const ctx = useContext(QualityContext);
  if (!ctx) {
    throw new Error('useQuality must be used within a QualityProvider');
  }
  return ctx;
}
