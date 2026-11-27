import React from 'react';
import { OrbitControls } from '@react-three/drei';
import { useQuality } from '../context/QualityContext';
import { StudioEnvironment } from './StudioEnvironment';
import { WatchModel } from './WatchModel';

export const FinalWatchScene: React.FC = () => {
  const { isSoftwareGl, prefersReducedMotion } = useQuality();

  return (
    <>
      <StudioEnvironment illumination={1.0} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping={!isSoftwareGl}
        autoRotate={!isSoftwareGl && !prefersReducedMotion}
        autoRotateSpeed={0.55}
      />
      <group rotation={[-0.18, -0.25, 0.06]}>
        <WatchModel
          variant="movement"
          dialTransparency={0}
          explodeProgress={0}
          kinematicSpeed={1}
        />
      </group>
    </>
  );
};
