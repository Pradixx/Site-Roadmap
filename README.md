# Backend Java Roadmap

Trilha de aprendizado de backend com Java + Spring Boot, evoluindo junto a um projeto prático: a **ConstituiçãoAPI** — plataforma de aprendizado da Constituição Federal Brasileira.

O site funciona como um roadmap interativo no estilo [roadmap.sh](https://roadmap.sh): cada tópico mostra o que pesquisar, o que aprofundar e como aplicar no projeto central.

---

## Demonstração

Abra o `index.html` diretamente no navegador — nenhuma instalação necessária.

```
roadmap/
├── index.html    # estrutura da página
├── styles.css    # tema claro e escuro, responsivo
├── data.js       # todo o conteúdo do roadmap
└── main.js       # renderização e interatividade
```

---

## Funcionalidades

- **7 etapas** de aprendizado em ordem de evolução
- **Painel lateral** ao clicar em qualquer tópico — mostra o que estudar e o que aprofundar para anotar no caderno
- **Tema claro e escuro** com preferência salva no navegador
- **Responsivo** — funciona em mobile e desktop
- **Projeto central integrado** — cada tópico tem um exemplo de aplicação na ConstituiçãoAPI

---

## Estrutura do roadmap

| Etapa | Foco | Exemplos de tópicos |
|-------|------|---------------------|
| 1 | Fundamentos Java | Java 17+, SOLID, Design Patterns, Clean Code |
| 2 | API REST sólida | CRUD, DTOs, validação, exceções, JPA |
| 3 | Qualidade | Testes unitários, controller, integração, Swagger |
| 4 | Profissionalização | Spring Security + JWT, Redis, Docker, Logs |
| 5 | Integração e cloud | CI/CD, Kafka, AWS, integração entre APIs |
| 6 | Design e arquitetura | GraphQL, gRPC, microserviços, System Design |
| 7 | Stack atual e IA | Kubernetes, Spring AI, Observabilidade, NoSQL |

---

## Projeto central — ConstituiçãoAPI

Plataforma backend de aprendizado da Constituição Federal. Cada tópico do roadmap tem um exemplo de aplicação direta nesse projeto.

**Funcionalidades planejadas:**
- Servir artigos e capítulos da CF
- Quizzes por tema
- Progresso por usuário autenticado
- Busca semântica via Spring AI + RAG
- Notificações assíncronas via Kafka

**Stack:**
- Java 17+ / Spring Boot 3
- PostgreSQL + Spring Data JPA
- Redis (cache)
- Docker + docker-compose
- GitHub Actions (CI/CD)
- AWS EC2 / S3

---

## Como usar

1. Clone ou baixe o repositório
2. Abra `index.html` no navegador
3. Clique em qualquer tópico para ver detalhes
4. Use o toggle **claro / escuro** no canto superior direito

Não há dependências externas além das fontes carregadas via Google Fonts.

---

## Tecnologias do site

- HTML, CSS e JavaScript puros — sem framework
- Fontes: Instrument Serif, DM Mono, Geist (Google Fonts)
- Tema persistido via `localStorage`

---

## Autor

Diego — estudante de Análise e Desenvolvimento de Sistemas na Fatec Zona Sul.
