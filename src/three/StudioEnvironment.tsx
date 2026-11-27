import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useQuality } from '../context/QualityContext';

interface StudioEnvironmentProps {
  /** Overall illumination multiplier (0.08 -> 1.0 for cinematic hero silhouette reveal) */
  illumination?: number;
  /** Raking spotlight emphasis for finishing inspection */
  rakingLight?: boolean;
}

export const StudioEnvironment: React.FC<StudioEnvironmentProps> = ({
  illumination = 1,
  rakingLight = false,
}) => {
  const { gl, scene } = useThree();
  const { config } = useQuality();

  // Generate procedural RoomEnvironment map for authentic metallic & sapphire reflections
  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    const prevEnv = scene.environment;
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      if (scene.environment === envRT.texture) {
        scene.environment = prevEnv;
      }
      envRT.dispose();
    };
  }, [gl, scene]);

  // Adjust subtle environment intensity with hero scroll illumination
  useEffect(() => {
    if ('environmentIntensity' in scene) {
      (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity =
        0.25 + illumination * 0.85;
    }
  }, [scene, illumination]);

  const keyIntensity = (rakingLight ? 2.6 : 2.1) * illumination;
  const fillIntensity = 0.75 * illumination;
  const rimIntensity = (0.9 + 1.4 * illumination) * (rakingLight ? 1.25 : 1.0);

  return (
    <>
      <color attach="background" args={['#08090A']} />
      <fogExp2 attach="fog" args={['#08090A', 0.045]} />

      {/* Cool sky / dark obsidian ground hemisphere fill */}
      <hemisphereLight args={['#B8CCE0', '#0D0E10', fillIntensity]} />

      {/* Warm champagne-tinted studio key light */}
      <directionalLight
        position={rakingLight ? [4.8, 2.2, 2.4] : [3.8, 4.6, 4.2]}
        intensity={keyIntensity}
        color="#FFF1D6"
        castShadow={config.useShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />

      {/* Crisp silver rim light separating case silhouette from obsidian void */}
      <directionalLight
        position={[-4.2, -1.8, -3.5]}
        intensity={rimIntensity}
        color="#D6E2EE"
      />

      {/* Subtle warm grazing accent for gold gears and ruby jewels */}
      <pointLight
        position={[0.6, -1.4, 2.6]}
        intensity={1.1 * illumination}
        distance={10}
        decay={2}
        color="#E6C78E"
      />
    </>
  );
};
