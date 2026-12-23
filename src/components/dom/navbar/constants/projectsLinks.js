import projects from '@src/constants/projects';

const projectsLinks = projects.slice(0, 3).map((project) => ({
  title: project.title,
  href: project.link,
}));

export default projectsLinks;
