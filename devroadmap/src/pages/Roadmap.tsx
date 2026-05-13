import { Link, useParams, Navigate } from 'react-router-dom';
import { roadmaps, getPhases } from '@/data/index';
import { useDrawer } from '@/hooks/useDrawer';
import PhaseSection from '@/components/PhaseSection';
import TopicDrawer from '@/components/TopicDrawer';
import styles from './Roadmap.module.css';

export default function Roadmap() {
  const { roadmapId } = useParams<{ roadmapId: string }>();
  const { node, isOpen, isClosing, open, close } = useDrawer();

  const meta = roadmaps.find((r) => r.id === roadmapId);
  const phases = roadmapId ? getPhases(roadmapId) : null;

  if (!meta || !phases) return <Navigate to="/" replace />;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <Link to="/" className={styles.back}>
          ← Roadmaps
        </Link>

        <div className={styles.titleRow}>
          <h1
            className={styles.title}
            style={{ '--accent': meta.color } as React.CSSProperties}
          >
            {meta.title}
          </h1>
          <div className={styles.stats}>
            <span>{meta.totalPhases} etapas</span>
            <span className={styles.statDot} />
            <span>{meta.totalNodes} tópicos</span>
          </div>
        </div>

        <p className={styles.description}>{meta.description}</p>
      </div>

      <div className={styles.track}>
        {phases.map((phase, i) => (
          <PhaseSection
            key={phase.phase}
            phase={phase}
            index={i}
            isLast={i === phases.length - 1}
            onSelect={open}
          />
        ))}
      </div>

      {isOpen && node && (
        <TopicDrawer node={node} isClosing={isClosing} onClose={close} />
      )}
    </div>
  );
}
