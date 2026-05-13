import type { Phase, Node, NodeStatus } from '@/data/types';
import TopicNode from './TopicNode';
import ProgressBar from './ProgressBar';
import styles from './PhaseSection.module.css';

interface Props {
  phase: Phase;
  index: number;
  isLast: boolean;
  getStatus: (title: string) => NodeStatus;
  onSelect: (node: Node) => void;
}

export default function PhaseSection({ phase, index, isLast, getStatus, onSelect }: Props) {
  const done = phase.nodes.filter((n) => getStatus(n.title) === 'done').length;
  const total = phase.nodes.length;

  return (
    <div className={styles.wrapper}>
      <div className={styles.connector}>
        <div className={styles.indexBadge}>{index + 1}</div>
        {!isLast && <div className={styles.line} />}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <div>
              <span className={styles.phaseLabel}>{phase.phase}</span>
              <h2 className={styles.phaseName}>{phase.name}</h2>
            </div>
          </div>
          <ProgressBar done={done} total={total} />
          {phase.projectNote && (
            <p className={styles.projectNote}>{phase.projectNote}</p>
          )}
        </div>

        <div className={styles.nodes}>
          {phase.nodes.map((node) => (
            <TopicNode
              key={node.title}
              node={node}
              status={getStatus(node.title)}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
