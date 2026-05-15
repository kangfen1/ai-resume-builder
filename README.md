# 🤖 AI Resume Builder

> Build professional resumes with AI — fill in your info, let AI optimize the content, preview with beautiful templates, and export to PDF.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase)](https://supabase.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)

---

## ✨ Features

- **📝 Step-by-step Editor** — Input personal info, work experience, education, skills, and projects in a structured multi-step form with auto-save
- **🤖 AI-Powered Optimization** — Leverage DeepSeek to polish job descriptions, generate professional summaries, and translate content between Chinese and English
- **🎨 Beautiful Templates** — Choose between Modern (clean & minimal) and Classic (professional & detailed) templates with real-time A4-ratio preview
- **📄 PDF Export** — One-click PDF download generated client-side via `@react-pdf/renderer`, no server required
- **🔐 User Accounts** — Email-based authentication via Supabase Auth, each user's resumes securely isolated via Row Level Security
- **📊 Dashboard** — Manage all your resumes in one place, create new ones or delete old ones

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/pnpm
- A [Supabase](https://supabase.com/) project (free tier works)
- A [DeepSeek](https://platform.deepseek.com/) API key (or any OpenAI-compatible API)

### 1. Clone and install

```bash
git clone https://github.com/kangfen1/ai-resume-builder.git
cd ai-resume-builder
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
DEEPSEEK_API_KEY=your_deepseek_api_key
```

### 3. Set up the database

Open your Supabase project's **SQL Editor** and run the migration in `supabase/migrations/001_create_resumes.sql`. This creates the `resumes` table with Row Level Security.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Tech Stack

| Layer | Choice |
|-------|--------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + [Shadcn/ui](https://ui.shadcn.com/) |
| **Database & Auth** | [Supabase](https://supabase.com/) (PostgreSQL + RLS) |
| **AI** | [DeepSeek API](https://platform.deepseek.com/) via OpenAI SDK |
| **PDF Export** | [@react-pdf/renderer](https://react-pdf.org/) |
| **Forms** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |

## 📁 Project Structure

```
src/
├── app/
│   ├── api/             # API routes (resumes CRUD, AI optimization)
│   ├── builder/         # Resume editor (multi-step form)
│   ├── dashboard/       # User dashboard
│   ├── login/           # Authentication pages
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Landing page
├── components/
│   ├── builder/         # Form step components
│   ├── preview/         # Resume preview (Modern / Classic templates)
│   ├── pdf/             # @react-pdf templates for export
│   ├── ui/              # Shadcn/ui components
│   └── theme-toggle.tsx
├── lib/
│   ├── supabase/        # Supabase client & server utils
│   ├── ai.ts            # DeepSeek API integration
│   ├── types.ts         # TypeScript type definitions
│   └── validations.ts   # Zod schemas
├── middleware.ts         # Auth middleware for route protection
└── styles/
    └── globals.css
```

## 🧭 Usage Walkthrough

1. **Register / Login** — Create an account via email
2. **Create Resume** — Click "New Resume" from the dashboard
3. **Fill Information** — Navigate through step-by-step tabs:
   - Personal Info → AI-generate your summary
   - Work Experience → AI-optimize each description
   - Education → Add your academic background
   - Skills → List technical & soft skills
   - Projects → Showcase key projects
4. **Preview** — See the A4-format live preview, switch between Modern & Classic templates
5. **Export PDF** — Download a pixel-perfect PDF of your resume

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## ☕ Support

If you find this project helpful, consider giving it a ⭐ on GitHub!
