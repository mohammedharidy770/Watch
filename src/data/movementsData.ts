import { HOROLOGY_IMAGES } from './images';

export interface MovementGalleryItem {
  id: string;
  name: string;
  classification: string;
  summary: string;
  technicalOverview: string;
  route: string;
  image: string;
  imageAlt: string;
  specs: {
    winding: string;
    frequency: string;
    reserve: string;
  };
}

export const MOVEMENT_GALLERY: MovementGalleryItem[] = [
  {
    id: 'automatic',
    name: 'Automatic Movement',
    classification: 'Self-Winding Calibre',
    summary:
      'Harnesses everyday wrist motion through an eccentric oscillating weight, maintaining steady mainspring tension without manual daily winding.',
    technicalOverview:
      'Bi-directional reversing gear system · Heavy peripheral rotor · Slipping mainspring bridle',
    route: '/movement',
    image: HOROLOGY_IMAGES.craftMacro.src,
    imageAlt: HOROLOGY_IMAGES.craftMacro.alt,
    specs: {
      winding: 'Automatic rotor',
      frequency: '28,800 vph (4 Hz)',
      reserve: '68 hours',
    },
  },
  {
    id: 'manual',
    name: 'Manual Winding Movement',
    classification: 'Hand-Wound Architecture',
    summary:
      'Strips away the automatic rotor to reveal an unobstructed panoramic view of hand-beveled bridges, ratchet wheels, and traditional watchmaking proportions.',
    technicalOverview:
      'Direct crown-to-ratchet winding · Slimmer case profile · Unobstructed movement finishing',
    route: '/craftsmanship',
    image: HOROLOGY_IMAGES.gearsMacro.src,
    imageAlt: HOROLOGY_IMAGES.gearsMacro.alt,
    specs: {
      winding: 'Manual crown',
      frequency: '21,600 vph (3 Hz)',
      reserve: '72 hours',
    },
  },
  {
    id: 'skeleton',
    name: 'Skeleton Movement',
    classification: 'Openworked Calibre',
    summary:
      'Carves away non-structural metal from the mainplate and bridges so light passes directly through the gear train, mainspring, and escapement.',
    technicalOverview:
      'Pierced structural bridges · Exposed coiled mainspring · Extensive hand-chamfered inner angles',
    route: '/skeleton',
    image: HOROLOGY_IMAGES.skeletonMacro.src,
    imageAlt: HOROLOGY_IMAGES.skeletonMacro.alt,
    specs: {
      winding: 'Manual openworked',
      frequency: '28,800 vph (4 Hz)',
      reserve: '60 hours',
    },
  },
  {
    id: 'chronograph',
    name: 'Chronograph Movement',
    classification: 'Elapsed-Time Complication',
    summary:
      'Integrates an on-demand stopwatch mechanism capable of starting, stopping, and zero-resetting a central sweep hand without interrupting regular timekeeping.',
    technicalOverview:
      'Column wheel actuator · Horizontal or vertical clutch · Heart-piece zero-reset hammers',
    route: '/chronograph',
    image: HOROLOGY_IMAGES.skeletonMacro.src,
    imageAlt: HOROLOGY_IMAGES.skeletonMacro.alt,
    specs: {
      winding: 'Automatic column-wheel',
      frequency: '28,800 vph (4 Hz)',
      reserve: '62 hours',
    },
  },
  {
    id: 'tourbillon',
    name: 'Tourbillon Movement',
    classification: 'Rotating Escapement',
    summary:
      'Mounts the balance wheel, hairspring, and escapement inside a continuously rotating cage to average out positional gravity errors in vertical orientations.',
    technicalOverview:
      'One-minute rotating carriage · Ultra-light titanium cage · Fixed fourth wheel ring gear',
    route: '/tourbillon',
    image: HOROLOGY_IMAGES.tourbillonMacro.src,
    imageAlt: HOROLOGY_IMAGES.tourbillonMacro.alt,
    specs: {
      winding: 'Manual flying cage',
      frequency: '21,600 vph (3 Hz)',
      reserve: '65 hours',
    },
  },
];

export interface AtelierDetail {
  id: string;
  title: string;
  category: string;
  description: string;
  detailNote: string;
  image: string;
  imageAlt: string;
}

export const ATELIER_GALLERY: AtelierDetail[] = [
  {
    id: 'bench',
    title: 'The Watchmaker’s Desk',
    category: 'Ergonomic Assembly',
    description:
      'Elevated walnut workbenches align the timepiece at eye height, allowing forearm stability during delicate tweezer work with sub-millimeter screws and hairsprings.',
    detailNote: 'Anti-static benchtop mat · Adjustable armrests · Focused neutral-spectrum lamp',
    image: HOROLOGY_IMAGES.workbench.src,
    imageAlt: HOROLOGY_IMAGES.workbench.alt,
  },
  {
    id: 'tools',
    title: 'Precision Tools & Oilers',
    category: 'Micro-Instrumentation',
    description:
      'Non-magnetic brass and beryllium-copper tweezers prevent residual magnetism from transferring to steel hairsprings, while color-coded micro-oilers meter synthetic lubricant droplets.',
    detailNote: 'Dumont brass tweezers · Bergeon movement holders · Epilame oil cups',
    image: HOROLOGY_IMAGES.gearsMacro.src,
    imageAlt: HOROLOGY_IMAGES.gearsMacro.alt,
  },
  {
    id: 'magnification',
    title: 'Magnification & Inspection',
    category: 'Optical Verification',
    description:
      'Binocular stereo microscopes and traditional 10× achromatic loupes reveal pivot endshake, tooth engagement clearance, and surface uniformity across every bridge.',
    detailNote: '10× Loupe · 40× stereo microscope · Dust-controlled laminar airflow',
    image: HOROLOGY_IMAGES.tourbillonMacro.src,
    imageAlt: HOROLOGY_IMAGES.tourbillonMacro.alt,
  },
  {
    id: 'finishing',
    title: 'Traditional Hand Finishing',
    category: 'Anglage & Côtes de Genève',
    description:
      'Even hidden surfaces beneath the dial receive circular graining (perlage), while visible bridges are striped, mirror-beveled with gentian wood, and secured with flame-blued screws.',
    detailNote: '45° hand beveling · Gentian wood burnishing · 290 °C blued steel screws',
    image: HOROLOGY_IMAGES.craftMacro.src,
    imageAlt: HOROLOGY_IMAGES.craftMacro.alt,
  },
];
