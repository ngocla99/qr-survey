# 📊 QR Survey Application

A web application for creating surveys with QR code access and real-time statistics dashboard. Built with Next.js 15, Tailwind CSS 4, Supabase, and RetroUI.

## ✨ Features

- 📝 **Easy Survey Builder** - Create surveys with single choice, multiple choice, and text questions
- 📱 **QR Code Generation** - Instantly generate QR codes for easy survey sharing
- 📊 **Real-time Statistics** - Live dashboard with Recharts visualizations
- 🎨 **Neobrutalist Design** - RetroUI components with green theme
- 🚀 **No Authentication** - Simple, public survey creation
- ⚡ **Live Updates** - Supabase real-time subscriptions for instant stat updates

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4
- **UI Components:** RetroUI (shadcn-based)
- **Database:** Supabase (PostgreSQL)
- **Real-time:** Supabase Subscriptions
- **Charts:** Recharts
- **QR Codes:** react-qr-code
- **Deployment:** Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- A Supabase account

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the migration from `supabase-schema.sql`
3. Get your project URL and anon key from Settings > API
4. Enable real-time for `responses` and `answers` tables in Database > Replication

### 3. Configure Environment Variables

Edit `.env.local` and fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app!

## 🎯 User Flows

### Create a Survey

1. Click "Create Survey" on homepage
2. Add title, description, and questions
3. Choose question types (single choice, multiple choice, or text)
4. Submit and receive admin key, QR code, and management links

### Take a Survey

1. Scan QR code or visit survey link
2. Answer all questions
3. Submit and see thank you message

### View Statistics

1. Go to stats page with your admin key
2. See total responses and real-time charts
3. Watch live updates as responses come in

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables (Supabase URL, Anon Key, Base URL)
4. Deploy!

---

Built with ❤️ using Next.js, Supabase, and RetroUI
