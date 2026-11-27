import React from 'react';
import { PROJECTS_DATA } from '../../data/projectsData';
import { ProjectPageTemplate } from '../ProjectPageTemplate';

export const MovementPage: React.FC = () => {
  return (
    <ProjectPageTemplate
      project={PROJECTS_DATA.movement}
      defaultExplode={0.18}
      defaultDialTransparency={0.82}
      defaultFocusComponent="gear-train"
    />
  );
};
