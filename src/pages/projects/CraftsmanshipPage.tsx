import React from 'react';
import { PROJECTS_DATA } from '../../data/projectsData';
import { ProjectPageTemplate } from '../ProjectPageTemplate';

export const CraftsmanshipPage: React.FC = () => {
  return (
    <ProjectPageTemplate
      project={PROJECTS_DATA.craftsmanship}
      defaultExplode={0.22}
      defaultDialTransparency={0.94}
      defaultFocusComponent="bridges"
    />
  );
};
