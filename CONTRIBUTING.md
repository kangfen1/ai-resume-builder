# Contributing to AI Resume Builder

Thank you for considering contributing! Here's how to get started.

## 🐛 Bug Reports & Feature Requests

Open an issue on GitHub with a clear description. For bugs, include:
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment info (OS, browser, Node version)

## 🛠️ Development

```bash
# Clone and install
git clone https://github.com/kangfen1/ai-resume-builder.git
cd ai-resume-builder
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your Supabase and DeepSeek credentials

# Run dev server
npm run dev
```

### Code Style

- TypeScript strict mode is enabled
- Run `npm run lint` before committing
- Use meaningful names — avoid abbreviations
- Follow existing patterns in the codebase

### Pull Request Process

1. Fork the repo and create a branch: `git checkout -b feature/my-feature`
2. Make your changes and commit with clear messages
3. Ensure the app builds: `npm run build`
4. Push and open a PR against `main`
5. Keep PRs focused — one feature/fix per PR

## 📐 Architecture Notes

- **Resume data** is stored as JSONB in Supabase — no schema migration needed for field changes
- **AI calls** go through `/api/ai` server route to keep API keys safe
- **PDF templates** mirror the preview templates closely, but use `@react-pdf` primitives instead of HTML/CSS
- **Auth middleware** in `src/middleware.ts` protects builder and dashboard routes

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.
