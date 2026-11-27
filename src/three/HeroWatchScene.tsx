import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useQuality } from '../context/QualityContext';
import { StudioEnvironment } from './StudioEnvironment';
import { WatchModel } from './WatchModel';

interface HeroWatchSceneProps {
  /** Normalized scroll progress 0..1 driven by GSAP ScrollTrigger */
  progressRef: React.MutableRefObject<number>;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 0, 0);

function lerpRange(val: number, start: number, end: number): number {
  if (end <= start) return val >= end ? 1 : 0;
  return THREE.MathUtils.clamp((val - start) / (end - start), 0, 1);
}

export const HeroWatchScene: React.FC<HeroWatchSceneProps> = ({ progressRef }) => {
  const { camera } = useThree();
  const { prefersReducedMotion } = useQuality();
  const watchGroupRef = useRef<THREE.Group>(null);
  const [dialTransp, setDialTransp] = React.useState(0);
  const [explode, setExplode] = React.useState(0);
  const [illum, setIllum] = React.useState(0.15);

  const lastStateRef = useRef({ d: 0, e: 0, i: 0.15 });

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const p = prefersReducedMotion ? 0.92 : THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // 1. Lighting ramp from near-black silhouette to full studio illumination
    const targetIllum =
      p < 0.2
        ? 0.08 + lerpRange(p, 0.0, 0.2) * 0.72
        : 0.8 + lerpRange(p, 0.2, 0.5) * 0.25;

    // 2. Dial transparency reveal (0.32 -> 0.58) then partial return at finale (0.85 -> 1.0)
    const openReveal = lerpRange(p, 0.32, 0.56);
    const closeReveal = lerpRange(p, 0.84, 0.98);
    const targetDialTransp = THREE.MathUtils.clamp(openReveal * 0.95 - closeReveal * 0.75, 0, 0.96);

    // 3. Controlled mechanical separation (0.54 -> 0.82 -> returns cleanly)
    const expIn = lerpRange(p, 0.52, 0.76);
    const expOut = lerpRange(p, 0.82, 0.96);
    const targetExplode = THREE.MathUtils.clamp(expIn * 0.62 * (1 - expOut), 0, 0.7);

    // Update React props only when delta is meaningful to avoid redundant re-renders
    if (
      Math.abs(targetDialTransp - lastStateRef.current.d) > 0.02 ||
      Math.abs(targetExplode - lastStateRef.current.e) > 0.02 ||
      Math.abs(targetIllum - lastStateRef.current.i) > 0.03
    ) {
      lastStateRef.current = { d: targetDialTransp, e: targetExplode, i: targetIllum };
      setDialTransp(targetDialTransp);
      setExplode(targetExplode);
      setIllum(targetIllum);
    }

    // 4. Cinematic camera path synchronized to scroll progress
    // Stage 1 (0..0.25): Distant dark silhouette -> mid three-quarter approach
    // Stage 2 (0.25..0.55): Side sweep -> front face inspection
    // Stage 3 (0.55..0.82): Close-up dive toward escapement & gear train
    // Stage 4 (0.82..1.0): Pull back to composed luxury hero finish
    if (p < 0.3) {
      const k = lerpRange(p, 0.0, 0.3);
      _targetPos.set(
        THREE.MathUtils.lerp(2.8, 0.8, k),
        THREE.MathUtils.lerp(0.9, 0.3, k),
        THREE.MathUtils.lerp(6.8, 4.9, k)
      );
      _targetLook.set(0, 0, 0);
    } else if (p < 0.6) {
      const k = lerpRange(p, 0.3, 0.6);
      _targetPos.set(
        THREE.MathUtils.lerp(0.8, -1.65, k),
        THREE.MathUtils.lerp(0.3, -0.35, k),
        THREE.MathUtils.lerp(4.9, 3.65, k)
      );
      _targetLook.set(0, -0.15 * k, 0);
    } else if (p < 0.84) {
      const k = lerpRange(p, 0.6, 0.84);
      _targetPos.set(
        THREE.MathUtils.lerp(-1.65, 1.45, k),
        THREE.MathUtils.lerp(-0.35, -0.6, k),
        THREE.MathUtils.lerp(3.65, 3.2, k)
      );
      _targetLook.set(0.1, -0.35, 0.05);
    } else {
      const k = lerpRange(p, 0.84, 1.0);
      _targetPos.set(
        THREE.MathUtils.lerp(1.45, -0.95, k),
        THREE.MathUtils.lerp(-0.6, 0.28, k),
        THREE.MathUtils.lerp(3.2, 5.1, k)
      );
      _targetLook.set(0, 0, 0);
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5.5, dt);

    _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _targetLook.x, 5.5, dt);
    _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _targetLook.y, 5.5, dt);
    _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _targetLook.z, 5.5, dt);
    camera.lookAt(_currentLook);

    if (watchGroupRef.current) {
      const targetRotY = p < 0.5 ? p * 0.45 : 0.225 - (p - 0.5) * 0.45;
      watchGroupRef.current.rotation.y = THREE.MathUtils.damp(
        watchGroupRef.current.rotation.y,
        targetRotY,
        4.5,
        dt
      );
      watchGroupRef.current.rotation.x = THREE.MathUtils.damp(
        watchGroupRef.current.rotation.x,
        -0.14 + Math.sin(p * Math.PI) * 0.18,
        4.5,
        dt
      );
    }
  });

  return (
    <>
      <StudioEnvironment illumination={illum} />
      <group ref={watchGroupRef} position={[0, 0, 0]}>
        <WatchModel
          variant="movement"
          dialTransparency={dialTransp}
          explodeProgress={explode}
          kinematicSpeed={1}
        />
      </group>
    </>
  );
};
