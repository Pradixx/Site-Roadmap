import type { Phase, Node } from '@/data/types';
import TopicNode from './TopicNode';
import styles from './PhaseSection.module.css';

interface Props {
  phase: Phase;
  index: number;
  isLast: boolean;
  onSelect: (node: Node) => void;
}

export default function PhaseSection({ phase, index, isLast, onSelect }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.connector}>
        <div className={styles.indexBadge}>{index + 1}</div>
        {!isLast && <div className={styles.line} />}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.phaseLabel}>{phase.phase}</span>
          <h2 className={styles.phaseName}>{phase.name}</h2>
          {phase.projectNote && (
            <p className={styles.projectNote}>{phase.projectNote}</p>
          )}
        </div>

        <div className={styles.nodes}>
          {phase.nodes.map((node) => (
            <TopicNode key={node.title} node={node} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}
