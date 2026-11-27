import { HOROLOGY_IMAGES } from './images';

export type Watch3DVariant =
  | 'movement'
  | 'tourbillon'
  | 'chronograph'
  | 'skeleton'
  | 'craftsmanship';

export interface ProjectPageData {
  slug: string;
  route: string;
  number: string;
  title: string;
  subtitle: string;
  kicker: string;
  variant: Watch3DVariant;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  introduction: string;
  chapters: {
    heading: string;
    body: string;
    keyInsight: string;
  }[];
  specifications: {
    label: string;
    value: string;
  }[];
  mechanicalNote: string;
  prevSlug: string;
  nextSlug: string;
}

export const PROJECTS_DATA: Record<string, ProjectPageData> = {
  movement: {
    slug: 'movement',
    route: '/movement',
    number: '01',
    title: 'THE MOVEMENT',
    subtitle: 'Mechanical energy, division of time, and self-regulating equilibrium.',
    kicker: 'Calibre Architecture',
    variant: 'movement',
    heroImage: HOROLOGY_IMAGES.craftMacro.src,
    heroImageAlt: HOROLOGY_IMAGES.craftMacro.alt,
    secondaryImage: HOROLOGY_IMAGES.gearsMacro.src,
    secondaryImageAlt: HOROLOGY_IMAGES.gearsMacro.alt,
    introduction:
      'A mechanical watch movement is a self-contained mechanical computer powered exclusively by elasticity. Without batteries or silicon circuits, it converts stored spring tension into regulated angular motion accurate to a few seconds per day.',
    chapters: [
      {
        heading: 'From Stored Tension to Regulated Time',
        body: 'The entire mechanism relies on four interconnected sub-systems: the energy source (mainspring and barrel), the transmission train (center, third, and fourth wheels), the escapement, and the regulating organ (balance wheel and hairspring). Each wheel acts as a precise mechanical divider, multiplying speed while reducing torque until the fourth wheel completes exactly one revolution per minute.',
        keyInsight: 'Energy flows downstream; timing cadence is dictated upstream by the balance wheel.',
      },
      {
        heading: 'Why Epicycloidal Teeth Matter',
        body: 'Unlike industrial machinery designed for high-load power transmission using involute gear profiles, mechanical watches transmit tiny forces. Watchmaking wheels employ rounded epicycloidal tooth profiles paired with low-leaf steel pinions to keep torque delivery smooth across varying winding states.',
        keyInsight: 'Smooth gear meshing minimizes amplitude drop as the mainspring unwinds.',
      },
      {
        heading: 'Self-Winding Kinematics',
        body: 'In an automatic calibre, an eccentric rotor responds to gravity and wrist acceleration. A compact reversing gear train converts both clockwise and counter-clockwise rotor swings into unidirectional winding of the mainspring barrel.',
        keyInsight: 'A slipping bridle clutch prevents excessive tension once fully wound.',
      },
    ],
    specifications: [
      { label: 'Architecture', value: 'Automatic mechanical calibre' },
      { label: 'Oscillation Rate', value: '28,800 vph (4 Hz)' },
      { label: 'Power Reserve', value: '68 hours (single barrel)' },
      { label: 'Jewel Count', value: '31 synthetic rubies' },
      { label: 'Winding System', value: 'Bi-directional peripheral rotor' },
      { label: 'Shock Protection', value: 'Sprung ruby endstone setting' },
    ],
    mechanicalNote:
      'The interactive 3D viewport above illustrates the spatial layering of the barrel, gear train, escapement, and oscillating rotor. Real escapement beats occur at 8 discrete impulses per second (28,800 vph), slowed visually here for clarity.',
    prevSlug: 'craftsmanship',
    nextSlug: 'tourbillon',
  },
  tourbillon: {
    slug: 'tourbillon',
    route: '/tourbillon',
    number: '02',
    title: 'THE TOURBILLON',
    subtitle: 'Averaging positional gravity through a rotating escapement carriage.',
    kicker: 'Gravity Compensation',
    variant: 'tourbillon',
    heroImage: HOROLOGY_IMAGES.tourbillonMacro.src,
    heroImageAlt: HOROLOGY_IMAGES.tourbillonMacro.alt,
    secondaryImage: HOROLOGY_IMAGES.craftMacro.src,
    secondaryImageAlt: HOROLOGY_IMAGES.craftMacro.alt,
    introduction:
      'Patented by Abraham-Louis Breguet in 1801 for pocket watches kept upright in waistcoat pockets, the tourbillon places the balance wheel, hairspring, and escapement inside a revolving cage. As the cage turns—typically once every sixty seconds—positional gravity errors cancel out over each full rotation.',
    chapters: [
      {
        heading: 'The Mechanics of the Revolving Cage',
        body: 'In a conventional watch, the escapement remains fixed relative to the mainplate. In a tourbillon, the fourth wheel is fixed stationary to the mainplate while the entire carriage pivots around it. As the escape pinion walks around the fixed fourth wheel teeth, it drives the escape wheel and receives impulse for the balance wheel.',
        keyInsight: 'The tourbillon cage acts as both structural carrier and seconds indicator.',
      },
      {
        heading: 'Mass Reduction & Inertia Balance',
        body: 'Adding a rotating cage increases inertia on the gear train, demanding exceptional lightness. Modern cages machined from grade-5 titanium or skeletonized steel often weigh less than half a gram, preserving balance amplitude without straining the mainspring.',
        keyInsight: 'Every milligram saved in the cage directly preserves power reserve and amplitude.',
      },
      {
        heading: 'Flying vs. Bridged Tourbillons',
        body: 'While a traditional tourbillon is supported at both top and bottom by an upper bridge, a flying tourbillon is cantilevered solely from below. Removing the upper bridge places the oscillating balance wheel and pallet lever completely in view.',
        keyInsight: 'Cantilevered ruby bearing geometry must resist radial shock without an upper pivot.',
      },
    ],
    specifications: [
      { label: 'Cage Rotation', value: '1 revolution per 60 seconds' },
      { label: 'Construction', value: 'Cantilevered flying tourbillon' },
      { label: 'Oscillation Rate', value: '21,600 vph (3 Hz)' },
      { label: 'Cage Material', value: 'Brushed Grade-5 titanium' },
      { label: 'Hairspring', value: 'Free-sprung Breguet overcoil' },
      { label: 'Power Reserve', value: '65 hours' },
    ],
    mechanicalNote:
      'The 3D tourbillon viewport demonstrates the synchronized 60-second carriage rotation coupled with the oscillating balance wheel inside the 6 o’clock aperture.',
    prevSlug: 'movement',
    nextSlug: 'chronograph',
  },
  chronograph: {
    slug: 'chronograph',
    route: '/chronograph',
    number: '03',
    title: 'THE CHRONOGRAPH',
    subtitle: 'Column-wheel actuation, clutch engagement, and instantaneous zero-reset.',
    kicker: 'Elapsed Time Engineering',
    variant: 'chronograph',
    heroImage: HOROLOGY_IMAGES.skeletonMacro.src,
    heroImageAlt: HOROLOGY_IMAGES.skeletonMacro.alt,
    secondaryImage: HOROLOGY_IMAGES.gearsMacro.src,
    secondaryImageAlt: HOROLOGY_IMAGES.gearsMacro.alt,
    introduction:
      'Derived from the Greek words for “time writer,” the mechanical chronograph adds an independent elapsed-time recorder on top of continuous timekeeping. Engaging, halting, and resetting that recorder smoothly without disturbing the balance wheel’s amplitude is one of watchmaking’s greatest mechanical challenges.',
    chapters: [
      {
        heading: 'The Column Wheel Orchestrator',
        body: 'At the heart of a traditional chronograph lies a multi-pillared ratchet known as the column wheel. Pressing the 2 o’clock pusher advances the wheel by one notch, smoothly lifting or dropping polished steel levers in exact sequence to couple or brake the chronograph seconds wheel.',
        keyInsight: 'Column wheels deliver a crisp, progressive pusher feel prized by collectors.',
      },
      {
        heading: 'Clutch Engagement Without Amplitude Drop',
        body: 'When the chronograph starts, a coupling clutch connects the running fourth wheel of the timekeeping train to the central chronograph wheel. Horizontal clutches reveal dramatic meshing gear motion; vertical friction clutches eliminate tooth-engagement stutter (“jump”) on start.',
        keyInsight: 'Minimizing meshing shock prevents the watch from losing beat stability when engaged.',
      },
      {
        heading: 'Heart-Piece Cams & Reset Hammers',
        body: 'Resetting a chronograph to twelve o’clock relies on eccentric heart-shaped cams attached to each counter arbor. Pressing the 4 o’clock pusher drops a spring-loaded reset hammer simultaneously against the heart cams, sliding every counter hand cleanly back to zero.',
        keyInsight: 'Reset hammers must disengage the clutch before striking the heart cams.',
      },
    ],
    specifications: [
      { label: 'Control Mechanism', value: '8-pillar steel column wheel' },
      { label: 'Coupling System', value: 'Lateral gear clutch with brake lever' },
      { label: 'Reset Architecture', value: 'Dual-hammer heart-cam zeroing' },
      { label: 'Oscillation Rate', value: '28,800 vph (1/8 s resolution)' },
      { label: 'Pushers', value: 'Start/Stop (2h) · Reset (4h)' },
      { label: 'Power Reserve', value: '62 hours' },
    ],
    mechanicalNote:
      'Inspect the 3D chronograph configuration with dual pushers at 2 and 4 o’clock, visible column wheel, and central chronograph sweep mechanism.',
    prevSlug: 'tourbillon',
    nextSlug: 'skeleton',
  },
  skeleton: {
    slug: 'skeleton',
    route: '/skeleton',
    number: '04',
    title: 'THE SKELETON',
    subtitle: 'Structural reduction where negative space reveals mechanical kinematics.',
    kicker: 'Openworked Architecture',
    variant: 'skeleton',
    heroImage: HOROLOGY_IMAGES.skeletonMacro.src,
    heroImageAlt: HOROLOGY_IMAGES.skeletonMacro.alt,
    secondaryImage: HOROLOGY_IMAGES.tourbillonMacro.src,
    secondaryImageAlt: HOROLOGY_IMAGES.tourbillonMacro.alt,
    introduction:
      'Skeletonization strips a watch calibre down to its irreducible load-bearing bones. Every gram of brass removed from the mainplate and bridges must leave behind a rigid truss capable of withstanding shock while inviting light through the heart of the movement.',
    chapters: [
      {
        heading: 'Designing Around Structural Loads',
        body: 'True openworked calibres are engineered from inception around architectural bridges rather than drilled out from solid plates afterward. Narrow anthracite arms trace the exact force paths between barrel arbor, train jewels, and balance cock.',
        keyInsight: 'Rigidity is preserved through triangulated bridge ribs despite minimal mass.',
      },
      {
        heading: 'Inside Corners & Hand Anglage',
        body: 'Piercing a bridge creates acute interior angles where two beveled edges meet—angles impossible for rotary milling cutters to finish cleanly. Master finishers file and burnish these sharp inward corners completely by hand using steel files and gentian wood.',
        keyInsight: 'Crisp inward angles remain the unmistakable signature of hand-finished skeleton work.',
      },
      {
        heading: 'Legibility Against Mechanical Complexity',
        body: 'When the gear train sits directly behind the hands, legibility requires deliberate tonal contrast: dark ruthenium-treated bridges recede visually, while faceted gold hands and perimeter chapter markers stand out cleanly in relief.',
        keyInsight: 'Material contrast separates time indication from underlying kinetic architecture.',
      },
    ],
    specifications: [
      { label: 'Bridge Material', value: 'Ruthenium-plated German silver' },
      { label: 'Beveling', value: '45° hand-drawn anglage with inward corners' },
      { label: 'Barrel Design', value: 'Openworked cover revealing coiled mainspring' },
      { label: 'Oscillation Rate', value: '28,800 vph (4 Hz)' },
      { label: 'Jewel Count', value: '29 synthetic rubies' },
      { label: 'Power Reserve', value: '60 hours' },
    ],
    mechanicalNote:
      'The 3D skeleton calibre removes the solid dial entirely, allowing unobstructed orbit inspection through the front and rear sapphire crystals.',
    prevSlug: 'chronograph',
    nextSlug: 'craftsmanship',
  },
  craftsmanship: {
    slug: 'craftsmanship',
    route: '/craftsmanship',
    number: '05',
    title: 'THE CRAFTSMANSHIP',
    subtitle: 'Hand-applied finishing techniques refined across centuries of Swiss horology.',
    kicker: 'Métiers & Finishing',
    variant: 'craftsmanship',
    heroImage: HOROLOGY_IMAGES.craftMacro.src,
    heroImageAlt: HOROLOGY_IMAGES.craftMacro.alt,
    secondaryImage: HOROLOGY_IMAGES.workbench.src,
    secondaryImageAlt: HOROLOGY_IMAGES.workbench.alt,
    introduction:
      'In haute horlogerie, finishing is never merely cosmetic. Removing microscopic machining marks eliminates stress risers, prevents corrosion, traps dust particles away from wheel teeth, and transforms raw brass and steel into surfaces worthy of generational preservation.',
    chapters: [
      {
        heading: 'Anglage & Black Polishing',
        body: 'Anglage softens sharp bridge edges into uniform 45-degree specular chamfers. Steel components like balance cocks and screw heads undergo black polishing (spéculaire) on zinc plates with diamond paste until light reflects at a single angle and turns mirror-black at all others.',
        keyInsight: 'Black polish produces optical perfection so smooth that light scatters zero diffuse haze.',
      },
      {
        heading: 'Côtes de Genève & Perlage',
        body: 'Rotating abrasive pegs trace overlapping circular perlage patterns across the mainplate recesses, while straight linear ribbing—Côtes de Genève—decorates upper bridges to catch directional light across the movement.',
        keyInsight: 'Perlage recesses are traditionally engineered to capture stray dust away from pivots.',
      },
      {
        heading: 'Thermal Screw Bluing',
        body: 'Hardened carbon steel screws are heated slowly over brass shavings until their oxide layer shifts through straw yellow and violet to cornflower blue at roughly 290 °C—simultaneously protecting the steel from oxidation and creating unmistakable visual contrast.',
        keyInsight: 'Color depends solely on oxide thickness measured in nanometers, never paint or dye.',
      },
    ],
    specifications: [
      { label: 'Bridge Decoration', value: 'Linear Côtes de Genève & hand anglage' },
      { label: 'Mainplate', value: 'Overlapping circular perlage graining' },
      { label: 'Fasteners', value: 'Flame-blued screws at ~290 °C' },
      { label: 'Steel Components', value: 'Mirror black polish (spéculaire)' },
      { label: 'Jewel Sinks', value: 'Diamond-chamfered gold chatons' },
      { label: 'Assembly Standard', value: 'Individually regulated by single watchmaker' },
    ],
    mechanicalNote:
      'Rotate the 3D calibre under raking studio illumination to observe the interplay between brushed steel, chamfered gold bevels, and blued fasteners.',
    prevSlug: 'skeleton',
    nextSlug: 'movement',
  },
};

export const PROJECT_ORDER = [
  'movement',
  'tourbillon',
  'chronograph',
  'skeleton',
  'craftsmanship',
] as const;
