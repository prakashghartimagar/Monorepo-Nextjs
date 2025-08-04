# Next.js Monorepo

This is a monorepo demonstrating Next.js applications with shared packages and utilities.

## 🏗️ Architecture

```
monorepo/
├── apps/                    # Next.js applications
│   ├── admin/              # Admin dashboard
│   ├── marketing/          # Marketing website
│   └── web/                # Main web application
├── packages/               # Shared packages
│   ├── ui/                 # Shared UI components
│   ├── config/             # Shared configuration
│   ├── utils/              # Shared utilities
│   └── types/              # Shared TypeScript types
└── tools/                  # Build tools and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
npm install
```

### Development
```bash
# Start all applications in development mode
npm run dev

# Start specific application
npm run dev --filter=web
npm run dev --filter=admin
npm run dev --filter=marketing
```

### Build
```bash
# Build all applications
npm run build

# Build specific application
npm run build --filter=web
```

### Other Commands
```bash
# Lint all packages
npm run lint

# Type check all packages
npm run type-check

# Format code
npm run format

# Clean build artifacts
npm run clean
```

## 📦 Applications

### Web App (`apps/web`)
- Main customer-facing application
- Port: 3000
- Features: User authentication, product catalog, checkout

### Admin Dashboard (`apps/admin`)
- Internal admin interface
- Port: 3001
- Features: User management, analytics, content management

### Marketing Site (`apps/marketing`)
- Public marketing website
- Port: 3002
- Features: Landing pages, blog, SEO

## 📚 Shared Packages

### UI Components (`packages/ui`)
- Reusable React components
- Styled with Tailwind CSS
- Storybook for component documentation

### Configuration (`packages/config`)
- Shared ESLint, TypeScript, and Tailwind configs
- Environment variables management

### Utilities (`packages/utils`)
- Common utility functions
- API helpers
- Date formatting, validation, etc.

### Types (`packages/types`)
- Shared TypeScript interfaces
- API response types
- Database schemas

## 🔧 Monorepo Benefits

1. **Code Sharing**: Common components and utilities shared across apps
2. **Consistent Tooling**: Unified linting, formatting, and build processes
3. **Faster Development**: Parallel builds and caching with Turbo
4. **Type Safety**: Shared TypeScript types across all applications
5. **Simplified Maintenance**: Single repository for all related code

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Turbo
- **Package Manager**: npm workspaces
- **Linting**: ESLint
- **Formatting**: Prettier

## 📝 Development Workflow

1. Create new features in the appropriate app
2. Extract shared logic to packages when needed
3. Use `npm run dev` to start development
4. Use `npm run build` to build for production
5. Deploy applications independently

## 🚀 Deployment

Each application can be deployed independently:
- Web App: Vercel, Netlify, or any Next.js hosting
- Admin Dashboard: Private deployment with authentication
- Marketing Site: CDN-optimized static site

## 📖 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Turbo Documentation](https://turbo.build/repo/docs)
- [Monorepo Best Practices](https://monorepo.tools/) 