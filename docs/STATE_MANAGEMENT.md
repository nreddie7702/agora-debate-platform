# State Management (`AppContext`)

Because the platform simulates a real-time, highly interactive environment without a dedicated backend database, it relies on a sophisticated global state manager handled entirely in React.

## 1. The Power of `useReducer`

Found in `src/context/AppContext.tsx`, the primary engine is a `useReducer` function processing a massive `AppState` object. Note that this is purely *in-memory* state that initializes from `INITIAL_DEBATES` and `INITIAL_ARGUMENTS` in `lib/data.ts`.

### Key `AppState` Contents:
- `debates: Debate[]`
- `arguments: Record<string, Argument[]>`
- `leaderboard: LeaderboardUser[]`
- `currentUser: CurrentUser`
- UI State: `activeDebateId`, `activeCategory`, `searchQuery`, `theme`

## 2. Dispatch Actions

The application modifies state exclusively by dispatching strict actions mapping to specific workflows:

### Interactive Actions
- **`CAST_VOTE`**: Identifies user vote (for/against) for a debate, updates the current tally, and awards 10 gamification points to the user.
- **`LIKE_ARG`**: Increments an argument's like counter and awards the argument poster 5 points.
- **`SUBMIT_ARG`**: Constructs a new Argument object from user input, appends it to the debate tree, and yields 25 points.
- **`CREATE_DEBATE`**: Inserts a new user-hosted debate into the stream, yielding 50 gamification points.

### System Interval Actions (Simulation)
To achieve a "live" feel, periodic `useEffect` loops in `DebatePage.tsx` and `HomePage.tsx` dispatch actions automatically:
- **`TICK_VIEWER`**: Randomly alters the live viewer count of an active debate (+/- a few viewers).
- **`TICK_VOTES`**: Injects fake incoming votes periodically for live debates to simulate high traffic.
- **`TICK_TIMER`**: Decrements the `secsRemaining` counter every 1000ms.

## 3. Local Persistence

While core data (debates, arguments) is non-persistent and resets on a page refresh, basic user environment settings are saved via `localStorage`:
- **Auth Data (`agora_auth`)**: Mock login details tracking the `email` and `loggedIn` state. Read on app initialization to populate the `currentUser` object.
- **Theme (`agora_theme`)**: Storing whether the user prefers `light` or `dark` mode, allowing the layout to retain the preference smoothly.
