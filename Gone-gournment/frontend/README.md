# Gone Gourment Frontend

React + Vite + TypeScript UI for browsing unavailable restaurant items by brand and city.

## Features
- Brand and city cascading dropdowns (fetched from backend)
- Fetch unavailable items by brand + city
- Search/filter (client-side) across item name, code, reason, and location
- Loading states, empty states, basic error handling
- Accessible semantic markup and keyboard-friendly components

## Tech
- React 18
- TypeScript
- Vite
- Axios

## Environment Variables
Create a `.env.local` or use the sample below:
```
VITE_API_BASE_URL=http://localhost:8080
```
If omitted defaults to `http://localhost:8080`.

## Scripts
```
npm install
npm run dev      # start dev server on :5173
npm run build    # production build
npm run preview  # preview production build
npm run lint     # run ESLint
```

## Folder Structure
```
src/
  api/ (axios client + DTO types)
  components/ (UI components)
  styles.css (global styles)
  App.tsx
  main.tsx
```

## Running with Backend
1. Start backend on port 8080.
2. Start frontend dev server.
3. Visit http://localhost:5173

## Future Enhancements
- Multi-location bulk selection mode (using bulk endpoint)
- Pagination / virtualized list for large item sets
- Persist recent selections in localStorage
- Unit tests with Vitest + React Testing Library


