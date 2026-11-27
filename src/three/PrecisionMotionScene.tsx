import React from 'react';
import { OrbitControls } from '@react-three/drei';
import { useQuality } from '../context/QualityContext';
import { StudioEnvironment } from './StudioEnvironment';
import { WatchModel } from './WatchModel';

interface PrecisionMotionSceneProps {
  kinematicSpeed: number;
}

export const PrecisionMotionScene: React.FC<PrecisionMotionSceneProps> = ({ kinematicSpeed }) => {
  const { isSoftwareGl } = useQuality();

  return (
    <>
      <StudioEnvironment illumination={1.08} rakingLight />
      <OrbitControls
        target={[0.14, -0.52, 0.04]}
        enablePan={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.07}
        minDistance={1.6}
        maxDistance={4.8}
      />
      <WatchModel
        variant="skeleton"
        dialTransparency={1}
        transparentCase
        explodeProgress={0.08}
        kinematicSpeed={kinematicSpeed}
      />
    </>
  );
};
