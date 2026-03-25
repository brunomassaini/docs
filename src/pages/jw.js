import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './work.module.css';

const projects = [
  {
    title: 'Talks',
    icon: '/img/jw-talks-icon.svg',
    description: 'Public talks, speeches, and speaking notes.',
    to: '/docs/jw/talks',
  },
];

function ProjectCard({ title, icon, description, to }) {
  return (
    <Link to={to} className={styles.card}>
      <img src={icon} alt={`${title} icon`} className={styles.cardIcon} />
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
    </Link>
  );
}

export default function JWPage() {
  return (
    <Layout title="JW" description="JW documentation">
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>JW</h1>
          <p className={styles.heroSubtitle}>Projects and their documentation.</p>
        </div>
      </header>
      <main>
        <section className={styles.projects}>
          <div className="container">
            <div className={styles.grid}>
              {projects.map((p, i) => (
                <ProjectCard key={i} {...p} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
