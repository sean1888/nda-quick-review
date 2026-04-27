# NDA Quick Review - Project Configuration

## Project Overview
- **Name**: NDA Quick Review
- **Purpose**: AI-powered NDA (Non-Disclosure Agreement) analysis tool for freelancers and professionals
- **Core Value**: Spot hidden risks in NDA documents in seconds, without expensive lawyer fees
- **Target Users**: Freelancers, small business owners, independent contractors

## Tech Stack

| Category | Technology | Notes |
|----------|------------|-------|
| Framework | Next.js 16.2.4 (App Router) | ⚠️ Has breaking changes - read docs before coding |
| Language | TypeScript | Strict mode enabled |
| Database | Neon PostgreSQL (serverless) | WebSocket config required |
| ORM | Prisma 7.7.0 | Adapter pattern for Neon |
| Authentication | NextAuth.js v5 beta | JWT session strategy |
| AI | Anthropic Claude Sonnet 4-6 | Prompt caching enabled |
| Payment | Stripe, PayPal, Creem | Webhook idempotency required |
| Email | Resend | Transactional emails |
| Styling | Tailwind CSS 4 | - |
| UI | React 19.2.4 | - |
| Error Tracking | Sentry | Browser integration |
| Captcha | Cloudflare Turnstile | Anti-bot verification |

## Critical Architecture Notes

### Next.js Version Warning
```
⚠️ This is NOT the Next.js you know

This version (16.2.4) has breaking changes — APIs, conventions, and file 
structure may all differ from training data. 

BEFORE writing any code:
1. Read relevant guide in node_modules/next/dist/docs/
2. Heed deprecation notices
```

### Neon PostgreSQL Configuration
The project uses Neon's serverless PostgreSQL, requiring WebSocket setup:
```typescript
// src/lib/prisma.ts pattern
neonConfig.webSocketConstructor = ws;
const pool = new Pool({ connectionString });
const adapter = new PrismaNeon(pool);
```

### AI Analysis with Prompt Caching
The NDA analysis API uses Anthropic prompt caching to reduce costs (~90% on repeated requests):
```typescript
// Pattern in src/app/api/analyze/route.ts
system: [{ type: 'text', text: PROMPT, cache_control: { type: 'ephemeral' } }]
```

## Core Directory Structure

```
src/
├── app/                    # Next.js App Router pages & APIs
│   ├── api/                # API routes (auth, analyze, payments, webhooks)
│   ├── auth/               # Login/register pages
│   ├── dashboard/          # User dashboard
│   ├── upload/             # NDA upload page
│   ├── analyze/[id]/       # Analysis result display
│   └── payment/            # Payment pages
├── components/             # React UI components
│   ├── Navbar.tsx          # Navigation
│   ├── Hero.tsx            # Landing page hero
│   ├── Pricing.tsx         # Pricing section
│   ├── PayPalCheckout.tsx  # PayPal integration
│   ├── Providers.tsx       # NextAuth providers wrapper
│   └── TurnstileWidget.tsx # Cloudflare captcha
├── lib/                    # Core libraries
│   ├── auth.ts             # NextAuth configuration
│   ├── prisma.ts           # Prisma client (Neon adapter)
│   ├── resend.ts           # Email service
│   ├── sentry.ts           # Error tracking
│   └── turnstile.ts        # Captcha verification
prisma/
├── schema.prisma           # Database models
├── migrations/             # Migration history
```

## Database Models (Key Entities)

| Model | Purpose | Key Fields |
|-------|---------|------------|
| User | User accounts | email, password (hashed), OAuth accounts |
| Subscription | Recurring payments | stripe/paypal IDs, status, plan |
| Analysis | NDA analysis results | fileName, result (JSON) |
| Payment | One-time payments | amount, method, status |
| WebhookLog | Idempotency protection | provider, eventId (unique) |

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint checks |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:push` | Push schema changes (no migration) |
| `npm run db:generate` | Generate Prisma client |

## Development Standards

### Code Style
- TypeScript strict mode
- Path alias: `@/*` maps to `./src/*`
- ESLint with next config
- Component files: PascalCase (`Hero.tsx`)
- Lib/utility files: camelCase (`auth.ts`, `prisma.ts`)

### API Standards
- All API routes use `auth()` for session validation
- Return `NextResponse.json()` with proper HTTP status codes
- File upload: PDF only, max 5MB
- Payment webhooks: Must check WebhookLog for idempotency

### Authentication Flow
- Session strategy: JWT (not database sessions)
- Providers: Google OAuth, GitHub OAuth, Credentials (email/password)
- Password hashing: bcryptjs
- Protected routes: Check `session?.user?.id` before proceeding

### Database Operations
- Always use Prisma client from `@/lib/prisma`
- Cascade deletion configured on relations
- Queries should aggregate data where possible (avoid N+1)

### AI Integration
- Model: `claude-sonnet-4-6`
- Max tokens: 16000 for NDA analysis
- Use prompt caching for system prompts
- Document input: base64 encoded PDF

## Modification Guidelines

### Before Modifying These Files, Read First:
1. **`node_modules/next/dist/docs/`** - Read relevant guide before any Next.js code changes
2. **`prisma/schema.prisma`** - Understand models before adding new features
3. **`src/lib/auth.ts`** - Understand session flow before auth changes
4. **`src/lib/prisma.ts`** - Understand Neon adapter pattern before DB changes
5. **`src/app/api/analyze/route.ts`** - Understand AI integration pattern

### Payment Integration Notes
- Stripe: checkout session + webhook handler
- PayPal: client-side checkout + webhook handler
- Creem: alternative payment provider
- All webhooks must log to WebhookLog for idempotency

### Error Handling Pattern
```typescript
// Standard API error response pattern
return NextResponse.json({ error: 'Message' }, { status: 400 });
```

## Known Issues & Considerations

### In Progress / Needs Attention
1. PayPal webhook handler - Backend needs verification
2. Subscription management - Cancel/upgrade flows incomplete
3. Free trial logic - First analysis free needs verification
4. Testing - No test files present (待添加)
5. Mobile responsiveness - Needs testing

### Environment Dependencies
- Requires WebSocket library (`ws`) for Neon connection
- ANTHROPIC_API_KEY required for analysis feature
- Multiple OAuth credentials needed

## Output Style Requirements

When Claude works on this project:
1. **Always check Next.js docs first** - Read `node_modules/next/dist/docs/` before suggesting API changes
2. **Use TypeScript types** - Avoid `any`, use proper types
3. **Follow existing patterns** - Check similar files before creating new ones
4. **Keep responses concise** - No verbose explanations unless asked
5. **Reference file locations** - Use `file_path:line_number` format when citing code
6. **Validate assumptions** - Don't assume features work; check the actual implementation

---
**Last Updated**: 2026-04-23