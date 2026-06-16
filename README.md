# Notes

A personal writing app built with Next.js. The home page lists your notes (image on the left, title/date/description on the right). Each note opens to its own page. Use `/write` to publish new notes with images.

## Setup (one time)

### 1. Create a free Supabase project

1. Go to [https://supabase.com](https://supabase.com) and sign up (no credit card needed).
2. Click **New project**, pick a name and region, and wait for it to finish creating.

### 2. Run the database setup

1. In Supabase, open **SQL Editor** → **New query**.
2. Copy everything from `supabase/schema.sql` in this project and paste it in.
3. Click **Run**. You should see success messages.

This creates the `posts` table and a public `note-images` storage bucket for your pictures.

### 3. Copy your API keys

1. In Supabase, go to **Project Settings** (gear) → **API**.
2. Copy **Project URL** and **anon public** key.
3. Copy **service_role** key (keep this secret).

### 4. Configure environment variables

1. Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

2. Fill in your Supabase values and choose a write password:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
ADMIN_PASSWORD=your-secret-password
```

### 5. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Go to [http://localhost:3000/write](http://localhost:3000/write), enter your password, and publish your first note.

## Deploy (share with others)

1. Push this project to GitHub.
2. Import it on [Vercel](https://vercel.com).
3. Add the same four environment variables in Vercel → **Settings** → **Environment Variables**.
4. Deploy. Share your Vercel URL — visitors can read notes; only you can write at `/write`.

## Free tier limits

Supabase free tier includes **500 MB** database, **1 GB** image storage, and **5 GB/month** bandwidth — plenty for a personal notes site.
