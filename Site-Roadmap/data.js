/* =========================================
   ROADMAP — BACKEND JAVA
   data.js  —  conteúdo de todas as etapas
   ========================================= */

const ROADMAP_DATA = [

  /* ==============================
     ETAPA 1 — FUNDAMENTOS JAVA
     ============================== */
  {
    phase: "Etapa 1",
    name: "Fundamentos Java",
    projectNote: "Base para construir a ConstituiçãoAPI",
    nodes: [
      {
        title: "Java moderno (11–21)",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "Lambdas, Streams, Records, Optional",
        projectContext: "Usar Records como DTOs, Streams para filtrar artigos",
        study: [
          "Lambda expressions e interfaces funcionais",
          "Stream API: filter, map, collect, reduce, findFirst",
          "Optional — evitar NullPointerException",
          "Records (Java 16+) — DTOs imutáveis",
          "var para inferência de tipo local",
          "Sealed classes e pattern matching (Java 17+)",
          "Text blocks para JSON/SQL em testes",
        ],
        deep: [
          {
            title: "Stream API vs for loop",
            desc: "Quando Streams são mais legíveis e quando um for simples é melhor. Streams não são sempre a resposta certa.",
            note: "Anotar: Streams são lazy — só processam ao chegar no terminal (collect, forEach). Entender isso evita bugs sutis.",
          },
          {
            title: "Records e imutabilidade",
            desc: "Record gera automaticamente: constructor, getters, equals, hashCode, toString. Ideal para DTOs.",
            note: "Comparar Record vs Lombok @Value vs classe normal — fazer tabela de trade-offs.",
          },
        ],
        tags: ["Java 17", "Streams", "Lambdas", "Records", "Optional"],
      },

      {
        title: "SOLID na prática",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "5 princípios aplicados a código real",
        projectContext: "SRP no ArtigoService, OCP nas regras de quiz",
        study: [
          "SRP: uma classe, uma razão para mudar",
          "OCP: aberto para extensão, fechado para modificação",
          "LSP: subclasses devem substituir a classe pai sem quebrar",
          "ISP: interfaces pequenas e específicas",
          "DIP: depender de abstrações, não de implementações",
        ],
        deep: [
          {
            title: "SOLID como guia de refactoring",
            desc: "Não é um checklist de design — é um conjunto de sinais de alerta. Quando uma classe viola SRP, fica difícil de testar.",
            note: "Exercício no caderno: pegar uma classe com 3+ responsabilidades e separar. Cada serviço deveria ter uma história de domínio.",
          },
        ],
        tags: ["SRP", "OCP", "LSP", "ISP", "DIP", "SOLID"],
      },

      {
        title: "Design Patterns",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "Padrões GoF usados no ecossistema Spring",
        projectContext: "Factory para criar variantes de Quiz, Strategy para pontuação",
        study: [
          "Criacionais: Singleton, Factory Method, Builder",
          "Estruturais: Adapter, Decorator, Facade",
          "Comportamentais: Strategy, Observer, Template Method, Chain of Responsibility",
          "Onde o Spring usa cada padrão internamente",
        ],
        deep: [
          {
            title: "Strategy pattern em regras de negócio",
            desc: "Substituir if/else por implementações de interface. Cada algoritmo vira uma classe. Spring injeta a certa.",
            note: "Cobrado em entrevistas técnicas. Anotar exemplos reais: diferentes cálculos de nota, diferentes formatos de exportação.",
          },
          {
            title: "Builder para objetos complexos",
            desc: "Lombok @Builder gera automaticamente. Entender o que ele faz por baixo.",
            note: "Padrão mais visto em testes: montar objetos com dados parciais sem construtores gigantes.",
          },
        ],
        tags: ["GoF", "Strategy", "Builder", "Factory", "Observer"],
      },

      {
        title: "Clean Code",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "Nomes, métodos pequenos, responsabilidade única",
        projectContext: "buscarArtigoPorNumero(), CapituloService, isConcluido",
        study: [
          "Nomenclatura: classe = substantivo, método = verbo, boolean = estado",
          "Funções pequenas com um único propósito",
          "Evitar comentários óbvios — código deve se explicar",
          "Consistência de estilo em todo o projeto",
          "Números mágicos: sempre nomear constantes",
        ],
        deep: [
          {
            title: "Clean Code — capítulos essenciais",
            desc: "Livro de Robert Martin. Capítulos 2 (nomes), 3 (funções), 6 (objetos vs estruturas de dados) são os mais aplicáveis para API.",
            note: "Resumir os 5 critérios de nomes bons: intenção clara, sem desinformação, pronunciável, buscável, sem encodings.",
          },
        ],
        tags: ["Clean Code", "Legibilidade", "Naming", "Refactoring"],
      },
    ],
  },

  /* ==============================
     ETAPA 2 — API REST SÓLIDA
     ============================== */
  {
    phase: "Etapa 2",
    name: "API REST sólida",
    projectNote: "ConstituiçãoAPI com estrutura profissional",
    nodes: [
      {
        title: "CRUD + camadas",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "Controller, Service, Repository",
        projectContext: "GET /artigos, POST /artigos, GET /capitulos/{id}",
        study: [
          "Arquitetura em camadas e responsabilidade de cada uma",
          "Diferença entre @Controller e @RestController",
          "@Service, @Repository, injeção via construtor",
          "Como o Spring MVC processa uma requisição HTTP",
          "ResponseEntity e controle fino de status HTTP",
          "Boas práticas de URI REST: substantivos, hierarquia, versionamento",
        ],
        deep: [
          {
            title: "Fluxo de uma requisição",
            desc: "HTTP → DispatcherServlet → HandlerMapping → Controller → Service → Repository → banco → resposta.",
            note: "Desenhar esse fluxo no caderno. Entender cada passo é fundamental para debugar qualquer problema de API.",
          },
          {
            title: "Injeção via construtor vs @Autowired",
            desc: "Constructor injection é recomendado: facilita testes, deixa dependências explícitas, garante imutabilidade.",
            note: "Anotar por que @Autowired no campo é um anti-pattern em código de produção.",
          },
        ],
        tags: ["Spring MVC", "REST", "IoC", "DI", "ResponseEntity"],
      },

      {
        title: "DTOs + validação",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "@Valid, Bean Validation, Records como DTO",
        projectContext: "ArtigoRequest, ArtigoResponse, CapituloResponse",
        study: [
          "Por que não expor entidade JPA diretamente na API",
          "DTO pattern — Request vs Response separados",
          "Bean Validation (JSR 380): @NotNull, @NotBlank, @Size, @Min, @Pattern",
          "@Valid vs @Validated — diferença prática",
          "Customizar mensagens de validação",
          "Converter entre entidade e DTO: manual vs MapStruct",
        ],
        deep: [
          {
            title: "Entidade vs DTO vs VO vs Projection",
            desc: "Entidade = persistência. DTO = contrato HTTP. VO = valor sem identidade. Projection = subset de dados para consulta.",
            note: "Fazer tabela comparativa no caderno: propósito, onde vive, quando mudar cada um.",
          },
        ],
        tags: ["DTO", "Bean Validation", "@Valid", "MapStruct", "Records"],
      },

      {
        title: "Tratamento de exceções",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "@ControllerAdvice global, RFC 7807",
        projectContext: "Artigo não encontrado → 404 estruturado",
        study: [
          "@ControllerAdvice e @ExceptionHandler",
          "Criar exceções de negócio customizadas",
          "Problem Details (RFC 7807) — padrão de resposta de erro",
          "Retornar 400, 404, 409, 422 com corpo adequado",
          "Capturar MethodArgumentNotValidException",
        ],
        deep: [
          {
            title: "RFC 7807 — Problem Details",
            desc: "Padrão HTTP para erros de API. Campos: type, title, status, detail, instance.",
            note: "Anotar a estrutura JSON e por que padronizar erros importa — quem consome a API agradece.",
          },
        ],
        tags: ["@ControllerAdvice", "RFC 7807", "HTTP Status"],
      },

      {
        title: "SQL avançado + JPA",
        badge: "intro",
        badgeLabel: "introdução",
        desc: "Queries otimizadas, relacionamentos, N+1",
        projectContext: "Usuário → Progresso → Artigo (OneToMany)",
        study: [
          "JPQL e Criteria API vs @Query nativa",
          "Relacionamentos: @OneToMany, @ManyToOne, @ManyToMany",
          "FetchType.LAZY vs EAGER — impacto real de performance",
          "N+1 query problem: detecção e solução",
          "@Transactional: propagação, isolamento, rollback",
          "Paginação com Pageable e Page<T>",
          "Projeções (Projections) para retornar só o que precisa",
          "Índices no banco — quando e como criar",
        ],
        deep: [
          {
            title: "N+1 query problem",
            desc: "1 query busca N entidades, depois faz N queries para cada relacionamento lazy. Com 1000 registros = 1001 queries.",
            note: "Anotar as 3 soluções: JOIN FETCH na JPQL, @EntityGraph, DTO Projection. Cada uma com prós e contras.",
          },
          {
            title: "Propagação de transação",
            desc: "REQUIRED (padrão), REQUIRES_NEW, NESTED. O que acontece quando um @Transactional chama outro.",
            note: "Fazer tabela: tipo → comportamento quando já há transação → quando usar. Erro clássico: @Transactional em método privado não funciona.",
          },
        ],
        tags: ["JPA", "Hibernate", "JPQL", "@Transactional", "N+1", "Paginação"],
      },
    ],
  },

  /* ==============================
     ETAPA 3 — QUALIDADE
     ============================== */
  {
    phase: "Etapa 3",
    name: "Qualidade e documentação",
    projectNote: "ConstituiçãoAPI testada e documentada",
    nodes: [
      {
        title: "Testes unitários",
        badge: "quality",
        badgeLabel: "qualidade",
        desc: "JUnit 5, Mockito, Given/When/Then",
        projectContext: "Testar: artigo inexistente, quiz sem perguntas",
        study: [
          "Estrutura Given / When / Then (Arrange / Act / Assert)",
          "JUnit 5: @Test, @BeforeEach, @DisplayName, @ParameterizedTest",
          "Mockito: @Mock, @InjectMocks, when().thenReturn(), verify()",
          "Testar caminhos de exceção: assertThrows()",
          "O que testar: regra de negócio, não implementação",
        ],
        deep: [
          {
            title: "Pirâmide de testes",
            desc: "Unitários (muitos, rápidos, baratos) → Integração (médios) → E2E (poucos, lentos, caros).",
            note: "Desenhar a pirâmide. Anti-pattern: pirâmide invertida com muitos E2E e poucos unitários — frágil e lento.",
          },
          {
            title: "Stub vs Verify no Mockito",
            desc: "Stub: configurar comportamento (when). Verify: confirmar que foi chamado. Verificar tudo cria testes frágeis.",
            note: "Regra: verify() só no que é o ponto central do teste. Verificar chamadas irrelevantes = teste que quebra sem motivo.",
          },
        ],
        tags: ["JUnit 5", "Mockito", "TDD", "GWT"],
      },

      {
        title: "Testes de controller",
        badge: "quality",
        badgeLabel: "qualidade",
        desc: "MockMvc, status HTTP, JSON, @WebMvcTest",
        projectContext: "GET /artigos/1 → 200. POST sem body → 400",
        study: [
          "@WebMvcTest — sobe só a camada web",
          "perform(), andExpect(), status(), content()",
          "jsonPath() — navegar no JSON de resposta",
          "Testar headers, Content-Type, erros de validação",
          "Mockar o service com @MockBean",
        ],
        deep: [
          {
            title: "@WebMvcTest vs @SpringBootTest",
            desc: "WebMvcTest sobe só a web layer (rápido). SpringBootTest sobe o contexto inteiro (lento, para integração).",
            note: "Anotar o tempo de boot de cada um. Teste de controller deve ser rápido — @WebMvcTest é a escolha certa aqui.",
          },
        ],
        tags: ["MockMvc", "@WebMvcTest", "jsonPath", "@MockBean"],
      },

      {
        title: "Testes de integração",
        badge: "quality",
        badgeLabel: "qualidade",
        desc: "Fluxo completo com banco H2",
        projectContext: "Criar artigo → buscar → confirmar persistência",
        study: [
          "@SpringBootTest com TestRestTemplate ou MockMvc",
          "H2 como banco em memória para testes",
          "@Transactional em testes — rollback automático",
          "@Sql para popular banco antes do teste",
          "Testcontainers — banco real em container (próximo nível)",
        ],
        deep: [
          {
            title: "Testcontainers",
            desc: "Sobe um container Docker real (PostgreSQL, Redis, Kafka) no teste. Mais confiável que H2 pois usa o banco real.",
            note: "H2 tem diferenças de comportamento com PostgreSQL. Testcontainers elimina essas surpresas em produção.",
          },
        ],
        tags: ["H2", "@SpringBootTest", "Testcontainers", "@Sql"],
      },

      {
        title: "Swagger / OpenAPI",
        badge: "quality",
        badgeLabel: "qualidade",
        desc: "Documentação viva dos endpoints",
        projectContext: "Documentar todos os endpoints com exemplos",
        study: [
          "OpenAPI 3.0 — estrutura e por que importa",
          "springdoc-openapi — dependência e configuração",
          "@Operation, @ApiResponse, @Parameter, @Schema",
          "Documentar exemplos de payload",
          "API-first design — definir contrato antes de implementar",
        ],
        deep: [
          {
            title: "OpenAPI como contrato",
            desc: "O YAML gerado pode ser usado para gerar clientes em outras linguagens (TypeScript, Python). Define o contrato entre times.",
            note: "Conceito importante para entrevistas: API-first vs code-first. Saber explicar a diferença.",
          },
        ],
        tags: ["OpenAPI 3", "springdoc", "Swagger UI", "API-first"],
      },
    ],
  },

  /* ==============================
     ETAPA 4 — PROFISSIONALIZAÇÃO
     ============================== */
  {
    phase: "Etapa 4",
    name: "Profissionalização",
    projectNote: "ConstituiçãoAPI com auth, cache e deploy",
    nodes: [
      {
        title: "Spring Security + JWT",
        badge: "pro",
        badgeLabel: "profissional",
        desc: "Autenticação, autorização, rotas protegidas",
        projectContext: "Login → JWT → /progresso por usuário autenticado",
        study: [
          "Spring Security: FilterChain, SecurityContext, Authentication",
          "Autenticação vs Autorização — diferença conceitual",
          "JWT: header.payload.signature, claims, expiração",
          "Criar filtro JWT para validar token a cada request",
          "SecurityFilterChain: rotas públicas vs protegidas",
          "RBAC: @PreAuthorize, hasRole(), hasAuthority()",
          "Refresh token — conceito e implementação",
          "OAuth2 / OIDC — conceito e quando usar",
        ],
        deep: [
          {
            title: "JWT — segurança e limitações",
            desc: "JWT não é criptografado por padrão, só assinado (Base64URL). Não guardar dados sensíveis no payload.",
            note: "Problema clássico: como invalidar JWT antes de expirar? Anotar as 3 estratégias: blacklist, short expiry + refresh, jti claim.",
          },
          {
            title: "Spring Security FilterChain",
            desc: "Requisição passa por cadeia de filtros antes do controller. JWTFilter valida token e popula SecurityContext.",
            note: "Desenhar: request → JWTFilter → UsernamePasswordAuthFilter → Controller. Entender a ordem importa.",
          },
        ],
        tags: ["Spring Security", "JWT", "OAuth2", "RBAC", "OIDC"],
      },

      {
        title: "Cache com Redis",
        badge: "pro",
        badgeLabel: "profissional",
        desc: "Cache de dados frequentes, sessão, rate limit",
        projectContext: "Cachear artigos mais acessados, sessão do usuário",
        study: [
          "O que é Redis e para que serve (estruturas de dados)",
          "Spring Cache: @Cacheable, @CacheEvict, @CachePut",
          "Configurar Redis como CacheManager no Spring",
          "TTL (time to live) — expiração de cache",
          "Cache invalidation — o problema mais difícil",
          "Redis além de cache: pub/sub, rate limiting, sessão distribuída",
        ],
        deep: [
          {
            title: "Cache invalidation",
            desc: "Quando e como limpar o cache. Estratégias: TTL simples, evento de negócio, cache-aside pattern.",
            note: "Frase clássica: 'There are only two hard things in computer science: cache invalidation and naming things.' Anotar os 3 padrões de invalidação.",
          },
        ],
        tags: ["Redis", "Spring Cache", "@Cacheable", "TTL", "Pub/Sub"],
      },

      {
        title: "Docker",
        badge: "pro",
        badgeLabel: "profissional",
        desc: "Containerizar aplicação e banco",
        projectContext: "API + PostgreSQL + Redis via docker-compose",
        study: [
          "Container vs VM — diferença fundamental",
          "Dockerfile: FROM, WORKDIR, COPY, RUN, CMD, EXPOSE",
          "docker-compose.yml: services, depends_on, volumes, networks",
          "Multi-stage build — imagem menor e mais segura",
          "Variáveis de ambiente via .env",
          "Health check no docker-compose",
        ],
        deep: [
          {
            title: "Layers de imagem e cache de build",
            desc: "Cada instrução cria uma layer. Ordem importa para cache. Colocar dependências antes do código.",
            note: "Anotar a ordem ideal do Dockerfile para aproveitar cache: dependências raramente mudam, código muda sempre.",
          },
          {
            title: "Multi-stage build",
            desc: "Stage 1: compilar com JDK. Stage 2: rodar só com JRE. Reduz imagem final de ~600MB para ~150MB.",
            note: "Menos superfície de ataque, imagem menor, deploy mais rápido. Padrão em produção.",
          },
        ],
        tags: ["Docker", "docker-compose", "Multi-stage", "Dockerfile"],
      },

      {
        title: "Logs + observabilidade",
        badge: "pro",
        badgeLabel: "profissional",
        desc: "SLF4J, MDC, structured logs",
        projectContext: "Logar acesso a artigo, falha de autenticação",
        study: [
          "SLF4J + Logback: configuração e uso",
          "Níveis: TRACE, DEBUG, INFO, WARN, ERROR — quando cada um",
          "MDC: correlation ID para rastrear requisição completa",
          "Structured logging (JSON) para ambiente de produção",
          "O que NÃO logar: senhas, tokens, CPF, dados pessoais (LGPD)",
        ],
        deep: [
          {
            title: "MDC para correlation ID",
            desc: "Gerar UUID por requisição em um filtro, colocar no MDC, aparece em todos os logs daquela request.",
            note: "Sem isso é impossível debugar em produção com múltiplos usuários simultâneos. Prática padrão em qualquer sistema real.",
          },
        ],
        tags: ["SLF4J", "Logback", "MDC", "JSON logs", "LGPD"],
      },
    ],
  },

  /* ==============================
     ETAPA 5 — INTEGRAÇÃO E CLOUD
     ============================== */
  {
    phase: "Etapa 5",
    name: "Integração e cloud",
    projectNote: "ConstituiçãoAPI no ar com CI/CD",
    nodes: [
      {
        title: "CI/CD com GitHub Actions",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Pipeline automático a cada push",
        projectContext: "build → testes → Docker build → deploy automático",
        study: [
          "CI vs CD vs CD (Delivery vs Deployment)",
          "GitHub Actions: workflow, job, step, action, trigger",
          "Estrutura do .github/workflows/ci.yml",
          "Cache de dependências Maven/Gradle no pipeline",
          "Build e push de imagem Docker no pipeline",
          "Secrets no GitHub para credenciais",
        ],
        deep: [
          {
            title: "Pipeline como código",
            desc: "O YAML do workflow é versionado junto ao código. Qualquer mudança no pipeline é rastreável no Git.",
            note: "Anotar etapas ideais: checkout → setup JDK → cache Maven → build → test → docker build → push → deploy.",
          },
        ],
        tags: ["GitHub Actions", "CI/CD", "Docker Hub", "Secrets"],
      },

      {
        title: "Integração entre APIs",
        badge: "pro",
        badgeLabel: "profissional",
        desc: "HTTP externo com resiliência e fallback",
        projectContext: "Consumir API do STF ou jurisprudência externa",
        study: [
          "RestTemplate (legado) vs WebClient (reativo) vs OpenFeign",
          "Por que OpenFeign é preferido hoje",
          "Timeout: conectar e ler — sempre configurar",
          "Resilience4j: Circuit Breaker, Retry, Bulkhead, RateLimiter",
          "Fallback: o que retornar quando o serviço falha",
          "WireMock para testar chamadas externas",
        ],
        deep: [
          {
            title: "Circuit Breaker — os 3 estados",
            desc: "Closed (normal) → Open (bloqueando, serviço falhou) → Half-Open (testando recuperação).",
            note: "Desenhar a máquina de estados. Entender as métricas de transição: taxa de erro, timeout. Cobrado em entrevistas de senioridade.",
          },
        ],
        tags: ["OpenFeign", "Resilience4j", "Circuit Breaker", "WireMock"],
      },

      {
        title: "AWS: S3, EC2, Lambda",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Deploy e armazenamento em cloud",
        projectContext: "API em EC2, PDFs da CF no S3, notificações via Lambda",
        study: [
          "IAM: usuários, roles, políticas — princípio do menor privilégio",
          "EC2: instância, security group, SSH, elastic IP",
          "S3: bucket, objeto, URL pré-assinada, políticas de acesso",
          "AWS SDK para Java — integrar com S3",
          "Lambda: função serverless, triggers, limites",
          "API Gateway — expor Lambda como endpoint HTTP",
          "RDS — banco gerenciado vs autogerenciado no EC2",
        ],
        deep: [
          {
            title: "IAM — segurança em cloud",
            desc: "Nunca usar root account. Criar usuário com permissões mínimas. IAM Role para EC2 acessar S3 sem credenciais no código.",
            note: "Princípio fundamental: credencial nunca no código — sempre via env var ou IAM Role. Versionar .env com segredos é um vazamento.",
          },
        ],
        tags: ["AWS", "EC2", "S3", "Lambda", "API Gateway", "IAM"],
      },

      {
        title: "Kafka",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Eventos assíncronos, desacoplamento",
        projectContext: "Usuário completou artigo → evento → notificação",
        study: [
          "Por que mensageria? Desacoplamento, resiliência, escala",
          "Kafka: topic, partition, offset, consumer group, broker",
          "Producer e Consumer com Spring Kafka",
          "@KafkaListener — consumir eventos",
          "Serialização: JSON e Avro (conceito)",
          "Kafka vs RabbitMQ — quando usar cada um",
          "Dead Letter Topic — o que fazer com mensagens que falham",
        ],
        deep: [
          {
            title: "Consumer groups e partições",
            desc: "Cada partição é consumida por um consumer do grupo. Paralelismo = número de partições.",
            note: "Regra: consumers no grupo ≤ partições. Consumer a mais fica ocioso. Escalar consumers = escalar partições.",
          },
          {
            title: "Dead Letter Topic",
            desc: "Quando um consumer falha N vezes ao processar uma mensagem, ela vai para a DLT para análise posterior.",
            note: "Sem DLT, mensagem problemática trava o consumer para sempre (poison pill). Anotar a estratégia de retry + DLT.",
          },
        ],
        tags: ["Kafka", "Spring Kafka", "Consumer Group", "DLT", "Avro"],
      },
    ],
  },

  /* ==============================
     ETAPA 6 — DESIGN E ARQUITETURA
     ============================== */
  {
    phase: "Etapa 6",
    name: "Design e arquitetura",
    projectNote: "ConstituiçãoAPI escalável e bem estruturada",
    nodes: [
      {
        title: "GraphQL",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Alternativa ao REST para queries flexíveis",
        projectContext: "Buscar artigo com campos específicos em uma query",
        study: [
          "GraphQL vs REST — quando cada um faz sentido",
          "Schema, Query, Mutation, Subscription",
          "Spring for GraphQL — integração nativa",
          "N+1 em GraphQL e DataLoader como solução",
          "GraphQL Playground / Voyager para explorar schema",
        ],
        deep: [
          {
            title: "GraphQL vs REST — trade-offs",
            desc: "REST é mais simples, cache HTTP nativo, amplamente conhecido. GraphQL dá flexibilidade ao cliente mas adiciona complexidade.",
            note: "Anotar: GraphQL não substitui REST em tudo. Faz mais sentido com clientes que precisam de dados altamente variáveis.",
          },
        ],
        tags: ["GraphQL", "Spring GraphQL", "Query", "Mutation", "DataLoader"],
      },

      {
        title: "gRPC",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Comunicação eficiente entre microserviços",
        projectContext: "Serviço de quiz chamando serviço de artigos via gRPC",
        study: [
          "gRPC vs REST — protocolo HTTP/2 e Protobuf",
          "Protocol Buffers — definição de schema .proto",
          "Tipos de chamada: Unary, Server Streaming, Client Streaming, Bidirectional",
          "gRPC com Spring Boot — grpc-spring-boot-starter",
          "Quando usar gRPC vs REST vs Kafka",
        ],
        deep: [
          {
            title: "Protobuf vs JSON",
            desc: "Protobuf é binário, tipado, menor e mais rápido que JSON. Mas não é legível por humanos e exige schema.",
            note: "Anotar o trade-off: performance vs debug. gRPC brilha em comunicação interna entre microserviços — não expor diretamente ao cliente.",
          },
        ],
        tags: ["gRPC", "Protobuf", "HTTP/2", "Streaming"],
      },

      {
        title: "Microserviços + Spring Cloud",
        badge: "advanced",
        badgeLabel: "avançado",
        desc: "Service discovery, gateway, config centralizado",
        projectContext: "Separar quiz-service do artigo-service",
        study: [
          "Monolito vs microserviços — quando faz sentido migrar",
          "Spring Cloud Gateway — roteamento e filtros",
          "Eureka — service discovery e registro",
          "Spring Cloud Config — configuração centralizada",
          "Distributed tracing com Spring Cloud Sleuth + Zipkin",
          "Padrão Saga para transações distribuídas",
        ],
        deep: [
          {
            title: "Quando NÃO usar microserviços",
            desc: "Microserviços adicionam complexidade operacional enorme. Monolito bem estruturado é muitas vezes a escolha certa.",
            note: "Anotar: Martin Fowler — 'Don't start with microservices'. Começar com monolito modular e extrair serviços quando houver razão clara.",
          },
          {
            title: "Padrão Saga",
            desc: "Transação distribuída sem lock global. Choreography (eventos) vs Orchestration (coordenador central).",
            note: "Problema clássico de microserviços: como garantir consistência entre serviços sem transação global? Saga é a resposta.",
          },
        ],
        tags: ["Spring Cloud", "Eureka", "Gateway", "Saga", "Config Server"],
      },

      {
        title: "System Design básico",
        badge: "advanced",
        badgeLabel: "avançado",
        desc: "Pensar em escala, disponibilidade, trade-offs",
        projectContext: "Projetar ConstituiçãoAPI para 1 milhão de usuários",
        study: [
          "Escalabilidade horizontal vs vertical",
          "Load balancer — round robin, least connections",
          "CAP theorem — Consistency, Availability, Partition tolerance",
          "Eventual consistency — o que significa na prática",
          "CQRS — Command Query Responsibility Segregation",
          "Event Sourcing — conceito",
          "Rate limiting — algoritmos: token bucket, sliding window",
        ],
        deep: [
          {
            title: "CAP Theorem na prática",
            desc: "PostgreSQL prioriza CP. DynamoDB e Cassandra priorizam AP. Redis pode ser configurado de formas diferentes.",
            note: "Fazer diagrama do triângulo CAP com onde cada banco se posiciona. Cobrado em entrevistas técnicas sênior.",
          },
          {
            title: "CQRS",
            desc: "Separar leitura de escrita. Write model garante consistência, Read model é otimizado para consulta.",
            note: "Não precisa ser microserviço para usar CQRS. Pode ser no mesmo serviço com endpoints separados.",
          },
        ],
        tags: ["System Design", "CAP", "CQRS", "Event Sourcing", "Rate Limiting"],
      },
    ],
  },

  /* ==============================
     ETAPA 7 — STACK ATUAL E IA
     ============================== */
  {
    phase: "Etapa 7",
    name: "Stack atual e IA",
    projectNote: "ConstituiçãoAPI em escala com inteligência",
    nodes: [
      {
        title: "Kubernetes",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Orquestração de containers em produção",
        projectContext: "Deploy da API com auto-scaling e health check",
        study: [
          "Arquitetura K8s: control plane, worker nodes, kubelet",
          "Objetos: Pod, Deployment, Service, Ingress, ConfigMap, Secret",
          "kubectl: apply, get, describe, logs, exec, rollout",
          "Liveness e Readiness probes com Spring Actuator",
          "HPA — escala automática baseada em CPU/memória",
          "Helm — gerenciador de pacotes K8s",
          "Namespaces para isolamento de ambientes",
        ],
        deep: [
          {
            title: "Pod vs Deployment",
            desc: "Pod é a unidade mínima (1+ containers). Deployment gerencia réplicas, rolling update, rollback automático.",
            note: "Nunca criar Pod diretamente em produção — sempre via Deployment ou StatefulSet. Anotar o motivo: sem restart automático.",
          },
        ],
        tags: ["Kubernetes", "kubectl", "Helm", "HPA", "Ingress"],
      },

      {
        title: "Observabilidade moderna",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "Métricas, traces, dashboards",
        projectContext: "Dashboard: latência, erros, artigos mais acessados",
        study: [
          "Os 3 pilares: logs, métricas, traces distribuídos",
          "Micrometer — abstração de métricas no Spring Boot",
          "Spring Boot Actuator: /health, /metrics, /prometheus",
          "Prometheus: scraping, PromQL básico",
          "Grafana: dashboards e alertas",
          "OpenTelemetry — padrão aberto para traces",
          "Jaeger ou Zipkin para visualizar traces",
        ],
        deep: [
          {
            title: "Os 4 golden signals",
            desc: "Latência, Tráfego, Erros, Saturação. Monitorar os 4 cobre 90% dos problemas de produção.",
            note: "Anotar o que cada um responde: Latência = quão rápido? Tráfego = quanto? Erros = o que falhou? Saturação = chegou no limite?",
          },
        ],
        tags: ["Micrometer", "Prometheus", "Grafana", "OpenTelemetry", "Jaeger"],
      },

      {
        title: "Spring AI",
        badge: "new",
        badgeLabel: "stack atual",
        desc: "LLM integrado na API Spring",
        projectContext: "'Explique o Art. 5º com exemplos práticos'",
        study: [
          "Spring AI — o que é e integração com ecossistema Spring",
          "ChatClient: enviar prompt, receber resposta",
          "PromptTemplate — prompts com variáveis",
          "RAG: Retrieval-Augmented Generation — conceito e fluxo",
          "VectorStore — embeddings dos artigos para busca semântica",
          "Tokens, custo e otimização de prompts",
        ],
        deep: [
          {
            title: "RAG aplicado ao projeto",
            desc: "Indexar artigos da CF como embeddings. Pergunta → embedding → busca por similaridade → artigos → LLM responde com contexto.",
            note: "Fluxo RAG: pergunta → embedding da pergunta → cosine similarity no vector store → recuperar top-K artigos → incluir no prompt → resposta.",
          },
        ],
        tags: ["Spring AI", "LLM", "RAG", "Embeddings", "Vector DB"],
      },

      {
        title: "NoSQL + casos de uso",
        badge: "advanced",
        badgeLabel: "avançado",
        desc: "Quando não usar SQL",
        projectContext: "Histórico de quiz do usuário no MongoDB",
        study: [
          "Tipos de NoSQL: documento, chave-valor, coluna larga, grafo",
          "MongoDB: documento, coleção, índice, agregação",
          "Spring Data MongoDB — @Document e repositório",
          "DynamoDB — modelo de dados, partition key, sort key",
          "Cassandra — write-heavy, wide column",
          "Quando escolher PostgreSQL vs MongoDB vs Redis vs DynamoDB",
        ],
        deep: [
          {
            title: "Modelagem orientada a query no NoSQL",
            desc: "Em SQL modelamos dados, em NoSQL modelamos queries. Desnormalização é intencional.",
            note: "Exercício: modelar o mesmo domínio (usuário → artigos → progresso) em PostgreSQL e MongoDB. Comparar as estruturas.",
          },
        ],
        tags: ["MongoDB", "DynamoDB", "Cassandra", "NoSQL", "CAP"],
      },
    ],
  },
];