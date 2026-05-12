import { roadmaps } from '@/data/index';
import RoadmapCard from '@/components/RoadmapCard';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>trilhas de aprendizado</p>
        <h1 className={styles.heading}>
          Do zero ao <span>domínio</span>
        </h1>
        <p className={styles.sub}>
          Escolha uma linguagem e siga a trilha — cada tópico tem o que estudar
          e o que aprofundar para chegar ao nível profissional.
        </p>
      </section>

      <section className={styles.grid}>
        {roadmaps.map((roadmap) => (
          <RoadmapCard key={roadmap.id} roadmap={roadmap} />
        ))}
      </section>
    </div>
  );
}
