import type { Node } from '@/data/types';
import styles from './TopicNode.module.css';

interface Props {
  node: Node;
  onSelect: (node: Node) => void;
}

const badgeClass: Record<Node['badge'], string> = {
  intro:    styles.badgeIntro,
  quality:  styles.badgeQuality,
  pro:      styles.badgePro,
  advanced: styles.badgeAdv,
  new:      styles.badgeNew,
};

export default function TopicNode({ node, onSelect }: Props) {
  return (
    <button
      className={styles.node}
      onClick={() => onSelect(node)}
      type="button"
    >
      <span className={`${styles.badge} ${badgeClass[node.badge]}`}>
        {node.badgeLabel}
      </span>
      <span className={styles.title}>{node.title}</span>
      <span className={styles.desc}>{node.desc}</span>
    </button>
  );
}
