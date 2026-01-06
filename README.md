# Permacultii

An online community that unites regenerative like-minded folks with the intent of sharing knowledge, experiences and surplus. It's against greenwashing and anything that has to do with pollution, suffering, hate, negativity in general. A community oriented towards joy, well-being and thriving, while helping the planet regenerate.

## 🚀 Tech Stack

- **Vite** - Fast build tool and development server
- **React 19** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v4** - Utility-first CSS framework with light/dark mode support
- **shadcn-ui** - High-quality, accessible component library

## 📁 Project Structure

```
/
├── src/              # Source code
│   ├── components/   # React components
│   │   └── ui/       # shadcn-ui components
│   ├── lib/          # Utility functions
│   └── assets/       # Static assets
├── public/           # Public assets
├── docs/             # Documentation
└── archives/         # Reports and backups
```

## 🛠️ Getting Started

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Lint code
```bash
npm run lint
```

## 📚 Documentation

For detailed setup instructions, styling guidelines, and development practices, see [docs/SETUP.md](./docs/SETUP.md).

## ⚠️ Important Notes

**This is a Vite project and must be run using the Vite development server.**

❌ **DO NOT** open `index.html` directly in a browser or use static file servers (like Live Server)  
✅ **DO** use `npm run dev` to start the Vite development server

Vite handles:
- TypeScript compilation
- React JSX transformation
- Module resolution and bundling
- Hot Module Replacement (HMR)

Opening `index.html` directly will result in MIME type errors because the browser cannot process TypeScript/JSX files without Vite's build pipeline.

## 🌱 Community Values

The Permacultii community is oriented towards:
- ✅ Joy, well-being, and thriving
- ✅ Helping the planet regenerate
- ✅ Sharing knowledge and experiences
- ❌ Against greenwashing
- ❌ Against pollution, suffering, hate, and negativity

---

Built with ❤️ for the regenerative community

