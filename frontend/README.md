# STAYFLOW frontend

The guest website and staff interface use React, React Router and Vite. Page components live in `src/pages`; shared UI lives in `src/components`.

## Run locally

```powershell
npm install
npm run dev
```

Vite serves the frontend at <http://localhost:5173>. The Laravel API runs separately on port 8000. Set `VITE_API_URL` in `.env` if the API address differs from the default in `src/api.js`.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — build production assets
- `npm run preview` — serve a production build locally
- `npm run lint` — run Oxlint on the frontend source
