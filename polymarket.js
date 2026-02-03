export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    // Get query params from request
    const { limit = '50', active = 'true', order = 'volume24hr' } = req.query;
    
    // Fetch from Polymarket API
    const url = `https://gamma-api.polymarket.com/markets?limit=${limit}&active=${active}&order=${order}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    
    // Return data with CORS headers
    return res.status(200).json(data);
    
  } catch (error) {
    console.error('Polymarket proxy error:', error);
    return res.status(500).json({ error: 'Failed to fetch Polymarket data' });
  }
}