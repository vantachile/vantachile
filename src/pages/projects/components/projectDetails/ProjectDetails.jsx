import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
import clsx from 'clsx';
import styles from '@src/pages/projects/components/projectDetails/styles/projectDetails.module.scss';

function ProjectDetails({ project }) {
  return (
    <header className={styles.root}>
      <div className={styles.kicker}>PROJECT CASE STUDY / {project.date}</div>
      <div className={styles.heroGrid}>
        <div>
          <h1 className={clsx(styles.title, 'h3')}>{project.title}</h1>
          <p className={styles.company}>Platform by {project.company}</p>
        </div>
        <p className={styles.lead}>{project.intro}</p>
      </div>
      <div className={styles.metaRow}>
        <span>{project.date}</span>
        <span>{project.stack.join(' / ')}</span>
      </div>
      <div className={styles.narrative}>
        <section className={styles.section}>
          <div className={styles.sectionLabel}>MY ROLE</div>
          <div>
            <h2>Full-stack developer</h2>
            <p>I worked on {project.title} as a full-stack developer, on both the server side and the interface.</p>
            <p>Backend: {project.role.backend}</p>
            <p>Frontend: {project.role.frontend}</p>
            <p>Database: {project.role.database}</p>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionLabel}>01 / CONTEXT</div>
          <div><h2>The problem I looked at</h2><p>{project.context}</p></div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionLabel}>02 / APPROACH</div>
          <div><h2>How I approached the platform</h2><p>{project.approach}</p></div>
        </section>
        {project.sections.map((section, index) => (
          <section className={styles.section} key={section.heading}>
            <div className={styles.sectionLabel}>{String(index + 3).padStart(2, '0')} / FIELD NOTES</div>
            <div>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => <p key={`${section.heading}-${paragraphIndex}`}>{paragraph}</p>)}
            </div>
          </section>
        ))}
      </div>
      <div className={styles.buttonContainer}>
        <ButtonLink target href={project.liveLink} label="VISIT OFFICIAL SITE" />
        <ButtonLink target href={project.github} label="SOURCE CODE" />
      </div>
    </header>
  );
}

export default ProjectDetails;
