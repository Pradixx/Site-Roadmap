import { Link } from 'react-router-dom';
import type { RoadmapMeta } from '@/data/types';
import styles from './RoadmapCard.module.css';

interface Props {
  roadmap: RoadmapMeta;
}

export default function RoadmapCard({ roadmap }: Props) {
  return (
    <Link
      to={`/${roadmap.id}`}
      className={styles.card}
      style={{ '--accent': roadmap.color } as React.CSSProperties}
    >
      <div className={styles.top}>
        <span className={styles.initial}>{roadmap.title[0]}</span>
        <span className={styles.arrow}>→</span>
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>{roadmap.title}</h2>
        <p className={styles.description}>{roadmap.description}</p>
      </div>

      <div className={styles.footer}>
        <span className={styles.stat}>{roadmap.totalPhases} etapas</span>
        <span className={styles.dot} />
        <span className={styles.stat}>{roadmap.totalNodes} tópicos</span>
      </div>
    </Link>
  );
}
