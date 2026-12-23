/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useMemo } from 'react';

import CustomHead from '@src/components/dom/CustomHead';
import NextProject from '@src/pages/projects/components/nextProject/NextProject';
import ProjectDetails from '@src/pages/projects/components/projectDetails/ProjectDetails';
import clsx from 'clsx';
import projects from '@src/constants/projects';
import styles from '@src/pages/projects/project.module.scss';
import { useStore } from '@src/store';

function Page({ id }) {
  const setFluidColor = useStore((state) => state.setFluidColor);

  const projectIndex = useMemo(() => projects.findIndex((project) => project.id === id), [id]);
  const currentProject = useMemo(() => projects[projectIndex], [projectIndex]);

  useEffect(() => {
    if (currentProject) {
      const root = document.documentElement;
      root.style.setProperty('--black', currentProject.primary);
      root.style.setProperty('--white', currentProject.secondary);
      root.style.setProperty('--accentColor', currentProject.accentColor);
      root.style.setProperty('--fillColor', currentProject.fillColor);
      root.style.setProperty('--menuColor', currentProject.menuColor);
      root.style.setProperty('--menuFontColor', currentProject.menuFontColor);
      setFluidColor(currentProject.fluidColor);
    }
    return () => {
      const root = document.documentElement;
      root.style.setProperty('--black', '#28282b');
      root.style.setProperty('--white', '#f0f4f1');
      root.style.setProperty('--accentColor', '#f9f9f9');
      root.style.setProperty('--fillColor', '#f2ffbd');
      root.style.setProperty('--menuColor', '#28282b');
      root.style.setProperty('--menuFontColor', '#f0f4f1');
      setFluidColor('#d7d7d4');
    };
  }, [currentProject]);

  const seo = useMemo(
    () => ({
      title: `vantachile - ${currentProject.title} Project`,
      description: `${currentProject.title}: an in-depth technical case study covering product architecture, workflows, interface structure and engineering decisions.`,
      keywords: [
        `${currentProject.title} project`,
        `${currentProject.title} development`,
        `vantachile ${currentProject.title}`,
        `vantachile ${currentProject.title}`,
        `Frontend development ${currentProject.title}`,
        `Responsive design ${currentProject.title}`,
        `User interactions ${currentProject.title}`,
      ],
    }),
    [currentProject],
  );

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-grid-inner')}>
        <div className={styles.detailsContainer}>
          <ProjectDetails project={currentProject} />
        </div>
      </section>
      <NextProject nextProject={projectIndex === projects.length - 1 ? projects[0] : projects[projectIndex + 1]} />
    </>
  );
}

export async function getStaticPaths() {
  const paths = projects.map((project) => ({ params: { id: project.id } }));
  return { paths, fallback: false };
}

export async function getStaticProps(context) {
  const { params } = context;
  return { props: { id: params.id } };
}

export default Page;
