# 🔥 Supaflare

**Your free, personal SaaS infrastructure — fork, configure, deploy.**

Supaflare is a monorepo starter kit that gives you a fully functional personal app with AI-powered Telegram bot, web dashboard, and edge computing — all running on free tiers, forever.

Built on **Supabase** (database, auth, edge functions, cron) + **Cloudflare** (Pages, Workers) + **Telegram** (conversational UI) + **AI provider of your choice**.

## Why?

Most starter kits assume you're building for thousands of users. But what if you just need a personal tool — a budget tracker, a journal, a habit app, a personal assistant?

For a single-user app:

- **Security is simple**: one Supabase project + RLS restricted to your `auth.uid()` = done.
- **Cost is zero**: Supabase free tier (500MB db, 500K edge function invocations) + Cloudflare free tier (unlimited static hosting, 100K worker requests/day) = $0/month.
- **Telegram is your UI**: no need to build a mobile app. Chat with your bot, and use the web dashboard when you need richer views.

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Telegram   │────▶│  Supabase Edge   │────▶│  Supabase DB    │
│  Bot        │◀────│  Functions       │◀────│  (Postgres+RLS) │
└─────────────┘     └──────┬───────────┘     └─────────────────┘
                           │                          ▲
                           │ AI Provider API          │
                           ▼                          │
                    ┌──────────────┐          ┌───────┴───────┐
                    │  OpenAI /    │          │  Cloudflare   │
                    │  Anthropic / │          │  Pages (Web)  │
                    │  OpenRouter  │          └───────────────┘
                    └──────────────┘
                                              ┌───────────────┐
                                              │  Cloudflare   │
                                              │  Workers      │
                                              └───────────────┘
```

## Repo Structure

```
supaflare/
├── apps/
│   ├── web/                 # Main web app (Cloudflare Pages)
│   │   ├── src/
│   │   ├── public/
│   │   └── package.json
│   ├── storybook/           # Component playground [TBC]
│   │   └── ...
│   └── workers/             # Cloudflare Workers [TBC]
│       ├── src/
│       └── wrangler.toml
├── packages/
│   ├── shared/              # Shared types, utils, constants
│   │   ├── src/
│   │   │   ├── types/       # DB types (generated from Supabase)
│   │   │   ├── ai/          # AI provider abstraction
│   │   │   └── utils/
│   │   └── package.json
│   ├── ui/                  # shadcn components [TBC]
│   │   └── ...
│   └── tsconfig/            # Shared TS configs
│       └── ...
├── supabase/
│   ├── functions/
│   │   ├── telegram-webhook/ # Telegram bot handler
│   │   ├── ai-chat/          # AI completion proxy
│   │   └── _shared/          # Shared function utils
│   ├── migrations/           # SQL migrations
│   ├── seed.sql              # Initial data
│   └── config.toml
├── .devcontainer/
│   ├── devcontainer.json
│   └── Dockerfile
├── .github/
│   └── workflows/
│       ├── deploy-web.yml
│       ├── deploy-supabase.yml
│       └── deploy-workers.yml
├── turbo.json
├── package.json
└── README.md
```

## How It Works

### 1. Telegram Bot → Supabase Edge Function → AI

Your Telegram bot sends messages to a Supabase Edge Function webhook. The function:

1. Validates the message is from your Telegram user ID (single-user security)
2. Loads conversation history from the database
3. Sends the conversation to your configured AI provider
4. Stores the response and sends it back via Telegram

### 2. Web Dashboard → Supabase

The web app (hosted on Cloudflare Pages) connects directly to Supabase via the JS client. Auth is handled by Supabase Auth (magic link or OAuth). RLS policies ensure you only see your own data.

### 3. AI Provider (Bring Your Own Key)

Set one env variable pair and you're connected:

```bash
AI_PROVIDER=openai          # openai | anthropic | google | openrouter
AI_API_KEY=sk-...           # Your API key
AI_MODEL=gpt-4o-mini        # Optional: override default model
```

Using **OpenRouter**? One key gives you access to Claude, GPT-4, Gemini, Llama, and more.

## Getting Started

### Prerequisites

- A [Supabase](https://supabase.com) account (free)
- A [Cloudflare](https://cloudflare.com) account (free)
- A Telegram bot (create one via [@BotFather](https://t.me/botfather))
- An AI provider API key (OpenAI, Anthropic, Google, or OpenRouter)

### Option A: Fork & Deploy (Recommended)

1. **Fork this repo**
2. **Set GitHub Secrets:**

   | Secret                    | Where to get it                          |
   | ------------------------- | ---------------------------------------- |
   | `SUPABASE_PROJECT_ID`     | Supabase Dashboard → Settings → General  |
   | `SUPABASE_DB_PASSWORD`    | Set during project creation              |
   | `SUPABASE_ACCESS_TOKEN`   | Supabase Dashboard → Access Tokens       |
   | `CLOUDFLARE_API_TOKEN`    | Cloudflare Dashboard → API Tokens        |
   | `CLOUDFLARE_ACCOUNT_ID`   | Cloudflare Dashboard → Overview          |
   | `TELEGRAM_BOT_TOKEN`      | @BotFather on Telegram                   |
   | `TELEGRAM_OWNER_ID`       | Send `/start` to @userinfobot            |
   | `FUNCTION_SECRET`         | Generate a random string                 |
   | `AI_PROVIDER`             | `openai` / `anthropic` / `openrouter`    |
   | `AI_API_KEY`              | Your provider's dashboard                |

3. **Push to `main`** — GitHub Actions deploys everything.

### Option B: Local Development

```bash
# Clone
git clone https://github.com/lcandea/supaflare.git
cd supaflare

# Open in devcontainer (VS Code / GitHub Codespaces)
# Everything is pre-configured: Supabase CLI, Node, Deno, Wrangler

# Install dependencies
pnpm install

# Set up environment
cp .env.example .env
# Fill in your secrets

# Start local Supabase
supabase start

# Run migrations
supabase db push

# Start dev servers
turbo dev
```

## Milestones

### 🟢 MVP — "It Works"

The minimum to have a useful, deployable personal tool.

- [x] **Devcontainer**: Fully configured with Supabase CLI, Node 20, pnpm, Deno, Wrangler
- [x] **Turborepo**: Working build/dev pipeline across all apps and packages
- [ ] **Supabase project**:
  - [ ] Initial DB schema (users, conversations, messages)
  - [ ] RLS policies (single-user lockdown)
  - [x] Edge Function: Telegram webhook handler
  - [ ] Edge Function: AI chat proxy (multi-provider)
  - [x] Telegram bot: receive message → AI response → reply
- [ ] **Shared package**: AI provider abstraction, DB types, Telegram types
- [ ] **Web app**: Basic "hello world" deployed to Cloudflare Pages
  - [ ] Supabase Auth (magic link)
  - [ ] Simple page showing conversation history
- [ ] **Documentation**: Setup guide with screenshots

### 🟡 Post-MVP — "It's Useful"

- [ ] **CI/CD**: GitHub Actions for all deployments
  - [ ] Deploy Supabase migrations + edge functions on push
  - [ ] Deploy web app to Cloudflare Pages on push
  - [ ] Branch-based preview environments
- [ ] **Telegram enhancements**:
  - [ ] Command system (`/ask`, `/note`, `/remind`)
  - [ ] Inline keyboards for quick actions
  - [ ] Voice message transcription (Whisper API)
- [ ] **Web dashboard**:
  - [ ] Chat interface (view and continue conversations)
  - [ ] Settings page (switch AI provider, manage bot)
- [ ] **Supabase Cron**: Scheduled tasks (daily summaries, reminders)
- [ ] **Cloudflare Workers**: At least one useful worker example

### 🔵 Nice to Have — "It's Polished"

- [ ] **UI components**: shadcn/ui library with Storybook
- [ ] **Multiple bot personas / system prompts** configurable from web
- [ ] **RAG**: Upload documents, embed with pgvector, query via Telegram
- [ ] **Supabase Realtime**: Live updates on web dashboard
- [ ] **PWA**: Installable web app
- [ ] **One-click deploy button** (like Vercel/Netlify deploy buttons)
- [ ] **`npx create-supaflare`** CLI scaffolding tool

## Tech Stack

| Layer         | Technology              | Free Tier                              |
| ------------- | ----------------------- | -------------------------------------- |
| Database      | Supabase (Postgres)     | 500 MB, unlimited API requests         |
| Auth          | Supabase Auth           | 50,000 MAU                             |
| Backend       | Supabase Edge Functions | 500K invocations/month                 |
| Cron          | Supabase Cron (pg_cron) | Included                               |
| Frontend      | Cloudflare Pages        | Unlimited sites, unlimited bandwidth   |
| Edge Compute  | Cloudflare Workers      | 100K requests/day                      |
| Chat UI       | Telegram Bot API        | Free                                   |
| AI            | BYOK (any provider)     | Depends on provider                    |
| Monorepo      | Turborepo               | Free                                   |
| CI/CD         | GitHub Actions          | 2,000 min/month (free tier)            |

## Shared Package Compatibility

The `packages/shared` module works across all three runtimes:

| Runtime                  | Module System | Notes                              |
| ------------------------ | ------------- | ---------------------------------- |
| Web app (Vite/Next)      | ESM           | Standard bundling                  |
| Supabase Edge Functions  | ESM (Deno)    | No Node-specific APIs              |
| Cloudflare Workers       | ESM           | No Node-specific APIs              |

**Rule**: Keep shared packages as pure TypeScript with no `node:` imports, no `fs`, no `path`. Stick to web-standard APIs (`fetch`, `crypto`, `URL`, etc.) and it works everywhere.

## Security Model

Since this is a **single-user** app, security is radically simplified. No `user_id` columns, no ownership checks — just one rule: **only authenticated users can access data**.

### Setup (one-time)

1. Create your Supabase project
2. Create your user account (via Auth → Users or the web app)
3. **Disable sign-ups** (Auth → Settings → Toggle off "Enable sign-ups")

That's it. You're the only user that will ever exist.

### RLS Policies

```sql
-- Every table gets this. That's the whole security model.
ALTER TABLE your_table ENABLE ROW LEVEL SECURITY;

CREATE POLICY "authenticated_only" ON your_table
  FOR ALL
  USING (auth.role() = 'authenticated');
```

No `user_id` foreign keys needed. No ownership checks. If you're authenticated, you're the owner — because you're the only user.

### Additional layers

- **Telegram webhook** validates `TELEGRAM_USER_ID` — only your messages are processed
- **Supabase Auth** with sign-ups disabled — no one else can create an account
- **API keys** stored as GitHub Secrets / Supabase Vault — never in code
- **Edge Functions** use Supabase service role key server-side only

## Contributing

This is designed as a **fork-and-customize** project. But if you find bugs or want to improve the base template, PRs are welcome!

## License

MIT — do whatever you want with it.
