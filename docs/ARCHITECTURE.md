# Agora Architecture

The Agora Debate Platform exists as two distinct directories within the main repository:

1. **`agora/` (Legacy HTML/Vanilla JS)**
   - Serves as the initial proof-of-concept/prototype. Contains pure HTML, CSS, and basic DOM-manipulation JavaScript.
2. **`agora-next/` (Modern Application)**
   - The fully functioning Next.js 16+ application leveraging React 19 and Tailwind CSS v4.

This document describes the architecture of **`agora-next`**.

---

## 1. Directory Strategy

The source files (`src/`) are broken down to enforce a strict separation of concerns among Routing, Components, State, and Utilities/Data.

```
src/
├── app/              # Next.js App Router endpoints & Layouts
├── components/       # Reusable React components grouped by functionality
├── context/          # React Context API for global state management
└── lib/              # Utilities, Types, and Mock Data layers
```

---

## 2. Next.js Routing (`src/app/`)

The platform utilizes the Next.js **App Router** (`app/` directory).

### Root Level
- **`layout.tsx`**: The main root layout injecting the `AppProvider` (for context) and the `.geist` fonts across the entire application domain.
- **`page.tsx`**: Maps to the Root route (`/`). Renders the internal `HomePage` component.
- **`globals.css`**: The central stylesheet defining custom CSS variables, the design system color palette, Tailwind inclusion (`@import "tailwindcss"`), and basic CSS utility classes like `.btn` and `.card`.

### Auth Route Group (`(auth)`)
The authentication routes are grouped under an `(auth)` folder. The parenthesis syntax means it does not affect the URL path but allows grouping them to share a specific layout:
- **`/(auth)/layout.tsx`**: A minimal centered layout without the heavy main navigation header, optimizing focus for signup/login.
- **`/login/page.tsx`**: Renders the `LoginPage` component. Path: `/login`
- **`/signup/page.tsx`**: Renders the `SignupPage` component. Path: `/signup`

---

## 3. The Styling Strategy

The project adopts **Tailwind CSS v4** coupled with standard CSS variables.

**Hybrid Approach**:
Instead of relying exclusively on inline Tailwind classes for every element, `globals.css` declares reusable component classes (e.g., `.btn`, `.btn-primary`, `.card`, `.tag`). This prevents heavily nested and repeated inline strings inside React components, combining the utility power of Tailwind with structured BEM-like CSS rules where it makes sense.

**Dynamic Theming**:
A `data-theme` attribute on the base HTML tag toggles the CSS variables (e.g., `--bg`, `--paper`, `--ink`). This allows for instantaneous light and dark mode toggling handled seamlessly via `var(--...)` without relying heavily on Tailwind's explicit `dark:` classes everywhere.

---

## 4. AI Readiness

The Next.js application has `@google/genai` installed via `package.json`. While fully functioning as a local application currently, the setup is provisioned for future capabilities such as:
1. Auto-summarizing debates (using Gemini).
2. Generating real-time automated counterarguments using AI endpoints inside API routers.
3. Classifying sentiment and strength of arguments.
