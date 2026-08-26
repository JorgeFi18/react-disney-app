# Disney Characters App

A React app that displays a catalog of Disney characters using the [Disney API](https://api.disneyapi.dev/character).

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **React Router** — config-based routing with `createBrowserRouter`
- **Styled Components** — component-scoped styles (`.styles.ts` files)
- **TanStack React Query** — server state, caching, and fetching
- **Zustand** — client state (pagination params)
- **Axios** — HTTP client

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── api/
│   ├── disneyApi.ts        # Axios instance and fetch helpers
│   └── characterKeys.ts    # React Query key factory
├── components/
│   ├── CharacterCard.tsx
│   └── CharacterCard.styles.ts
├── hooks/
│   └── useCharacters.ts    # React Query hook for character list
├── lib/
│   └── queryClient.ts      # Shared QueryClient config
├── pages/
│   ├── CharacterCatalog.tsx
│   └── CharacterCatalog.styles.ts
├── providers/
│   └── QueryProvider.tsx   # QueryClientProvider wrapper
├── router/
│   ├── AppRouter.tsx       # createBrowserRouter + RouterProvider
│   └── routes.tsx          # Route config
├── store/
│   └── useCharacterStore.ts # Zustand store (page, pageSize)
├── styles/
│   └── GlobalStyles.ts     # Global styled-components styles
└── types/
    └── character.ts        # API response types
```

## Architecture

### Data flow

1. **Zustand** holds client-side params (`page`, `pageSize`).
2. **`useCharacters`** reads those params and triggers a React Query fetch.
3. **Axios** calls the Disney API.
4. **React Query** handles caching, loading, and error states.
5. **`CharacterCatalog`** renders the grid of `CharacterCard` components.

### Routing

Routes are defined as a config array in `src/router/routes.tsx` and passed to `createBrowserRouter`:

```tsx
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <CharacterCatalog />,
  },
]
```

Add new routes by extending this array.

### Styling

- Global styles live in `src/styles/GlobalStyles.ts`.
- Each component/page keeps its styled-components in a co-located `*.styles.ts` file.

## API

Base URL: `https://api.disneyapi.dev`

Current endpoint:

```
GET /character?page=1&pageSize=20
```

Example response shape:

```json
{
  "info": {
    "count": 50,
    "totalPages": 197,
    "previousPage": null,
    "nextPage": "http://api.disneyapi.dev/character?page=2&pageSize=50"
  },
  "data": [
    {
      "_id": 112,
      "name": "Achilles",
      "imageUrl": "https://static.wikia.nocookie.net/disney/images/6/67/HATS_Achilles.png",
      "films": ["Hercules (film)"],
      "tvShows": ["Hercules (TV series)"],
      "videoGames": ["Kingdom Hearts III"]
    }
  ]
}
```

## Current features

- Character catalog grid (20 characters per page)
- Loading and error states
- Responsive card layout
