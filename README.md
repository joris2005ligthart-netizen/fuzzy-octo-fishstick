# Choconnect - Premium Chocolade Geschenken

Een moderne Next.js 14 applicatie voor Choconnect, een premium B2B chocolade geschenken service.

## Projectstatus

**Fase:** Initialisatie voltooid
**Versie:** 0.1.0

Dit project is geïnitialiseerd met alle benodigde configuraties en is klaar voor ontwikkeling.

## Aan de slag

### Vereisten

- Node.js 18+
- npm of yarn

### Installatie

```bash
# Installeer dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Taal:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Animaties:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## Project Structuur

```
choconnect-web/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   │   └── ui/          # Base UI components
│   ├── lib/             # Utility functions
│   └── styles/          # Global styles
├── public/              # Static assets
└── website_structure_Opus4.1/  # Planning documents
```

## Beschikbare Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
npm run format       # Format code with Prettier
npm run test         # Run Jest tests
```

## Configuratie

Alle configuratiebestanden zijn aanwezig:

- ✅ `tsconfig.json` - TypeScript configuratie met strict mode
- ✅ `tailwind.config.ts` - Tailwind met Choconnect brand colors
- ✅ `.eslintrc.json` - ESLint regels
- ✅ `.prettierrc.json` - Prettier configuratie
- ✅ `next.config.js` - Next.js met security headers
- ✅ `.env.local` - Environment variabelen template

## Brand Colors

### Chocolate
- 50: #faf5f0
- 500: #b86841 (primary)
- 900: #552f27

### Amber
- 50: #fffbeb
- 600: #d97706 (CTA)
- 900: #78350f

## Volgende Stappen

Volg de `30-day-roadmap.md` in de `website_structure_Opus4.1/` directory voor gestructureerde ontwikkeling.

### Week 1: Foundation
- [ ] Setup base UI components
- [ ] Create layout components
- [ ] Implement design system

### Week 2: Core Pages
- [ ] Home page
- [ ] Products page
- [ ] About page
- [ ] Contact page

Zie de volledige roadmap voor meer details.

## Documentatie

Alle planning documentatie is beschikbaar in `website_structure_Opus4.1/`:
- `choconnect-rebuild-plan.md` - Volledige architectuur
- `choconnect-quick-start.md` - Setup instructies
- `config-files.md` - Configuratie details
- `30-day-roadmap.md` - Development timeline

## Environment Variables

Kopieer `.env.local` en pas de waarden aan voor jouw omgeving:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTACT_EMAIL=info@choconnect.nl
# Zie .env.local voor alle variabelen
```

## Deployment

Het project is geoptimaliseerd voor deployment op Vercel:

```bash
npm run build  # Test production build
# Deploy via Vercel CLI of GitHub integration
```

## License

Proprietary - Choconnect
