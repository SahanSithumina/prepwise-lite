# PrepWise AI — Smart Study Planner

An AI-powered study planner built with Next.js, Tailwind CSS, Supabase, and Groq. Enter a subject, topics, and exam date, and PrepWise generates a day-by-day study schedule you can save and revisit.

## Tech stack

- **Next.js 14** (App Router) — frontend, routing, API routes
- **Tailwind CSS** — styling
- **Supabase** — Postgres database for saved plans
- **Groq API** (Llama 3.3 70B) — AI plan generation
- **Vercel** — deployment

## Project structure

```
prepwise-lite/
├── app/
│   ├── page.tsx              # Home page (form + generated plan)
│   ├── layout.tsx            # Root layout, fonts, navbar
│   ├── globals.css
│   ├── plans/
│   │   └── page.tsx          # Saved plans page
│   └── api/
│       └── generate/
│           └── route.ts      # Calls Groq, returns the AI-generated plan
├── components/
│   ├── Navbar.tsx
│   ├── StudyForm.tsx         # Form, validation, save-to-Supabase logic
│   └── PlanCard.tsx          # Saved plan card with delete + expand
├── lib/
│   └── supabase.ts           # Supabase client + StudyPlan type
├── supabase/
│   └── schema.sql            # Table + RLS policies to run in Supabase
├── .env.local.example
└── package.json
```

## 1. Install dependencies

```bash
npm install
```

## 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → paste the contents of `supabase/schema.sql` → run it. This creates the `study_plans` table and the row-level security policies the app needs.
3. Go to **Project Settings → API** and copy your **Project URL** and **anon public key**.

## 3. Get a Groq API key

Create a free key at [console.groq.com](https://console.groq.com/keys).

## 4. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in the three values:

```
GROQ_API_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## 5. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 6. Deploy to Vercel

1. Push this project to a GitHub repo.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Add the same three environment variables in the Vercel project settings (**Settings → Environment Variables**).
4. Deploy.

## Features

- Subject / topics / exam-date form with inline validation
- AI-generated, day-by-day study schedule (Groq + Llama 3.3 70B)
- Save generated plans to Supabase
- View all saved plans, expand to read the full schedule
- Delete saved plans
- Loading and error states throughout (form submission, AI call, save, delete, fetch)

## Notes on the Groq model

The route uses `llama-3.3-70b-versatile`. If that model is ever retired or renamed on Groq's end, swap the `model` value in `app/api/generate/route.ts` for whatever current model you'd like from your [Groq console](https://console.groq.com/docs/models).
