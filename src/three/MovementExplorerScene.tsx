import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { useQuality } from '../context/QualityContext';
import { MOVEMENT_COMPONENTS, MovementComponentId } from '../data/componentsData';
import { Watch3DVariant } from '../data/projectsData';
import { StudioEnvironment } from './StudioEnvironment';
import { WatchModel } from './WatchModel';

export type CameraViewPreset = 'front' | 'side' | 'movement' | 'reset';

interface MovementExplorerSceneProps {
  variant?: Watch3DVariant;
  viewPreset: CameraViewPreset;
  presetVersion: number;
  selectedComponent: MovementComponentId | null;
  onSelectComponent?: (id: MovementComponentId) => void;
  transparentCase: boolean;
  showLabels: boolean;
  explodeProgress: number;
  dialTransparency?: number;
  kinematicSpeed?: number;
}

const PRESET_CAMERAS: Record<CameraViewPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  front: { pos: [0, 0, 5.2], target: [0, 0, 0] },
  side: { pos: [4.8, 0.35, 1.5], target: [0, 0, 0] },
  movement: { pos: [0.55, 0.35, -4.6], target: [0, 0, 0] },
  reset: { pos: [-1.1, 0.45, 5.1], target: [0, 0, 0] },
};

const _goalPos = new THREE.Vector3();
const _goalTarget = new THREE.Vector3();

export const MovementExplorerScene: React.FC<MovementExplorerSceneProps> = ({
  variant = 'movement',
  viewPreset,
  presetVersion,
  selectedComponent,
  onSelectComponent,
  transparentCase,
  showLabels,
  explodeProgress,
  dialTransparency = 0.88,
  kinematicSpeed = 1,
}) => {
  const { camera } = useThree();
  const { isSoftwareGl } = useQuality();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const transitionActiveRef = useRef<boolean>(false);

  // Trigger smooth camera glide when preset changes
  useEffect(() => {
    const preset = PRESET_CAMERAS[viewPreset];
    _goalPos.set(...preset.pos);
    _goalTarget.set(...preset.target);
    transitionActiveRef.current = true;
  }, [viewPreset, presetVersion]);

  // Trigger smooth camera glide when a specific component is selected
  useEffect(() => {
    if (!selectedComponent) return;
    const comp = MOVEMENT_COMPONENTS.find((c) => c.id === selectedComponent);
    if (!comp) return;
    _goalPos.set(...comp.cameraPosition);
    _goalTarget.set(...comp.anchorPosition);
    transitionActiveRef.current = true;
  }, [selectedComponent]);

  useFrame((_, rawDelta) => {
    if (!transitionActiveRef.current) return;
    const dt = Math.min(rawDelta, 0.05);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, _goalPos.x, 5.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, _goalPos.y, 5.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, _goalPos.z, 5.5, dt);

    if (controlsRef.current) {
      controlsRef.current.target.x = THREE.MathUtils.damp(
        controlsRef.current.target.x,
        _goalTarget.x,
        5.5,
        dt
      );
      controlsRef.current.target.y = THREE.MathUtils.damp(
        controlsRef.current.target.y,
        _goalTarget.y,
        5.5,
        dt
      );
      controlsRef.current.target.z = THREE.MathUtils.damp(
        controlsRef.current.target.z,
        _goalTarget.z,
        5.5,
        dt
      );
      controlsRef.current.update();
    }

    if (camera.position.distanceTo(_goalPos) < 0.025) {
      transitionActiveRef.current = false;
    }
  });

  return (
    <>
      <StudioEnvironment illumination={1.0} rakingLight={variant === 'craftsmanship'} />
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.07}
        minDistance={2.2}
        maxDistance={8.5}
        onStart={() => {
          // Cancel scripted glide immediately when user interacts
          transitionActiveRef.current = false;
        }}
      />
      <WatchModel
        variant={variant}
        dialTransparency={dialTransparency}
        transparentCase={transparentCase}
        explodeProgress={explodeProgress}
        selectedComponent={selectedComponent}
        onSelectComponent={onSelectComponent}
        showLabels={showLabels}
        interactive
        kinematicSpeed={kinematicSpeed}
      />
    </>
  );
};
