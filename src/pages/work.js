import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './work.module.css';

const projects = [
  {
    title: 'Deliveryhero',
    icon: '/img/deliveryhero-logo.png',
    description:
      'Senior Software Engineering Manager at Deliveryhero. Team structure, processes, technical decisions, initiatives, and people management.',
    to: '/docs/work/deliveryhero/intro',
  },
  {
    title: 'Lightsteps',
    icon: '/img/lightstep-icon.png',
    description:
      'A SwiftUI iOS app for tracking your Bible reading journey — structured plans, chapter grids, themes, and multilingual support.',
    to: '/docs/work/lightstep/intro',
  },
  {
    title: 'Garagio',
    icon: '/img/garagio-logo.png',
    description:
      'Gestão de serviços automotivos. Acompanhe cada serviço da sua oficina em tempo real. Do recebimento à entrega, tudo em um só lugar.',
    to: '/docs/work/garagio/intro',
  },
  {
    title: 'Velora',
    icon: '/img/velora-logo.png',
    description:
      'Operational workflow mapping for housekeeping planning, room assignments, and laundry coordination.',
    to: '/docs/work/velora/intro',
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

export default function WorkPage() {
  return (
    <Layout title="Work" description="Work projects documentation">
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Work</h1>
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
