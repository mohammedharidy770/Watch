import React from 'react';
import { PROJECTS_DATA } from '../../data/projectsData';
import { ProjectPageTemplate } from '../ProjectPageTemplate';

export const TourbillonPage: React.FC = () => {
  return (
    <ProjectPageTemplate
      project={PROJECTS_DATA.tourbillon}
      defaultExplode={0.05}
      defaultDialTransparency={0.95}
      defaultFocusComponent="balance-wheel"
    />
  );
};
