# CLAUDE.md — Visual Markdown Editor (React Edition)

## Commands

- **Development Servers**: `npm run dev` runs Vite HMR on port 5173 and the Express auth API on port 3000.
- **Authentication Database Setup**: `npm run auth:migrate` ensures the configured PostgreSQL database exists, then applies the Better Auth schema. Requires a private `.env` based on `.env.example`.
- **Production API**: `npm run start` starts the Express authentication API.
- **Production Build**: `npm run build`
- **Preview Build**: `npm run preview`

## Code Style Guidelines

- **React Functional Components**: Use functional components with hooks (`useState`, `useMemo`, `useRef`, `useContext`).
- **Styling**: Uses CSS files (`base.css`, `layout.css`, `theme.css`, `guide.css`, `auth.css`) imported in `main.jsx`. CSS custom properties drive the 6 themes (`.theme-violet`, `.theme-amber`, `.theme-ocean`, `.theme-forest`, `.theme-sunset`, `.theme-cyberpunk`).
- **State Management**: Theme state is managed globally via `ThemeContext` (`src/context/ThemeContext.jsx`) and persisted in `localStorage`.
- **Authentication**: Better Auth email/password setup is in `server/auth.js`; the Express handler is in `server/index.js`; the React client and account screen are in `src/lib/auth-client.js` and `src/components/Auth/AuthPage.jsx`.
- **Parsing**: Custom lightweight markdown parser located in `src/utils/markdown.js`.
- **PDF Export**: Handled via `html2pdf.js` wrapper utility in `src/utils/exportPdf.js`.
- **Naming Convention**: PascalCase for React components, camelCase for variables/hooks/utilities, kebab-case for CSS classes and files.
