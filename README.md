# openfarm-proxy

A small Node.js/Express proxy server for the React `react-openfarm-plants` frontend. The proxy forwards requests to the Trefle plants API, hides the API token from the browser, and enables cross-origin requests for the React app.

## How it works
- The server exposes a simple endpoint: `/api/crops`.
- When the React frontend requests `/api/crops`, the server performs a server-side `fetch` to the Trefle API, returns the JSON response, and adds permissive CORS headers so the frontend can call it directly.
- This keeps the Trefle API token on the server (not exposed to client-side code).

## Usage
1. Install dependencies:

```bash
npm install
```

2. Start the proxy server:

```bash
node server.js
```

The server listens on port `3001` by default. The React frontend should call `http://localhost:3001/api/crops` (or configure a proxy in the React app).

## Integration with `react-openfarm-plants` (React frontend)
- Configure the frontend to fetch plant data from the proxy instead of directly calling Trefle.
- Example request URL from the React app: `http://localhost:3001/api/crops`.
- Alternatively, set a proxy in the React app's `package.json` to forward `/api` to `http://localhost:3001` during development.

## Technologies
- JavaScript (Node.js)
- Express
- node-fetch (used conditionally; server prefers global `fetch` when available)
- React (frontend: `react-openfarm-plants`)
- Trefle API (plants data)

## Notes & Recommendations
- The current `server.js` includes a hard-coded Trefle token in the request URL. For security, move the token into an environment variable (e.g., `TREFLE_TOKEN`) and update the code to read `process.env.TREFLE_TOKEN`.
- If your Node version is v18+ it already provides `fetch` globally; the server code attempts to use the global `fetch` first and falls back to `node-fetch` for compatibility.
- To change the listening port, edit `server.js` or enhance it to read from `process.env.PORT`.

## Example: using an environment variable (recommended)
Update the request URL in `server.js` to use `process.env.TREFLE_TOKEN` and start the server like:

```bash
TREFLE_TOKEN=your_token_here node server.js
```

Replace `your_token_here` with your actual token. On Windows `cmd`, set the env var via `set TREFLE_TOKEN=your_token_here` before running.

--
Created to work alongside the `react-openfarm-plants` frontend as a minimal, secure proxy for plant data.
