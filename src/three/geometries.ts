import * as THREE from 'three';

/**
 * Generates an extruded horological gear wheel with epicycloidal-inspired teeth
 * and pierced spokes so light passes realistically through the movement.
 */
export function createGearGeometry(options: {
  teeth: number;
  outerRadius: number;
  rootRadius: number;
  rimInnerRadius: number;
  hubRadius: number;
  spokes?: number;
  thickness: number;
  bevel?: boolean;
}): THREE.ExtrudeGeometry {
  const {
    teeth,
    outerRadius,
    rootRadius,
    rimInnerRadius,
    hubRadius,
    spokes = 5,
    thickness,
    bevel = true,
  } = options;

  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.35;
    const a3 = a0 + step * 0.65;
    const a4 = a0 + step * 0.78;

    const p0x = Math.cos(a0) * rootRadius;
    const p0y = Math.sin(a0) * rootRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * rootRadius, Math.sin(a1) * rootRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * rootRadius, Math.sin(a4) * rootRadius);
  }
  shape.closePath();

  // Central arbor bore hole
  const bore = new THREE.Path();
  bore.absarc(0, 0, Math.max(0.018, hubRadius * 0.38), 0, Math.PI * 2, true);
  shape.holes.push(bore);

  // Pierced radial windows between spokes
  if (spokes > 0 && rimInnerRadius > hubRadius + 0.03) {
    const spokeStep = (Math.PI * 2) / spokes;
    const spokeHalfAngle = Math.min(0.16, spokeStep * 0.14);

    for (let s = 0; s < spokes; s += 1) {
      const startA = s * spokeStep + spokeHalfAngle;
      const endA = (s + 1) * spokeStep - spokeHalfAngle;
      if (endA <= startA + 0.05) continue;

      const win = new THREE.Path();
      win.absarc(0, 0, rimInnerRadius, startA, endA, false);
      win.absarc(0, 0, hubRadius, endA, startA, true);
      win.closePath();
      shape.holes.push(win);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: bevel,
    bevelThickness: bevel ? Math.min(0.008, thickness * 0.25) : 0,
    bevelSize: bevel ? Math.min(0.008, thickness * 0.2) : 0,
    bevelSegments: bevel ? 2 : 1,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/**
 * Faceted Dauphine watch hand geometry.
 */
export function createDauphineHandGeometry(
  length: number,
  baseWidth: number,
  tailLength: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, length);
  shape.lineTo(baseWidth * 0.5, 0);
  shape.lineTo(baseWidth * 0.28, -tailLength);
  shape.lineTo(-baseWidth * 0.28, -tailLength);
  shape.lineTo(-baseWidth * 0.5, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.6,
    bevelSize: baseWidth * 0.12,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}

/**
 * Archimedean spiral geometry for the mainspring and balance hairspring.
 */
export function createSpiralSpringGeometry(options: {
  turns: number;
  innerRadius: number;
  outerRadius: number;
  tubeRadius: number;
  pointsPerTurn?: number;
}): THREE.TubeGeometry {
  const { turns, innerRadius, outerRadius, tubeRadius, pointsPerTurn = 26 } = options;
  const totalPoints = Math.max(24, Math.floor(turns * pointsPerTurn));
  const points: THREE.Vector3[] = [];

  for (let i = 0; i <= totalPoints; i += 1) {
    const t = i / totalPoints;
    const angle = t * turns * Math.PI * 2;
    const r = innerRadius + (outerRadius - innerRadius) * t;
    points.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0));
  }

  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, totalPoints, tubeRadius, 6, false);
}

/**
 * Semicircular skeletonized oscillating weight (automatic rotor).
 */
export function createRotorGeometry(
  outerRadius: number,
  innerRadius: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const startA = -Math.PI * 0.08;
  const endA = Math.PI * 1.08;

  shape.absarc(0, 0, outerRadius, startA, endA, false);
  shape.absarc(0, 0, innerRadius, endA, startA, true);
  shape.closePath();

  // Weight rim extension arc
  const win1 = new THREE.Path();
  win1.absarc(0, 0, outerRadius * 0.78, Math.PI * 0.08, Math.PI * 0.44, false);
  win1.absarc(0, 0, innerRadius * 1.65, Math.PI * 0.44, Math.PI * 0.08, true);
  win1.closePath();
  shape.holes.push(win1);

  const win2 = new THREE.Path();
  win2.absarc(0, 0, outerRadius * 0.78, Math.PI * 0.56, Math.PI * 0.92, false);
  win2.absarc(0, 0, innerRadius * 1.65, Math.PI * 0.92, Math.PI * 0.56, true);
  win2.closePath();
  shape.holes.push(win2);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 32,
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}

/**
 * Sculpted horological movement bridge with curved outline.
 */
export function createBridgeGeometry(
  points: [number, number][],
  thickness: number,
  bevel = true
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  if (points.length > 0) {
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 1) {
      shape.lineTo(points[i][0], points[i][1]);
    }
    shape.closePath();
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: bevel,
    bevelThickness: bevel ? 0.01 : 0,
    bevelSize: bevel ? 0.01 : 0,
    bevelSegments: bevel ? 2 : 1,
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}

/**
 * Watch lug geometry with subtle downward ergonomic taper.
 */
export function createWatchLugGeometry(width = 0.24, length = 0.65, height = 0.34): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-width * 0.5, 0);
  shape.lineTo(width * 0.5, 0);
  shape.lineTo(width * 0.34, length);
  shape.lineTo(-width * 0.34, length);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -height * 0.5);
  return geo;
}

/**
 * Swiss lever pallet fork silhouette.
 */
export function createPalletForkGeometry(length = 0.32, thickness = 0.022): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.022, -0.05);
  shape.lineTo(0.022, -0.05);
  shape.lineTo(0.014, length * 0.7);
  shape.lineTo(0.08, length * 0.92);
  shape.lineTo(0.06, length);
  shape.lineTo(0.0, length * 0.8);
  shape.lineTo(-0.06, length);
  shape.lineTo(-0.08, length * 0.92);
  shape.lineTo(-0.014, length * 0.7);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}
