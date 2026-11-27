import React from 'react';
import { PROJECTS_DATA } from '../../data/projectsData';
import { ProjectPageTemplate } from '../ProjectPageTemplate';

export const ChronographPage: React.FC = () => {
  return (
    <ProjectPageTemplate
      project={PROJECTS_DATA.chronograph}
      defaultExplode={0.12}
      defaultDialTransparency={0.88}
      defaultFocusComponent="escapement"
    />
  );
};
