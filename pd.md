# Project Documentation

## Overview
This frontend application is built with **React** and powered by **Vite**. It provides an interface for three distinct user roles:

1. **Buyers** – Can browse products, manage a cart, checkout, and view order history.
2. **Farmers** – Can list products, manage their inventory and view orders placed by buyers.
3. **Admins** – Have access to an administrative dashboard for managing users, orders, products, and system-wide settings.

The app features public marketing pages, authentication flows, and role-based access control using dedicated layouts and protected routes. It utilizes Tailwind CSS for styling and a lightweight fake API for demonstration.

---

## Tech Stack
- **React** (v18+)
- **Vite** as the build tool and development server
- **Tailwind CSS** for utility-first styling
- **PostCSS** for processing Tailwind directives
- **React Router DOM** for client-side routing
- **Context API** for global state (auth and store)
- **ESLint/Prettier** (optional) for linting and formatting
- **Node.js/npm** for package management

---

## Directory Layout & Responsibilities
```
src/
├── components/       # Reusable presentational widgets
├── context/          # Global state providers (Auth, Store)
├── layouts/          # Page wrappers (Main, Dashboard, Protected)
├── pages/            # Route-driven views organized by role
│   ├── admin/        # Admin dashboards and management pages
│   ├── buyer/        # Buyer flows (cart, checkout, orders)
│   ├── farmer/       # Farmer product/order management
│   └── public/       # Landing, marketplace, product details
├── services/         # API clients or fake backend logic
└── utils/            # Utility functions (currency formatting, etc.)
```

### Important files
- **`src/index.css`** – Tailwind base imports and custom styles
- **`src/main.jsx`** – Application entry point, renders `<App />` and wraps with providers
- **`src/App.jsx`** – Sets up routing structure
- **`vite.config.js`** – Vite configuration (aliasing, plugins)

---

## Routing & Navigation
The routing tree is defined inside `App.jsx`. Each user type has a dedicated dashboard layout (`DashboardLayout.jsx`) that handles navigation links and nested routes. Public-facing routes are wrapped by `MainLayout.jsx`. The `ProtectedRoute.jsx` component inspects the current auth state and role, redirecting unauthorized users to `/auth/login`.

#### Example
```jsx
<Routes>
  <Route path="/" element={<MainLayout><Landing /></MainLayout>} />
  <Route path="/auth/*" element={<MainLayout><AuthRoutes /></MainLayout>} />
  <Route path="/buyer" element={<ProtectedRoute role="buyer"><DashboardLayout /></ProtectedRoute>}>
    <Route index element={<BuyerDashboard />} />
    <!-- more buyer subroutes -->
  </Route>
  <!-- similar for /farmer and /admin -->
</Routes>
```

---

## State Management
Two primary contexts provide global state:

1. **AuthContext** – Holds the current user object, login/logout functions, and role checks. Stored in `src/context/AuthContext.jsx`.
2. **StoreContext** – Used for client-side cart state and other transient data. Located in `src/context/StoreContext.jsx`.

Both contexts wrap the app in `main.jsx`.

---

## Styling Guidelines
- Use Tailwind utility classes in JSX for quick styling.
- For complex or repeated patterns, extract components or use `@apply` in CSS.
- Maintain responsive design using Tailwind's breakpoint utilities (e.g., `md:`, `lg:`).

---

## Services & Data
Currently uses a `fakeApi.js` under `src/services` to simulate async API calls. To integrate a real backend:
1. Replace or expand service functions with `fetch`/`axios` calls to your server.
2. Adjust context providers to handle real authentication tokens and error cases.

---

## Environment Variables
- `.env` files at project root can be used by Vite (e.g., `VITE_API_URL`).
- Prefix variables with `VITE_` to expose them to client-side code.

---

## Development Workflow
1. **Install dependencies**: `npm install` or `yarn`
2. **Start dev server**: `npm run dev` (http://localhost:5173 by default)
3. **Lint/format** (if configured): `npm run lint`, `npm run format`
4. **Build**: `npm run build` produces production assets in `dist/`
5. **Preview**: `npm run preview` serves the build locally.

Hot module replacement (HMR) is enabled for fast iteration.

---

## Testing Strategy
No automated tests are present yet. Recommended approaches:
- **Unit tests** for context logic and utility functions using Jest or Vitest.
- **Component tests** with React Testing Library ensuring UI renders based on props and context.
- **E2E tests** with Playwright or Cypress for critical user flows (login, checkout).

---

## Deployment
Deploy the `dist/` directory to any static host:
- Vercel, Netlify, GitHub Pages, or a custom server (e.g., Express). 
- Configure redirects for client-side routing (fallback to `index.html`).

Example `netlify.toml` snippet:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Contribution Guidelines
1. **Branching**: Create feature branches off `main`.
2. **Code style**: Mirror the existing ES6+ patterns; prefer function components and hooks.
3. **UI components**: Keep them presentational and stateless; pass data via props.
4. **Pages**: Should be thin; let components handle layout details.
5. **Context**: Update carefully; avoid prop drilling by exposing necessary values.
6. **Documentation**: Add or update docs when introducing new features.

---

## FAQ / Troubleshooting
- **Dev server not starting?** Ensure Node version >= 16 and run `npm ci`.
- **Tailwind styles not showing?** Check that `index.css` imports `@tailwind base;`, `@tailwind components;`, and `@tailwind utilities;` and that `tailwind.config.js` includes the correct `content` paths.
- **Auth issues?** Inspect `localStorage` and the `AuthContext` provider.

---

## License
Specify the project license (e.g., MIT) here. Update `LICENSE` file accordingly.

---

## Contact
For questions or support, reach out to the original author or project maintainer at `support@example.com` (replace with real email).

