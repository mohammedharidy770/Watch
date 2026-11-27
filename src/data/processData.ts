import { HOROLOGY_IMAGES } from './images';

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  toleranceSpec: string;
  image: string;
  imageAlt: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Design & Engineering',
    subtitle: 'Kinematic architecture & CAD simulation',
    description:
      'Every calibre begins as a three-dimensional mechanical blueprint. Watchmakers and micromechanical engineers calculate gear ratios, torque curves, escapement geometry, and bridge clearances long before the first brass blank is cut.',
    toleranceSpec: '0.002 mm CAD clearance model',
    image: HOROLOGY_IMAGES.skeletonMacro.src,
    imageAlt: HOROLOGY_IMAGES.skeletonMacro.alt,
  },
  {
    step: '02',
    title: 'Component Manufacturing',
    subtitle: 'Micro-milling, wire EDM & turning',
    description:
      'Mainplates, bridges, levers, and arbors are machined from German silver, brass, and carbon steel using CNC turning centers and wire electrical discharge machining to achieve crisp profiles without mechanical stress.',
    toleranceSpec: '±2 µm dimensional accuracy',
    image: HOROLOGY_IMAGES.craftMacro.src,
    imageAlt: HOROLOGY_IMAGES.craftMacro.alt,
  },
  {
    step: '03',
    title: 'Gear Production',
    subtitle: 'Epicycloidal teeth & hardened pinions',
    description:
      'Brass wheel teeth are hobbed with watchmaking-specific epicycloidal profiles rather than standard industrial involutes, minimizing sliding friction against steel pinion leaves whose surfaces are burnished to a mirror polish.',
    toleranceSpec: 'Burnished pivots · Ra < 0.02 µm',
    image: HOROLOGY_IMAGES.gearsMacro.src,
    imageAlt: HOROLOGY_IMAGES.gearsMacro.alt,
  },
  {
    step: '04',
    title: 'Movement Assembly',
    subtitle: 'Pre-assembly, lubrication & casing up',
    description:
      'At the watchmaker’s bench, hundreds of individual components are cleaned ultrasonically, oiled at microscopic jewel sinks with distinct oil viscosities, and assembled sequentially by hand under binocular magnification.',
    toleranceSpec: '240+ individual components',
    image: HOROLOGY_IMAGES.workbench.src,
    imageAlt: HOROLOGY_IMAGES.workbench.alt,
  },
  {
    step: '05',
    title: 'Precision Regulation',
    subtitle: 'Poising, timing & beat calibration',
    description:
      'Once oscillating, the balance wheel and hairspring are adjusted across multiple orientations and temperatures to eliminate beat error and equalize daily rate variation.',
    toleranceSpec: 'Tested across 5 to 6 positions',
    image: HOROLOGY_IMAGES.tourbillonMacro.src,
    imageAlt: HOROLOGY_IMAGES.tourbillonMacro.alt,
  },
  {
    step: '06',
    title: 'Case Finishing',
    subtitle: 'Satin brushing & mirror beveling',
    description:
      'Watch cases and lugs undergo alternating satin brushing and mirror-polished chamfers along sharp transitions. Dials receive radial sunburst brushing, lacquering, and hand-applied indices.',
    toleranceSpec: 'Hand-finished bevel transitions',
    image: HOROLOGY_IMAGES.craftMacro.src,
    imageAlt: HOROLOGY_IMAGES.craftMacro.alt,
  },
  {
    step: '07',
    title: 'Final Inspection',
    subtitle: 'Chronometry, pressure & power reserve',
    description:
      'Completed timepieces undergo multi-day timing runs, water-resistance pressure verification, power reserve verification, and visual inspection under loupe before leaving the atelier.',
    toleranceSpec: 'Multi-day chronometric verification',
    image: HOROLOGY_IMAGES.workbench.src,
    imageAlt: HOROLOGY_IMAGES.workbench.alt,
  },
];
