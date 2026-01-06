# Permacultii - Project Setup

## Overview
This is a web application for the Permacultii community - an online platform that unites regenerative, like-minded folks with the intent of sharing knowledge, experiences, and surplus.

## Tech Stack
- **Vite**: Build tool and development server
- **React 19**: UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS v4**: Utility-first CSS framework
- **shadcn-ui**: Re-usable component library built on Radix UI

## Project Structure
```
/
├── src/              # Source code
│   ├── components/   # React components
│   │   └── ui/       # shadcn-ui components
│   ├── lib/          # Utility functions
│   ├── assets/       # Static assets
│   ├── App.tsx       # Main app component
│   ├── App.css       # App-specific styles
│   ├── index.css     # Global styles & Tailwind setup
│   └── main.tsx      # Entry point
├── public/           # Public assets
├── docs/             # Documentation
└── archives/         # Reports and backups
    ├── reports/
    └── backups/
```

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## Styling Guidelines

### CSS Files
- **src/index.css**: Contains Tailwind CSS imports and global CSS variables for theming (using CSS custom properties). Defines color schemes for both light and dark modes.
- **src/App.css**: Contains component-specific custom styles (currently minimal as we prefer Tailwind utilities).

### Tailwind Usage
- Use Tailwind utility classes for styling components
- Follow the design system defined in `src/index.css` with CSS variables
- The project supports both light and dark modes

### shadcn-ui Patterns
- Components are located in `src/components/ui/`
- Use the `cn()` utility from `src/lib/utils.ts` for conditional class merging
- Import components using the `@/` path alias: `import { Button } from '@/components/ui/button'`
- Components follow the shadcn-ui patterns with class-variance-authority for variants

## Adding New Components

When adding new shadcn-ui components, follow this pattern:
1. Create the component in `src/components/ui/`
2. Use `class-variance-authority` for variant management
3. Use the `cn()` utility for className merging
4. Export both the component and its variants

## Path Aliases
The project uses `@/` as an alias for the `src/` directory, configured in:
- `tsconfig.app.json` (TypeScript)
- `vite.config.ts` (Vite bundler)

## Community Values
The Permacultii community is oriented towards:
- ✅ Joy, well-being, and thriving
- ✅ Helping the planet regenerate
- ✅ Sharing knowledge and experiences
- ❌ Against greenwashing
- ❌ Against pollution, suffering, hate, and negativity
