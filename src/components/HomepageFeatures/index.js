import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const ProjectList = [
  {
    title: 'Lightsteps',
    icon: '/img/lightstep-icon.png',
    description:
      'A SwiftUI iOS app for tracking your Bible reading journey — structured plans, chapter grids, themes, and multilingual support.',
    to: '/docs/work/lightstep/intro',
  },
];

function ProjectCard({ title, icon, description, to }) {
  return (
    <Link to={to} className={styles.projectCard}>
      <div className={styles.projectCardInner}>
        <img src={icon} alt={`${title} icon`} className={styles.projectIcon} />
        <h3 className={styles.projectTitle}>{title}</h3>
        <p className={styles.projectDescription}>{description}</p>
      </div>
    </Link>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.projects}>
      <div className="container">
        <h2 className={styles.sectionHeading}>Projects</h2>
        <div className={styles.projectGrid}>
          {ProjectList.map((props, idx) => (
            <ProjectCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
