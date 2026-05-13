# DevRoadmap

Plataforma de trilhas de aprendizado para desenvolvedores backend.

## Stack

- **React 18** — UI declarativa com hooks
- **Vite** — bundler e dev server ultra-rápido
- **TypeScript** — tipagem estática
- **React Router v6** — roteamento client-side
- **CSS Modules** — estilos escopados por componente

## Como rodar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Verificar tipos
npx tsc --noEmit
```

## Estrutura de pastas

```
devroadmap/
├── public/
├── src/
│   ├── components/       # Componentes React reutilizáveis
│   ├── data/
│   │   ├── types.ts      # Interfaces e tipos TypeScript
│   │   └── index.ts      # Metadados das trilhas
│   ├── hooks/            # Custom hooks
│   ├── styles/
│   │   ├── tokens.css    # Design tokens (light/dark/trilhas)
│   │   ├── reset.css     # Reset minimalista
│   │   └── global.css    # Estilos globais e fontes
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Trilhas disponíveis

| ID     | Tecnologia | Área    |
|--------|------------|---------|
| java   | Java       | backend |
| node   | Node.js    | backend |
| python | Python     | backend |
| go     | Go         | backend |
