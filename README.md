# devroadmap

Trilhas de aprendizado interativas para quem quer dominar desenvolvimento backend — do zero ao nível profissional.

Inspirado no [roadmap.sh](https://roadmap.sh), mas com foco em profundidade: cada tópico traz o que estudar, o que aprofundar e como aplicar em um projeto real.

---

## Roadmaps disponíveis

| Linguagem | Etapas | Tópicos |
|-----------|--------|---------|
| Java + Spring Boot | 7 | 28 |
| Node.js | 6 | 20 |
| Python | 6 | 20 |
| Go | 5 | 17 |

---

## Funcionalidades

- **Trilha por fases** — tópicos organizados em etapas de evolução com linha conectora visual
- **Painel de detalhes** — ao clicar em qualquer tópico, abre um drawer com:
  - Lista do que estudar
  - Itens de aprofundamento com notas para o caderno
  - Contexto de aplicação em projeto real
- **Progresso persistido** — marque tópicos como *não iniciado*, *em andamento* ou *concluído*; o progresso fica salvo no navegador
- **Tema claro e escuro** — toggle com preferência salva, respeita a configuração do sistema
- **Responsivo** — drawer vira bottom sheet no mobile

---

## Stack

- React 19 + TypeScript
- Vite 8
- React Router 7
- CSS Modules — zero dependência de UI externa

---

## Como rodar

```bash
cd devroadmap
npm install
npm run dev
```

Acesse `http://localhost:5173`

---

## Estrutura do projeto

```
devroadmap/
└── src/
    ├── components/       # Layout, RoadmapCard, PhaseSection, TopicNode, TopicDrawer...
    ├── data/             # Conteúdo dos roadmaps (java, node, python, go)
    ├── hooks/            # useDrawer, useProgress, useTheme
    ├── pages/            # Home, Roadmap
    └── styles/           # tokens.css, reset.css, global.css
```

---

## Autor

Diego — estudante de Análise e Desenvolvimento de Sistemas na Fatec Zona Sul.
