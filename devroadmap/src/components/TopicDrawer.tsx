import type { Node } from '@/data/types';
import styles from './TopicDrawer.module.css';

interface Props {
  node: Node;
  isClosing: boolean;
  onClose: () => void;
}

const badgeClass: Record<Node['badge'], string> = {
  intro:    styles.badgeIntro,
  quality:  styles.badgeQuality,
  pro:      styles.badgePro,
  advanced: styles.badgeAdv,
  new:      styles.badgeNew,
};

export default function TopicDrawer({ node, isClosing, onClose }: Props) {
  return (
    <>
      <div
        className={`${styles.backdrop} ${isClosing ? styles.backdropOut : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`${styles.drawer} ${isClosing ? styles.drawerOut : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={node.title}
      >
        <header className={styles.header}>
          <div className={styles.headerMeta}>
            <span className={`${styles.badge} ${badgeClass[node.badge]}`}>
              {node.badgeLabel}
            </span>
            <h2 className={styles.title}>{node.title}</h2>
            <p className={styles.desc}>{node.desc}</p>
          </div>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar painel"
            type="button"
          >
            ✕
          </button>
        </header>

        <div className={styles.body}>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>O que estudar</h3>
            <ul className={styles.studyList}>
              {node.study.map((item) => (
                <li key={item} className={styles.studyItem}>
                  <span className={styles.studyBullet} />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {node.deep.length > 0 && (
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Aprofundar</h3>
              <div className={styles.deepList}>
                {node.deep.map((item) => (
                  <div key={item.title} className={styles.deepCard}>
                    <p className={styles.deepTitle}>{item.title}</p>
                    <p className={styles.deepDesc}>{item.desc}</p>
                    {item.note && (
                      <p className={styles.deepNote}>✎ {item.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {node.projectContext && (
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>No projeto</h3>
              <p className={styles.projectContext}>{node.projectContext}</p>
            </section>
          )}

          {node.tags.length > 0 && (
            <div className={styles.tags}>
              {node.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
