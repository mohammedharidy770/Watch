import React from 'react';
import { PROJECTS_DATA } from '../../data/projectsData';
import { ProjectPageTemplate } from '../ProjectPageTemplate';

export const SkeletonPage: React.FC = () => {
  return (
    <ProjectPageTemplate
      project={PROJECTS_DATA.skeleton}
      defaultExplode={0.08}
      defaultDialTransparency={1}
      defaultFocusComponent="mainspring"
    />
  );
};
