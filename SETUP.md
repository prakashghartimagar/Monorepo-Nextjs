# Monorepo Setup Guide

This guide will help you set up and run the Next.js monorepo with shared packages.

## Prerequisites

- Node.js 18+ 
- npm 9+
- Git

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Build shared packages**
   ```bash
   npm run build
   ```

3. **Start development servers**
   ```bash
   npm run dev
   ```

This will start all three applications:
- **Web App**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3001  
- **Marketing Site**: http://localhost:3002

## Project Structure

```
monorepo/
├── apps/                    # Next.js applications
│   ├── web/                # Main customer-facing app (port 3000)
│   ├── admin/              # Admin dashboard (port 3001)
│   └── marketing/          # Marketing website (port 3002)
├── packages/               # Shared packages
│   ├── ui/                 # Shared React components
│   ├── utils/              # Shared utility functions
│   ├── types/              # Shared TypeScript types
│   └── config/             # Shared configuration files
├── turbo.json              # Turbo build configuration
├── package.json            # Root package.json with workspaces
└── tsconfig.json          # Root TypeScript configuration
```

## Available Scripts

### Root Level Commands
```bash
# Development
npm run dev                 # Start all apps in development mode
npm run dev --filter=web    # Start specific app

# Building
npm run build              # Build all packages and apps
npm run build --filter=web # Build specific app

# Code Quality
npm run lint               # Lint all packages
npm run type-check         # Type check all packages
npm run format             # Format code with Prettier

# Maintenance
npm run clean              # Clean all build artifacts
npm run setup              # Install deps and build packages
```

### Individual App Commands
```bash
# From apps/web, apps/admin, or apps/marketing
npm run dev                # Start development server
npm run build              # Build for production
npm run start              # Start production server
npm run lint               # Lint the app
```

## Shared Packages

### @monorepo/types
Contains shared TypeScript interfaces used across all applications:
- User, Product, Order types
- API response types
- Form validation types

### @monorepo/utils
Contains shared utility functions:
- Date formatting (`formatDate`, `formatDateTime`)
- Currency formatting (`formatCurrency`)
- String utilities (`capitalize`, `truncate`, `slugify`)
- Validation functions (`isValidEmail`, `isValidPassword`)
- API helpers (`createApiResponse`, `createPaginatedResponse`)

### @monorepo/ui
Contains shared React components:
- Button (with variants: primary, secondary, outline, ghost, danger)
- Card, Input, Modal, Badge, Loading, Alert, Avatar, Dropdown, Tabs
- All components are styled with Tailwind CSS

### @monorepo/config
Contains shared configuration files:
- ESLint configuration
- Tailwind CSS configuration
- TypeScript configuration

## Development Workflow

1. **Adding new shared functionality**
   - Add types to `packages/types/src/index.ts`
   - Add utilities to `packages/utils/src/index.ts`
   - Add components to `packages/ui/src/components/`

2. **Using shared packages in apps**
   ```typescript
   import { Button } from '@monorepo/ui';
   import { formatCurrency } from '@monorepo/utils';
   import { Product } from '@monorepo/types';
   ```

3. **Building packages**
   ```bash
   # Build all packages
   npm run build
   
   # Build specific package
   cd packages/ui && npm run build
   ```

## Deployment

Each application can be deployed independently:

### Web App (apps/web)
- Deploy to Vercel, Netlify, or any Next.js hosting
- Environment: Production customer-facing app

### Admin Dashboard (apps/admin)
- Deploy to private environment with authentication
- Environment: Internal admin interface

### Marketing Site (apps/marketing)
- Deploy to CDN-optimized hosting
- Environment: Public marketing website

## Troubleshooting

### Common Issues

1. **TypeScript errors about missing packages**
   ```bash
   npm run build  # Build shared packages first
   ```

2. **Hot reload not working**
   ```bash
   npm run clean  # Clean build artifacts
   npm run dev    # Restart development
   ```

3. **Port conflicts**
   - Web app: http://localhost:3000
   - Admin: http://localhost:3001
   - Marketing: http://localhost:3002

### Development Tips

1. **Watch mode for packages**
   ```bash
   cd packages/ui && npm run dev  # Watch for changes
   ```

2. **Type checking**
   ```bash
   npm run type-check  # Check all packages
   ```

3. **Formatting**
   ```bash
   npm run format  # Format all code
   ```

## Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Turbo Documentation](https://turbo.build/repo/docs)
- [Monorepo Best Practices](https://monorepo.tools/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and type checking
4. Submit a pull request

## License

This project is for educational purposes to demonstrate monorepo architecture with Next.js. 