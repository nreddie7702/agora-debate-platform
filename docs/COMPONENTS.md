# UI Components

The `agora-next` application adheres to a modular component architecture.

## 1. Directory Structure

1. **`src/components/ui.tsx`**
   - The master file for small, reusable "Atom" level components.
2. **`src/components/Header.tsx`** & **`DebateCard.tsx`**
   - Molecule level components used directly inside pages.
3. **`src/components/auth/`**
   - Components specifically tailored for the authentication UI (`AuthCard`, `AuthInput`, `SocialButtons`, `PasswordStrength`).
4. **`src/components/pages/`**
   - Full-page composite templates injected into the App Router `page.tsx` files. Separating page logic into `components/pages` allows for easy conditional rendering (e.g., rendering the Active Page using state instead of browser routing in specific contexts).

---

## 2. Core UI Atoms (`ui.tsx`)

- `<Avatar />`: Renders a circular user avatar with fallback initials and a background color defined heavily by gamification.
- `<Tag />`: Small taxonomy and status badging (`LIVE`, `FOR`, `AGAINST`, `GOLD`).
- `<VoteBar />`: A horizontal progress bar reflecting the calculated percentage of For/Against votes in a debate.
- `<StrengthDots />`: A five-dot horizontal visual indicator mapping to argument logic strength arrays.
- `<Modal /> & <Toast />`: Floating interactive DOM layers. `showToast(msg)` is exported as a functional global for imperative notification calls.

---

## 3. High-Level Page Composites

### `HomePage.tsx`
Renders the primary landing experience. Injects a hero banner, the leaderboard ticker, and a curated list of featured `DebateCard` units.

### `DebatePage.tsx`
The most complex template. Features:
1. Active real-time countdown timer.
2. The core vote actions calling `dispatch({ type: 'CAST_VOTE' })`.
3. An argument feed filterable by side (`FOR`, `AGAINST`) and sortable via popularity.
4. Auto-scrolling, simulated Live Chat/Feed events (randomly populated usernames taking actions) simulating a WebSocket connection.

### `Header.tsx`
Handles main site navigation pushing to `onNavigate(page)`. Includes a state-managed Notification Bell component (`<NotifPanel />`) that loops through unread messages mapping from the User Data Context.
