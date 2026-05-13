import { Link, useParams, Navigate } from 'react-router-dom';
import { roadmaps, getPhases } from '@/data/index';
import { useDrawer } from '@/hooks/useDrawer';
import { useProgress } from '@/hooks/useProgress';
import PhaseSection from '@/components/PhaseSection';
import TopicDrawer from '@/components/TopicDrawer';
import styles from './Roadmap.module.css';

export default function Roadmap() {
  const { roadmapId } = useParams<{ roadmapId: string }>();

  const meta   = roadmaps.find((r) => r.id === roadmapId);
  const phases = roadmapId ? getPhases(roadmapId) : null;

  const { node, isOpen, isClosing, open, close } = useDrawer();
  const { getStatus, setStatus, totalDone }       = useProgress(roadmapId ?? '');

  if (!meta || !phases) return <Navigate to="/" replace />;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <Link to="/" className={styles.back}>← Roadmaps</Link>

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
            {totalDone > 0 && (
              <>
                <span className={styles.statDot} />
                <span className={styles.statDone}>{totalDone} concluídos</span>
              </>
            )}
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
            getStatus={getStatus}
            onSelect={open}
          />
        ))}
      </div>

      {isOpen && node && (
        <TopicDrawer
          node={node}
          status={getStatus(node.title)}
          isClosing={isClosing}
          onClose={close}
          onStatusChange={(s) => setStatus(node.title, s)}
        />
      )}
    </div>
  );
}
