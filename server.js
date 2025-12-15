const express = require('express');
let fetch = global.fetch;
if (!fetch) {
  try {
    const nodeFetch = require('node-fetch');
    fetch = nodeFetch.default || nodeFetch;
  } catch (e) {
    fetch = (...args) => import('node-fetch').then(m => m.default(...args));
  }
}
const app = express();

const PORT = 3001; // or any port you prefer

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

// Proxy endpoint
app.get('/api/crops', async (req, res) => {
  const page = req.query.page || 1;
  const url = `https://trefle.io/api/v1/plants?page=${page}&token=usr-u8WXAoctyoL6aA6B6oPktrKnZzZZUFt3H1UR9XwdzcY`;
  console.log('Fetching URL:', url);
  try {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Fetch error: ${response.status}`);
    }
    const data = await response.json();
    console.log('Received data:', data);
    res.json(data);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Error fetching data' });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});