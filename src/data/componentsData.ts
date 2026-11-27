export type MovementComponentId =
  | 'gear-train'
  | 'balance-wheel'
  | 'escapement'
  | 'mainspring'
  | 'barrel'
  | 'bridges'
  | 'rotor'
  | 'jewels';

export interface MovementComponentSpec {
  id: MovementComponentId;
  index: string;
  name: string;
  frenchTerm: string;
  role: string;
  explanation: string;
  mechanicalDetail: string;
  /** Position in watch local coordinate space (watch radius ~1.65, face along +Z) */
  anchorPosition: [number, number, number];
  /** Camera position in watch local space when inspecting this component */
  cameraPosition: [number, number, number];
}

export const MOVEMENT_COMPONENTS: MovementComponentSpec[] = [
  {
    id: 'gear-train',
    index: '01',
    name: 'Main Gear Train',
    frenchTerm: 'Rouage',
    role: 'Torque transmission & division',
    explanation:
      'A sequential series of brass wheels and hardened steel pinions that steps up rotational speed from the barrel while dividing time into hours, minutes, and seconds.',
    mechanicalDetail: 'Center, third, and fourth wheels operating across calibrated tooth-to-leaf ratios.',
    anchorPosition: [0.05, 0.12, 0.06],
    cameraPosition: [0.6, 0.5, 3.1],
  },
  {
    id: 'balance-wheel',
    index: '02',
    name: 'Balance Wheel',
    frenchTerm: 'Balancier',
    role: 'Isochronous timekeeping oscillator',
    explanation:
      'Oscillating back and forth in resonance with its concentric hairspring, the balance wheel divides continuous mechanical torque into equal, discrete beats.',
    mechanicalDetail: 'Typical modern Swiss calibre frequency: 28,800 vibrations per hour (4 Hz).',
    anchorPosition: [0.0, -0.68, 0.08],
    cameraPosition: [0.25, -0.95, 2.55],
  },
  {
    id: 'escapement',
    index: '03',
    name: 'Swiss Lever Escapement',
    frenchTerm: 'Échappement à ancre',
    role: 'Impulse & locking regulator',
    explanation:
      'Mediates between the continuous pull of the gear train and the rhythmic oscillation of the balance wheel, releasing one escape tooth per half-oscillation.',
    mechanicalDetail: 'Two synthetic ruby pallet stones lock and impulse the escape wheel teeth.',
    anchorPosition: [0.38, -0.44, 0.06],
    cameraPosition: [0.85, -0.65, 2.5],
  },
  {
    id: 'mainspring',
    index: '04',
    name: 'Mainspring',
    frenchTerm: 'Ressort moteur',
    role: 'Elastic mechanical energy storage',
    explanation:
      'A tightly coiled alloy ribbon wound around a central arbor. As it unwinds inside the barrel, it supplies mechanical torque to drive the entire watch.',
    mechanicalDetail: 'Modern non-magnetic alloys store approximately 48 to 72 hours of reserve.',
    anchorPosition: [-0.52, 0.44, 0.03],
    cameraPosition: [-0.95, 0.8, 2.7],
  },
  {
    id: 'barrel',
    index: '05',
    name: 'Mainspring Barrel',
    frenchTerm: 'Barillet',
    role: 'Spring housing & primary drive wheel',
    explanation:
      'A cylindrical toothed drum containing the mainspring. Its outer gear teeth engage directly with the center wheel pinion to initiate the gear train.',
    mechanicalDetail: 'In automatic watches, a slipping bridle prevents overwinding at full tension.',
    anchorPosition: [-0.52, 0.44, 0.08],
    cameraPosition: [-1.1, 0.75, 2.95],
  },
  {
    id: 'bridges',
    index: '06',
    name: 'Movement Bridges',
    frenchTerm: 'Ponts',
    role: 'Structural alignment & protection',
    explanation:
      'Machined plates anchored to the mainplate with precision pins and screws, securing upper wheel pivots in exact coaxial alignment while bearing hand-finished decoration.',
    mechanicalDetail: 'Finished with Côtes de Genève ribbing and 45-degree chamfered edges.',
    anchorPosition: [0.46, 0.36, 0.12],
    cameraPosition: [1.05, 0.65, 3.0],
  },
  {
    id: 'rotor',
    index: '07',
    name: 'Oscillating Rotor',
    frenchTerm: 'Masse oscillante',
    role: 'Kinetic self-winding generator',
    explanation:
      'A weighted semicircular mass pivoted on ceramic or steel ball bearings that swings with wrist movement, winding the mainspring through reversing gears.',
    mechanicalDetail: 'High-density gold or tungsten rim maximizes rotational inertia.',
    anchorPosition: [0.0, 0.0, -0.26],
    cameraPosition: [0.7, 0.4, -3.5],
  },
  {
    id: 'jewels',
    index: '08',
    name: 'Ruby Jewel Bearings',
    frenchTerm: 'Rubis',
    role: 'Low-friction pivot bearings',
    explanation:
      'Synthetic corundum bearings drilled to micron tolerances reduce friction and mechanical wear where hardened steel wheel pivots turn millions of times per year.',
    mechanicalDetail: 'Lubricated with epilame-treated synthetic horological oils.',
    anchorPosition: [0.22, -0.14, 0.14],
    cameraPosition: [0.6, -0.25, 2.45],
  },
];
