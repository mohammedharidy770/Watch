import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useQuality } from '../context/QualityContext';
import { MOVEMENT_COMPONENTS, MovementComponentId } from '../data/componentsData';
import { Watch3DVariant } from '../data/projectsData';
import {
  createBridgeGeometry,
  createDauphineHandGeometry,
  createGearGeometry,
  createPalletForkGeometry,
  createRotorGeometry,
  createSpiralSpringGeometry,
  createWatchLugGeometry,
} from './geometries';
import { createWatchTextures } from './textures';

export interface WatchModelProps {
  variant?: Watch3DVariant;
  /** 0 = solid dial, 1 = transparent dial revealing movement */
  dialTransparency?: number;
  /** 0 = solid steel case, 1 = ghosted translucent case */
  transparentCase?: boolean;
  /** 0 = assembled, 1 = exploded layers along Z */
  explodeProgress?: number;
  /** Currently selected component ID in explorer */
  selectedComponent?: MovementComponentId | null;
  /** Callback when user clicks a movement component in 3D */
  onSelectComponent?: (id: MovementComponentId) => void;
  /** Show 3D pointer labels for components */
  showLabels?: boolean;
  /** Interactive hover/click cursor & raycast enabled */
  interactive?: boolean;
  /** Speed multiplier for balance & gear kinematics (0 = paused, 0.25 = slow-mo, 1 = normal) */
  kinematicSpeed?: number;
  /** Optional subtle continuous turntable drift */
  autoDrift?: boolean;
}

const HOUR_INDEX_POSITIONS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI * 2) / 12 - Math.PI / 2;
  const r = 1.44;
  return {
    x: Math.cos(angle) * r,
    y: Math.sin(angle) * r,
    rotZ: angle + Math.PI / 2,
    isCardinal: i % 3 === 0,
  };
});

const BLUED_SCREW_COORDS: [number, number, number][] = [
  [-0.82, 0.52, 0.12],
  [-0.22, 0.78, 0.12],
  [0.62, 0.62, 0.12],
  [0.86, 0.14, 0.12],
  [0.54, -0.34, 0.12],
  [-0.45, -0.68, 0.12],
  [0.0, -1.04, 0.12],
  [-0.78, -0.18, 0.12],
];

const RUBY_JEWEL_COORDS: [number, number, number, number][] = [
  [0.0, 0.0, 0.12, 0.065], // center wheel
  [-0.52, 0.44, 0.12, 0.055], // barrel arbor
  [0.24, 0.32, 0.12, 0.048], // third wheel
  [0.36, -0.16, 0.12, 0.048], // fourth wheel
  [0.38, -0.44, 0.12, 0.042], // escape wheel
  [0.0, -0.68, 0.14, 0.062], // balance shock jewel
  [0.22, -0.58, 0.12, 0.036], // pallet fork pivot
];

const _tmpMatrix = new THREE.Matrix4();
const _tmpPos = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpScale = new THREE.Vector3();
const _tmpEuler = new THREE.Euler();

export const WatchModel: React.FC<WatchModelProps> = ({
  variant = 'movement',
  dialTransparency = 0,
  transparentCase = false,
  explodeProgress = 0,
  selectedComponent = null,
  onSelectComponent,
  showLabels = false,
  interactive = false,
  kinematicSpeed = 1,
  autoDrift = false,
}) => {
  const { gl, invalidate } = useThree();
  const { config, prefersReducedMotion } = useQuality();

  const isSkeleton = variant === 'skeleton';
  const isTourbillon = variant === 'tourbillon';
  const isChronograph = variant === 'chronograph';

  // Group refs for smooth exploded view + kinematics without React re-renders
  const rootRef = useRef<THREE.Group>(null);
  const crystalGroupRef = useRef<THREE.Group>(null);
  const handsGroupRef = useRef<THREE.Group>(null);
  const dialGroupRef = useRef<THREE.Group>(null);
  const bridgesGroupRef = useRef<THREE.Group>(null);
  const gearTrainGroupRef = useRef<THREE.Group>(null);
  const barrelGroupRef = useRef<THREE.Group>(null);
  const balanceGroupRef = useRef<THREE.Group>(null);
  const escapementGroupRef = useRef<THREE.Group>(null);
  const mainplateGroupRef = useRef<THREE.Group>(null);
  const rotorGroupRef = useRef<THREE.Group>(null);
  const casebackGroupRef = useRef<THREE.Group>(null);

  // Moving parts refs
  const barrelWheelRef = useRef<THREE.Mesh>(null);
  const mainspringMeshRef = useRef<THREE.Mesh>(null);
  const centerWheelRef = useRef<THREE.Mesh>(null);
  const thirdWheelRef = useRef<THREE.Mesh>(null);
  const fourthWheelRef = useRef<THREE.Mesh>(null);
  const escapeWheelRef = useRef<THREE.Mesh>(null);
  const palletForkRef = useRef<THREE.Mesh>(null);
  const balanceWheelRef = useRef<THREE.Group>(null);
  const hairspringRef = useRef<THREE.Mesh>(null);
  const tourbillonCageRef = useRef<THREE.Group>(null);
  const columnWheelRef = useRef<THREE.Mesh>(null);
  const rotorSpinRef = useRef<THREE.Group>(null);

  const hourHandRef = useRef<THREE.Mesh>(null);
  const minuteHandRef = useRef<THREE.Mesh>(null);
  const secondHandRef = useRef<THREE.Mesh>(null);

  const indicesInstancedRef = useRef<THREE.InstancedMesh>(null);
  const screwsInstancedRef = useRef<THREE.InstancedMesh>(null);

  const simTimeRef = useRef<number>(0);
  const currentExplodeRef = useRef<number>(explodeProgress);
  const currentDialAlphaRef = useRef<number>(isSkeleton ? 0 : 1 - dialTransparency);

  // Build procedural textures
  const textures = useMemo(() => {
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    return createWatchTextures(maxAniso, isSkeleton);
  }, [gl, isSkeleton]);

  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  // Build procedural horological geometries
  const geos = useMemo(() => {
    const seg = config.cylinderSegments;
    const isLow = config.gearSegments <= 24;

    const barrelGear = createGearGeometry({
      teeth: isLow ? 32 : 48,
      outerRadius: 0.44,
      rootRadius: 0.39,
      rimInnerRadius: 0.31,
      hubRadius: 0.09,
      spokes: 5,
      thickness: 0.055,
      bevel: !isLow,
    });

    const centerWheel = createGearGeometry({
      teeth: isLow ? 28 : 42,
      outerRadius: 0.34,
      rootRadius: 0.30,
      rimInnerRadius: 0.24,
      hubRadius: 0.075,
      spokes: 5,
      thickness: 0.036,
      bevel: !isLow,
    });

    const thirdWheel = createGearGeometry({
      teeth: isLow ? 24 : 36,
      outerRadius: 0.26,
      rootRadius: 0.225,
      rimInnerRadius: 0.175,
      hubRadius: 0.06,
      spokes: 5,
      thickness: 0.032,
      bevel: !isLow,
    });

    const fourthWheel = createGearGeometry({
      teeth: isLow ? 22 : 32,
      outerRadius: 0.23,
      rootRadius: 0.195,
      rimInnerRadius: 0.15,
      hubRadius: 0.055,
      spokes: 4,
      thickness: 0.03,
      bevel: !isLow,
    });

    const escapeWheel = createGearGeometry({
      teeth: 15,
      outerRadius: 0.165,
      rootRadius: 0.125,
      rimInnerRadius: 0.098,
      hubRadius: 0.036,
      spokes: 4,
      thickness: 0.024,
      bevel: false,
    });

    const balanceWheel = createGearGeometry({
      teeth: 16,
      outerRadius: 0.34,
      rootRadius: 0.315,
      rimInnerRadius: 0.27,
      hubRadius: 0.07,
      spokes: 4,
      thickness: 0.036,
      bevel: !isLow,
    });

    const columnWheel = createGearGeometry({
      teeth: 10,
      outerRadius: 0.15,
      rootRadius: 0.11,
      rimInnerRadius: 0.06,
      hubRadius: 0.04,
      spokes: 0,
      thickness: 0.08,
      bevel: false,
    });

    const mainspring = createSpiralSpringGeometry({
      turns: 5.5,
      innerRadius: 0.07,
      outerRadius: 0.31,
      tubeRadius: 0.011,
      pointsPerTurn: isLow ? 16 : 24,
    });

    const hairspring = createSpiralSpringGeometry({
      turns: 5.0,
      innerRadius: 0.04,
      outerRadius: 0.21,
      tubeRadius: 0.0055,
      pointsPerTurn: isLow ? 16 : 24,
    });

    const hourHand = createDauphineHandGeometry(0.86, 0.11, 0.22, 0.022);
    const minuteHand = createDauphineHandGeometry(1.28, 0.085, 0.26, 0.02);
    const secondHand = createDauphineHandGeometry(1.38, 0.028, 0.36, 0.012);

    const palletFork = createPalletForkGeometry(0.28, 0.02);
    const rotor = createRotorGeometry(1.26, 0.22, 0.055);
    const lug = createWatchLugGeometry(0.27, 0.62, 0.36);

    const upperBridge = createBridgeGeometry(
      [
        [-0.96, 0.26],
        [-0.85, 0.72],
        [-0.25, 0.96],
        [0.45, 0.88],
        [0.92, 0.54],
        [0.96, 0.12],
        [0.42, 0.06],
        [0.12, 0.24],
        [-0.24, 0.08],
        [-0.78, 0.12],
      ],
      0.048,
      !isLow
    );

    const balanceCock = createBridgeGeometry(
      [
        [-0.28, -0.58],
        [-0.08, -0.42],
        [0.18, -0.52],
        [0.26, -0.82],
        [0.06, -1.18],
        [-0.14, -1.16],
        [-0.18, -0.82],
      ],
      0.042,
      !isLow
    );

    const caseRing = new THREE.CylinderGeometry(1.88, 1.84, 0.56, seg, 1, true);
    caseRing.rotateX(Math.PI / 2);

    const bezelRing = new THREE.TorusGeometry(1.74, 0.14, 18, seg);
    const casebackRing = new THREE.TorusGeometry(1.74, 0.11, 14, seg);
    const crystalDome = new THREE.SphereGeometry(
      1.66,
      seg,
      Math.max(12, Math.floor(seg / 2)),
      0,
      Math.PI * 2,
      0,
      Math.PI * 0.28
    );
    crystalDome.rotateX(Math.PI / 2);
    crystalDome.scale(1, 1, 0.22);

    const mainplate = new THREE.CylinderGeometry(1.52, 1.52, 0.09, seg);
    mainplate.rotateX(Math.PI / 2);

    const dialDisc = new THREE.CircleGeometry(1.56, seg);

    const strapSegment = new THREE.BoxGeometry(1.06, 1.55, 0.15, 2, 8, 2);

    return {
      barrelGear,
      centerWheel,
      thirdWheel,
      fourthWheel,
      escapeWheel,
      balanceWheel,
      columnWheel,
      mainspring,
      hairspring,
      hourHand,
      minuteHand,
      secondHand,
      palletFork,
      rotor,
      lug,
      upperBridge,
      balanceCock,
      caseRing,
      bezelRing,
      casebackRing,
      crystalDome,
      mainplate,
      dialDisc,
      strapSegment,
    };
  }, [config.cylinderSegments, config.gearSegments]);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos]);

  // Calibrated PBR Materials
  const mats = useMemo(() => {
    const brushedSteel = new THREE.MeshPhysicalMaterial({
      color: '#C2C7CC',
      metalness: 0.94,
      roughness: 0.24,
      anisotropy: 0.7,
      clearcoat: 0.2,
      clearcoatRoughness: 0.25,
      transparent: transparentCase,
      opacity: transparentCase ? 0.22 : 1.0,
      depthWrite: !transparentCase,
    });

    const polishedSteel = new THREE.MeshStandardMaterial({
      color: '#DFE3E6',
      metalness: 0.98,
      roughness: 0.08,
      transparent: transparentCase,
      opacity: transparentCase ? 0.28 : 1.0,
      depthWrite: !transparentCase,
    });

    const champagneGold = new THREE.MeshStandardMaterial({
      color: '#C8A76B',
      metalness: 0.95,
      roughness: 0.18,
    });

    const darkRhodiumBridge = new THREE.MeshStandardMaterial({
      color: '#34393F',
      metalness: 0.88,
      roughness: 0.28,
      bumpMap: textures.genevaBump,
      bumpScale: 0.008,
    });

    const mainplateMat = new THREE.MeshStandardMaterial({
      color: '#1E2125',
      metalness: 0.82,
      roughness: 0.38,
      bumpMap: textures.perlageBump,
      bumpScale: 0.009,
    });

    const bluedSteel = new THREE.MeshStandardMaterial({
      color: '#1E467A',
      metalness: 0.92,
      roughness: 0.14,
    });

    const rubyJewel = new THREE.MeshPhysicalMaterial({
      color: '#A91138',
      emissive: '#3D0210',
      emissiveIntensity: 0.35,
      metalness: 0.05,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const sapphireCrystal = new THREE.MeshPhysicalMaterial({
      color: '#EFF4FA',
      metalness: 0.0,
      roughness: 0.04,
      ior: 1.77,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      transmission: config.usePhysicalTransmission ? 0.92 : 0,
      thickness: 0.4,
      transparent: true,
      opacity: config.usePhysicalTransmission ? 1.0 : 0.2,
      depthWrite: false,
    });

    const dialMat = new THREE.MeshStandardMaterial({
      map: textures.dialColor,
      metalness: 0.55,
      roughness: 0.32,
      transparent: true,
      opacity: isSkeleton ? 0 : 1 - dialTransparency,
      depthWrite: !isSkeleton && dialTransparency < 0.05,
    });

    const leatherStrap = new THREE.MeshStandardMaterial({
      color: '#171719',
      metalness: 0.05,
      roughness: 0.82,
      bumpMap: textures.strapBump,
      bumpScale: 0.015,
      transparent: transparentCase,
      opacity: transparentCase ? 0.16 : 1.0,
    });

    const ivoryLume = new THREE.MeshStandardMaterial({
      color: '#EAE5DA',
      emissive: '#C6A66B',
      emissiveIntensity: 0.18,
      roughness: 0.3,
      metalness: 0.2,
    });

    return {
      brushedSteel,
      polishedSteel,
      champagneGold,
      darkRhodiumBridge,
      mainplateMat,
      bluedSteel,
      rubyJewel,
      sapphireCrystal,
      dialMat,
      leatherStrap,
      ivoryLume,
    };
  }, [
    textures,
    transparentCase,
    config.usePhysicalTransmission,
    isSkeleton,
    dialTransparency,
  ]);

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  // Populate instanced applied hour indices and blued screws once
  useEffect(() => {
    if (indicesInstancedRef.current) {
      HOUR_INDEX_POSITIONS.forEach((idx, i) => {
        _tmpPos.set(idx.x, idx.y, 0.26);
        _tmpEuler.set(0, 0, idx.rotZ);
        _tmpQuat.setFromEuler(_tmpEuler);
        _tmpScale.set(idx.isCardinal ? 1.35 : 0.95, idx.isCardinal ? 1.25 : 1.0, 1.0);
        _tmpMatrix.compose(_tmpPos, _tmpQuat, _tmpScale);
        indicesInstancedRef.current!.setMatrixAt(i, _tmpMatrix);
      });
      indicesInstancedRef.current.instanceMatrix.needsUpdate = true;
      indicesInstancedRef.current.computeBoundingSphere();
    }

    if (screwsInstancedRef.current) {
      BLUED_SCREW_COORDS.forEach(([x, y, z], i) => {
        _tmpPos.set(x, y, z);
        _tmpEuler.set(Math.PI / 2, 0, i * 0.7);
        _tmpQuat.setFromEuler(_tmpEuler);
        _tmpScale.set(1, 1, 1);
        _tmpMatrix.compose(_tmpPos, _tmpQuat, _tmpScale);
        screwsInstancedRef.current!.setMatrixAt(i, _tmpMatrix);
      });
      screwsInstancedRef.current.instanceMatrix.needsUpdate = true;
      screwsInstancedRef.current.computeBoundingSphere();
    }
  }, [geos]);

  // Helper to get emissive highlight color when a component is selected
  const getHighlightProps = (id: MovementComponentId) => {
    const active = selectedComponent === id;
    return {
      emissive: active ? '#C6A66B' : '#000000',
      emissiveIntensity: active ? 0.55 : 0,
    };
  };

  // Click handler for interactive 3D picking
  const handlePick = (id: MovementComponentId) => (e: ThreeEvent<MouseEvent>) => {
    if (!interactive || !onSelectComponent) return;
    e.stopPropagation();
    onSelectComponent(id);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    if (!interactive) return;
    document.body.style.cursor = 'auto';
  };

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  // Frame loop: smooth damping for exploded view, dial opacity, and mechanical kinematics
  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const effectiveSpeed = prefersReducedMotion ? 0 : kinematicSpeed;
    simTimeRef.current += dt * effectiveSpeed;
    const t = simTimeRef.current;

    // Smoothly damp exploded layer separation
    const prevExplode = currentExplodeRef.current;
    currentExplodeRef.current = THREE.MathUtils.damp(prevExplode, explodeProgress, 7, dt);
    const ex = currentExplodeRef.current;

    // Smoothly damp dial opacity (unless skeletonized)
    const targetAlpha = isSkeleton ? 0 : Math.max(0, Math.min(1, 1 - dialTransparency));
    currentDialAlphaRef.current = THREE.MathUtils.damp(currentDialAlphaRef.current, targetAlpha, 7, dt);
    mats.dialMat.opacity = currentDialAlphaRef.current;
    mats.dialMat.visible = currentDialAlphaRef.current > 0.015;

    // Apply exploded layer offsets along Z axis
    if (crystalGroupRef.current) crystalGroupRef.current.position.z = 0.34 + ex * 1.35;
    if (handsGroupRef.current) handsGroupRef.current.position.z = ex * 0.98;
    if (dialGroupRef.current) dialGroupRef.current.position.z = ex * 0.64;
    if (bridgesGroupRef.current) bridgesGroupRef.current.position.z = ex * 0.24;
    if (gearTrainGroupRef.current) gearTrainGroupRef.current.position.z = -ex * 0.05;
    if (barrelGroupRef.current) barrelGroupRef.current.position.z = -ex * 0.22;
    if (balanceGroupRef.current) balanceGroupRef.current.position.z = ex * 0.08;
    if (escapementGroupRef.current) escapementGroupRef.current.position.z = -ex * 0.14;
    if (mainplateGroupRef.current) mainplateGroupRef.current.position.z = -ex * 0.48;
    if (rotorGroupRef.current) rotorGroupRef.current.position.z = -0.22 - ex * 0.85;
    if (casebackGroupRef.current) casebackGroupRef.current.position.z = -0.28 - ex * 1.18;

    // Subtle slow showcase rotation if enabled
    if (autoDrift && rootRef.current && !prefersReducedMotion) {
      rootRef.current.rotation.y = Math.sin(t * 0.25) * 0.28;
    }

    // Mechanical horology kinematics
    // 1. Balance wheel sinusoidal oscillation (visual beat ~2.5 Hz so spokes stay legible at 60fps)
    const balanceAngle = Math.sin(t * Math.PI * 3.8) * 1.35;
    if (balanceWheelRef.current) {
      balanceWheelRef.current.rotation.z = balanceAngle;
    }
    if (hairspringRef.current) {
      const breathe = 1 + Math.sin(t * Math.PI * 3.8) * 0.045;
      hairspringRef.current.scale.set(breathe, breathe, 1);
    }

    // 2. Pallet fork discrete rocking in sync with balance zero-crossing
    if (palletForkRef.current) {
      const forkSwing = Math.tanh(Math.sin(t * Math.PI * 3.8) * 3.5) * 0.16;
      palletForkRef.current.rotation.z = forkSwing;
    }

    // 3. Stepped escape wheel + continuous gear train meshing
    if (escapeWheelRef.current) {
      escapeWheelRef.current.rotation.z = -t * 1.15;
    }
    if (fourthWheelRef.current) {
      fourthWheelRef.current.rotation.z = t * 0.45;
    }
    if (thirdWheelRef.current) {
      thirdWheelRef.current.rotation.z = -t * 0.22;
    }
    if (centerWheelRef.current) {
      centerWheelRef.current.rotation.z = t * 0.09;
    }
    if (barrelWheelRef.current) {
      barrelWheelRef.current.rotation.z = -t * 0.04;
    }
    if (mainspringMeshRef.current) {
      mainspringMeshRef.current.rotation.z = -t * 0.04;
    }

    // 4. Tourbillon carriage (1 rotation per 15s visual showcase or 60s)
    if (tourbillonCageRef.current) {
      tourbillonCageRef.current.rotation.z = -t * ((Math.PI * 2) / 18);
    }

    // 5. Chronograph column wheel gentle indexing micro-oscillation
    if (columnWheelRef.current) {
      columnWheelRef.current.rotation.z = t * 0.12;
    }

    // 6. Automatic oscillating rotor gentle inertial swing
    if (rotorSpinRef.current) {
      rotorSpinRef.current.rotation.z = Math.sin(t * 0.45) * 0.75 + Math.cos(t * 0.19) * 0.55;
    }

    // 7. Hands (classic 10:10 aesthetic starting offset + live sweeping seconds)
    if (hourHandRef.current) {
      hourHandRef.current.rotation.z = 0.92 - t * 0.002;
    }
    if (minuteHandRef.current) {
      minuteHandRef.current.rotation.z = -0.98 - t * 0.015;
    }
    if (secondHandRef.current) {
      secondHandRef.current.rotation.z = -t * ((Math.PI * 2) / 60);
    }

    if (Math.abs(ex - explodeProgress) > 0.001) {
      invalidate();
    }
  });

  return (
    <group ref={rootRef}>
      {/* OUTER WATCH CASE & LUGS */}
      <group>
        {/* Brushed middle case cylinder */}
        <mesh geometry={geos.caseRing} material={mats.brushedSteel} castShadow receiveShadow />

        {/* Inner case wall */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.polishedSteel}>
          <cylinderGeometry args={[1.6, 1.6, 0.54, config.cylinderSegments, 1, true]} />
        </mesh>

        {/* Chamfered front bezel */}
        <mesh
          geometry={geos.bezelRing}
          material={mats.polishedSteel}
          position={[0, 0, 0.27]}
          castShadow
        />

        {/* Fluted winding crown at 3 o'clock */}
        <group position={[1.98, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={mats.brushedSteel}>
            <cylinderGeometry args={[0.16, 0.16, 0.18, 20]} />
          </mesh>
          <mesh position={[-0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.polishedSteel}>
            <cylinderGeometry args={[0.08, 0.08, 0.16, 16]} />
          </mesh>
          <mesh position={[0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.champagneGold}>
            <cylinderGeometry args={[0.11, 0.11, 0.03, 20]} />
          </mesh>
        </group>

        {/* Chronograph Pushers at 2 o'clock & 4 o'clock */}
        {isChronograph && (
          <>
            <group position={[1.68, 0.96, 0]} rotation={[0, 0, Math.PI / 6]}>
              <mesh rotation={[0, 0, Math.PI / 2]} material={mats.polishedSteel}>
                <cylinderGeometry args={[0.09, 0.09, 0.24, 16]} />
              </mesh>
              <mesh position={[0.11, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.champagneGold}>
                <cylinderGeometry args={[0.105, 0.105, 0.05, 16]} />
              </mesh>
            </group>
            <group position={[1.68, -0.96, 0]} rotation={[0, 0, -Math.PI / 6]}>
              <mesh rotation={[0, 0, Math.PI / 2]} material={mats.polishedSteel}>
                <cylinderGeometry args={[0.09, 0.09, 0.24, 16]} />
              </mesh>
              <mesh position={[0.11, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.champagneGold}>
                <cylinderGeometry args={[0.105, 0.105, 0.05, 16]} />
              </mesh>
            </group>
          </>
        )}

        {/* Four ergonomic sculpted watch lugs */}
        {[
          { x: -0.66, y: 1.72, rz: 0.06, rx: 0.12 },
          { x: 0.66, y: 1.72, rz: -0.06, rx: 0.12 },
          { x: -0.66, y: -1.72, rz: Math.PI - 0.06, rx: -0.12 },
          { x: 0.66, y: -1.72, rz: Math.PI + 0.06, rx: -0.12 },
        ].map((l, idx) => (
          <mesh
            key={idx}
            geometry={geos.lug}
            material={mats.brushedSteel}
            position={[l.x, l.y, -0.04]}
            rotation={[l.rx, 0, l.rz]}
            castShadow
          />
        ))}

        {/* Stitched calfskin leather strap segments */}
        <mesh
          geometry={geos.strapSegment}
          material={mats.leatherStrap}
          position={[0, 2.52, -0.18]}
          rotation={[0.26, 0, 0]}
        />
        <mesh
          geometry={geos.strapSegment}
          material={mats.leatherStrap}
          position={[0, -2.52, -0.18]}
          rotation={[-0.26, 0, 0]}
        />
        {/* Brushed steel pin buckle at 12 o'clock strap end */}
        <mesh position={[0, 3.22, -0.4]} rotation={[0.26, 0, 0]} material={mats.brushedSteel}>
          <boxGeometry args={[1.12, 0.16, 0.18]} />
        </mesh>
      </group>

      {/* CASEBACK EXHIBITION RING */}
      <group ref={casebackGroupRef} position={[0, 0, -0.28]}>
        <mesh geometry={geos.casebackRing} material={mats.polishedSteel} />
        <mesh material={mats.sapphireCrystal} position={[0, 0, -0.02]}>
          <circleGeometry args={[1.55, config.cylinderSegments]} />
        </mesh>
      </group>

      {/* SAPPHIRE CRYSTAL DOME */}
      <group ref={crystalGroupRef} position={[0, 0, 0.34]}>
        <mesh geometry={geos.crystalDome} material={mats.sapphireCrystal} renderOrder={5} />
      </group>

      {/* HANDS ASSEMBLY */}
      <group ref={handsGroupRef}>
        <mesh ref={hourHandRef} geometry={geos.hourHand} material={mats.champagneGold} position={[0, 0, 0.29]} />
        <mesh ref={minuteHandRef} geometry={geos.minuteHand} material={mats.ivoryLume} position={[0, 0, 0.32]} />
        <mesh ref={secondHandRef} geometry={geos.secondHand} material={mats.champagneGold} position={[0, 0, 0.35]} />
        {/* Center pinion cap */}
        <mesh position={[0, 0, 0.36]} rotation={[Math.PI / 2, 0, 0]} material={mats.polishedSteel}>
          <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        </mesh>
      </group>

      {/* DIAL & APPLIED HOUR INDICES */}
      <group ref={dialGroupRef}>
        <mesh geometry={geos.dialDisc} material={mats.dialMat} position={[0, 0, 0.24]} />
        {/* Applied champagne gold chapter ring */}
        <mesh position={[0, 0, 0.25]} material={mats.champagneGold}>
          <torusGeometry args={[1.54, 0.022, 10, config.cylinderSegments]} />
        </mesh>
        {/* 12 Applied baton hour markers */}
        <instancedMesh
          ref={indicesInstancedRef}
          args={[undefined, undefined, 12]}
          frustumCulled={false}
          material={mats.champagneGold}
        >
          <boxGeometry args={[0.045, 0.16, 0.026]} />
        </instancedMesh>
      </group>

      {/* MAINPLATE (PERLAGE BASE) */}
      <group ref={mainplateGroupRef}>
        <mesh geometry={geos.mainplate} material={mats.mainplateMat} position={[0, 0, -0.09]} />
      </group>

      {/* BARREL & MAINSPRING */}
      <group ref={barrelGroupRef}>
        <mesh
          ref={barrelWheelRef}
          geometry={geos.barrelGear}
          position={[-0.52, 0.44, 0.01]}
          onClick={handlePick('barrel')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#D2B47C"
            metalness={0.94}
            roughness={0.22}
            {...getHighlightProps('barrel')}
          />
        </mesh>
        <mesh
          ref={mainspringMeshRef}
          geometry={geos.mainspring}
          position={[-0.52, 0.44, 0.01]}
          onClick={handlePick('mainspring')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#9EA6B0"
            metalness={0.92}
            roughness={0.18}
            {...getHighlightProps('mainspring')}
          />
        </mesh>
      </group>

      {/* MAIN GEAR TRAIN */}
      <group ref={gearTrainGroupRef}>
        <mesh
          ref={centerWheelRef}
          geometry={geos.centerWheel}
          position={[0.0, 0.0, 0.02]}
          onClick={handlePick('gear-train')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#C8A76B"
            metalness={0.95}
            roughness={0.18}
            {...getHighlightProps('gear-train')}
          />
        </mesh>

        <mesh
          ref={thirdWheelRef}
          geometry={geos.thirdWheel}
          position={[0.24, 0.32, 0.04]}
          onClick={handlePick('gear-train')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#D2B47C"
            metalness={0.95}
            roughness={0.2}
            {...getHighlightProps('gear-train')}
          />
        </mesh>

        <mesh
          ref={fourthWheelRef}
          geometry={geos.fourthWheel}
          position={[0.36, -0.16, 0.02]}
          onClick={handlePick('gear-train')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#C6C9CD"
            metalness={0.94}
            roughness={0.16}
            {...getHighlightProps('gear-train')}
          />
        </mesh>

        {/* Chronograph column wheel at 12 o'clock */}
        {isChronograph && (
          <mesh
            ref={columnWheelRef}
            geometry={geos.columnWheel}
            position={[0.14, 0.72, 0.06]}
            material={mats.polishedSteel}
          />
        )}
      </group>

      {/* SWISS LEVER ESCAPEMENT */}
      <group ref={escapementGroupRef}>
        <mesh
          ref={escapeWheelRef}
          geometry={geos.escapeWheel}
          position={[0.38, -0.44, 0.03]}
          onClick={handlePick('escapement')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#D8BA80"
            metalness={0.96}
            roughness={0.14}
            {...getHighlightProps('escapement')}
          />
        </mesh>
        <mesh
          ref={palletForkRef}
          geometry={geos.palletFork}
          position={[0.22, -0.58, 0.04]}
          rotation={[0, 0, -0.7]}
          onClick={handlePick('escapement')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color="#DFE3E7"
            metalness={0.96}
            roughness={0.12}
            {...getHighlightProps('escapement')}
          />
        </mesh>
      </group>

      {/* BALANCE WHEEL & HAIRSPRING (+ TOURBILLON CAGE WHEN VARIANT === 'tourbillon') */}
      <group ref={balanceGroupRef}>
        <group
          ref={isTourbillon ? tourbillonCageRef : undefined}
          position={[0.0, -0.68, 0.05]}
        >
          {isTourbillon && (
            <mesh material={mats.polishedSteel} position={[0, 0, 0.02]}>
              <torusGeometry args={[0.42, 0.025, 10, 32]} />
            </mesh>
          )}
          <group
            ref={balanceWheelRef}
            onClick={handlePick('balance-wheel')}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
          >
            <mesh geometry={geos.balanceWheel}>
              <meshStandardMaterial
                color="#CFAF72"
                metalness={0.96}
                roughness={0.14}
                {...getHighlightProps('balance-wheel')}
              />
            </mesh>
          </group>
          <mesh
            ref={hairspringRef}
            geometry={geos.hairspring}
            position={[0, 0, 0.03]}
            onClick={handlePick('balance-wheel')}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
          >
            <meshStandardMaterial
              color="#2A5B9A"
              metalness={0.92}
              roughness={0.16}
              {...getHighlightProps('balance-wheel')}
            />
          </mesh>
        </group>
      </group>

      {/* MOVEMENT BRIDGES, BLUED SCREWS & RUBY JEWELS */}
      <group ref={bridgesGroupRef}>
        <mesh
          geometry={geos.upperBridge}
          position={[0, 0, 0.09]}
          onClick={handlePick('bridges')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <meshStandardMaterial
            color={isSkeleton ? '#292D32' : '#3E434A'}
            metalness={0.88}
            roughness={0.26}
            bumpMap={textures.genevaBump}
            bumpScale={0.008}
            {...getHighlightProps('bridges')}
          />
        </mesh>

        {!isTourbillon && (
          <mesh
            geometry={geos.balanceCock}
            position={[0, 0, 0.11]}
            onClick={handlePick('bridges')}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
          >
            <meshStandardMaterial
              color={isSkeleton ? '#292D32' : '#454B52'}
              metalness={0.9}
              roughness={0.22}
              bumpMap={textures.genevaBump}
              bumpScale={0.007}
              {...getHighlightProps('bridges')}
            />
          </mesh>
        )}

        {/* Thermally blued screws */}
        <instancedMesh
          ref={screwsInstancedRef}
          args={[undefined, undefined, BLUED_SCREW_COORDS.length]}
          frustumCulled={false}
          material={mats.bluedSteel}
        >
          <cylinderGeometry args={[0.042, 0.042, 0.024, 12]} />
        </instancedMesh>

        {/* Synthetic Ruby Jewel Bearings */}
        {RUBY_JEWEL_COORDS.map(([x, y, z, radius], i) => (
          <mesh
            key={i}
            position={[x, y, z]}
            rotation={[Math.PI / 2, 0, 0]}
            onClick={handlePick('jewels')}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
          >
            <cylinderGeometry args={[radius, radius, 0.026, 16]} />
            <meshPhysicalMaterial
              color="#B3123D"
              emissive={selectedComponent === 'jewels' ? '#FF4D79' : '#420312'}
              emissiveIntensity={selectedComponent === 'jewels' ? 0.9 : 0.4}
              metalness={0.05}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
        ))}
      </group>

      {/* OSCILLATING WINDING ROTOR (EXHIBITION CASEBACK SIDE) */}
      <group ref={rotorGroupRef} position={[0, 0, -0.22]}>
        <group
          ref={rotorSpinRef}
          onClick={handlePick('rotor')}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <mesh geometry={geos.rotor}>
            <meshStandardMaterial
              color="#C6A66B"
              metalness={0.95}
              roughness={0.2}
              {...getHighlightProps('rotor')}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.polishedSteel}>
            <cylinderGeometry args={[0.18, 0.18, 0.06, 20]} />
          </mesh>
        </group>
      </group>

      {/* OPTIONAL INTERACTIVE COMPONENT LABELS */}
      {showLabels &&
        MOVEMENT_COMPONENTS.map((comp) => {
          const isSelected = selectedComponent === comp.id;
          return (
            <Html
              key={comp.id}
              position={comp.anchorPosition}
              center
              distanceFactor={6.5}
              zIndexRange={[10, 0]}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectComponent?.(comp.id);
                }}
                className={`group flex items-center gap-1.5 whitespace-nowrap px-2 py-1 text-[11px] tracking-wider transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#C6A66B] text-[#08090A] font-medium'
                    : 'bg-[#111315]/90 text-[#E9E4D9] border border-[#24282B] hover:border-[#C6A66B]'
                }`}
              >
                <span className="font-technical text-[10px] opacity-75">{comp.index}</span>
                <span>{comp.name}</span>
              </button>
            </Html>
          );
        })}
    </group>
  );
};
