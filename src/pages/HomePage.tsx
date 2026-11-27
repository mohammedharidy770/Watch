import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { MovementExplorerSection } from '../sections/MovementExplorerSection';
import { ProcessSection } from '../sections/ProcessSection';
import { MovementGallerySection } from '../sections/MovementGallerySection';
import { PrecisionMotionSection } from '../sections/PrecisionMotionSection';
import { AtelierSection } from '../sections/AtelierSection';
import { FinalExperienceSection } from '../sections/FinalExperienceSection';

export const HomePage: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <PhilosophySection />
      <MovementExplorerSection />
      <ProcessSection />
      <MovementGallerySection />
      <PrecisionMotionSection />
      <AtelierSection />
      <FinalExperienceSection />
    </main>
  );
};
