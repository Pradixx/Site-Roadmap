import type { Node, NodeStatus } from '@/data/types';
import styles from './TopicNode.module.css';

interface Props {
  node: Node;
  status: NodeStatus;
  onSelect: (node: Node) => void;
}

const badgeClass: Record<Node['badge'], string> = {
  intro:    styles.badgeIntro,
  quality:  styles.badgeQuality,
  pro:      styles.badgePro,
  advanced: styles.badgeAdv,
  new:      styles.badgeNew,
};

const statusClass: Record<NodeStatus, string> = {
  none:     '',
  progress: styles.statusProgress,
  done:     styles.statusDone,
};

export default function TopicNode({ node, status, onSelect }: Props) {
  return (
    <button
      className={`${styles.node} ${statusClass[status]}`}
      onClick={() => onSelect(node)}
      type="button"
      data-status={status}
    >
      <div className={styles.topRow}>
        <span className={`${styles.badge} ${badgeClass[node.badge]}`}>
          {node.badgeLabel}
        </span>
        {status === 'done' && <span className={styles.checkmark}>✓</span>}
        {status === 'progress' && <span className={styles.progressDot} />}
      </div>
      <span className={styles.title}>{node.title}</span>
      <span className={styles.desc}>{node.desc}</span>
    </button>
  );
}
