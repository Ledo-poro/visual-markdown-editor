# Visual Markdown Editor (React Edition)

A modern, lightning-fast live markdown editor built with **React**, **Vite**, and **React Router**. Featuring 6 gorgeous dark color themes, quick-formatting toolbar, instant live preview, in-app guide, and styled PDF export.

---

## ✨ Features

- **Live Split-Panel Markdown Preview**: Type markdown on the left, watch it render in real time on the right.
- **Quick Formatting Toolbar**: One-click formatting for Headings (H1, H2), Bold, Italic, Bullet Lists, Blockquotes, and Code snippets.
- **6 Gorgeous Color Themes**: 
  - 🌙 **Violet** (Dark purple with golden accents)
  - ⭐ **Amber** (Warm gold tones)
  - 🌊 **Ocean** (Cool calming blues)
  - 🌿 **Forest** (Natural peaceful greens)
  - 🌅 **Sunset** (Warm energetic oranges and reds)
  - ⚡ **Cyberpunk** (Futuristic neon cyan & magenta)
- **Theme Persistence**: Your color theme preference is automatically saved in `localStorage`.
- **PDF Export**: Generate and download styled A4 PDFs of your rendered markdown instantly using `html2pdf.js`.
- **In-App Guide Modal & Standalone Guide Page**: Comprehensive syntax reference table and theme previews.
- **React Router Navigation**: Seamless transitions between Editor, Settings, and Guide views.
- **Email and Password Authentication**: Sign up, sign in, session persistence, and sign out with Better Auth and PostgreSQL.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.19+ or v22.12+)
- npm
- PostgreSQL

### Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL connection string. Set `BETTER_AUTH_SECRET` to a random secret of at least 32 characters. Keep `.env` private.

3. Create the configured PostgreSQL database if it is missing, then create the Better Auth tables:
   ```bash
   npm run auth:migrate
   ```
   The configured PostgreSQL role needs permission to create databases when the database does not already exist. Otherwise, create it with an admin role and rerun the command.

4. Start the API and Vite development servers:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173`. Visit `/auth` to create an account or sign in.

The Vite server proxies `/api/auth` to the Express API on port `3000`. For deployment, serve the frontend and route `/api/auth/*` to the Express server on the same origin. Set `BETTER_AUTH_URL` to the public auth server URL and `CLIENT_URL` to the frontend origin.

### Production Build

To build for production:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📂 Project Structure

```
visual-markdown-editor/
   .env.example
   index.html
   package.json
   server/auth.js
   server/ensure-database.js
   server/index.js
   vite.config.js
   src/App.jsx
   src/main.jsx
   src/lib/auth-client.js
   src/context/ThemeContext.jsx
   src/data/themes.js
   src/components/Auth/AuthPage.jsx
   src/components/Editor/EditorPanel.jsx
   src/components/Guide/GuideModal.jsx
   src/components/Guide/GuidePage.jsx
   src/components/Layout/Topbar.jsx
   src/components/Settings/SettingsPage.jsx
   src/utils/exportPdf.js
   src/utils/markdown.js
   src/styles/auth.css
   src/styles/base.css
   src/styles/guide.css
   src/styles/layout.css
   src/styles/theme.css
```

---

## 👥 Credits

Developed by **Waleed Khaled** (CODIMP TEAM).
