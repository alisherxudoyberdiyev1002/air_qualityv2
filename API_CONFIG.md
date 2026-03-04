# API Configuration Guide

## Overview

The dashboard can work in two modes:

1. **Demo Mode** (Default): Uses generated sample data - no API keys needed
2. **Live Mode**: Uses real APIs for actual data - requires API keys

This guide explains how to set up **Live Mode** with real data.

---

## Available Data Sources

### 1. OpenWeatherMap (⭐ Recommended)

**What it provides:**
- Real-time weather data
- Air quality index (AQI)
- Pollutant concentrations
- Forecast data

**Best for:**
- Primary data source
- Most comprehensive coverage
- Good free tier limits

**Setup Steps:**

1. Go to: https://openweathermap.org/api/

2. Click "Sign Up" and create account (free)

3. Verify your email

4. Go to: https://openweathermap.org/api/air-pollution

5. Copy your "API Key" from the top right

6. Edit `app.js`:
   ```javascript
   // Line 14-15, replace with your key:
   const API_KEYS = {
       openweathermap: 'YOUR_KEY_HERE',  // ← Paste your key here
       iqair: 'YOUR_API_KEY_HERE'
   };
   ```

7. Save and refresh browser

**Free Tier Limits:**
- 60 calls/minute
- 1,000,000 calls/month
- Perfect for this dashboard!

**Example URL:**
```
https://api.openweathermap.org/data/2.5/air_pollution?lat=43.2380&lon=77.0496&appid=YOUR_KEY
```

---

### 2. IQAir (Optional Alternative)

**What it provides:**
- Air quality index
- Real-time pollution data
- Historical data

**Best for:**
- Backup data source
- When OpenWeatherMap is unavailable
- Advanced air quality metrics

**Setup Steps:**

1. Go to: https://api-docs.iqair.com/

2. Click "Get API Key" or "Sign Up"

3. Create free account

4. Copy API key from dashboard

5. Edit `app.js`:
   ```javascript
   const API_KEYS = {
       openweathermap: 'YOUR_KEY_HERE',
       iqair: 'YOUR_KEY_HERE'  // ← Paste your key here
   };
   ```

**Free Tier:**
- 10,000 calls/month
- Good for monitoring

**Example URL:**
```
https://api.waqi.info/feed/geo:43.2380;77.0496/?token=YOUR_KEY
```

---

### 3. NOAA (No Key Required)

**What it provides:**
- Severe weather alerts
- Storm tracking
- Weather forecasts
- U.S. focused (limited Central Asia coverage)

**Best for:**
- Supplementary weather data
- Severe weather alerts
- Free use (no auth required)

**Example URL:**
```
https://api.weather.gov/gridpoints/OKX/35,50
```

**Note:** Limited coverage outside USA

---

## Integration Architecture

```
┌─────────────────────────────────────────────┐
│           Dashboard (index.html)             │
└────────────────┬────────────────────────────┘
                 │
         ┌───────┴────────┐
         │                │
    ┌────▼─────┐   ┌─────▼────┐
    │ app.js   │   │ data.js  │
    └────┬─────┘   └──────────┘
         │
    ┌────┴─────────────────────────────┐
    │  fetchCityAirQuality()            │
    │  fetchCityWeather()               │
    └────┬─────────────────────────────┘
         │
    ┌────┴──────────────────────────────────┐
    │                                       │
    │  Try OpenWeatherMap API ──────┐      │
    │  If failed, try IQAir ────────┼──┐   │
    │  If failed, use Mock Data ────┼──┼──┤
    │                               │  │  │
    └───────────────────────────────┘  │  │
                                       │  │
         Remote API Servers │  │ Local Generators
```

---

## Troubleshooting APIs

### API Not Working

1. **Check API Key**
   - Is it correct? Copy from website again
   - No spaces? No extra characters?
   - Recent changes? Old keys sometimes expire

2. **Check URL Format**
   - In browser console: Right-click → Inspect → Console tab
   - Look for error messages
   - Check if coordinates are correct

3. **Rate Limits Exceeded**
   - Wait 1 hour for reset
   - Increase refresh interval in app.js:
     ```javascript
     // Line 69: Change from 10 to 30 minutes
     setInterval(loadAllCitiesData, 30 * 60 * 1000);
     ```

4. **CORS Issues**
   - Browser blocks cross-origin requests
   - Solution: Use backend proxy (see below)
   - Or: Use direct CDN links only

### Backend Proxy (Advanced)

If you get CORS errors, create a simple Node.js proxy:

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());

app.get('/api/weather/:lat/:lon', async (req, res) => {
    try {
        const { lat, lon } = req.params;
        const key = process.env.OPENWEATHER_KEY;
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`;
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Proxy running on :3000'));
```

Then in app.js, change request URLs to point to `http://localhost:3000/api/...`

---

## Secure API Key Management

### ⚠️ NEVER Commit API Keys!

**Wrong:**
```javascript
// ❌ BAD - Will appear in GitHub history forever!
const API_KEY = 'abcd1234efgh5678ijkl9012';
/*
    Once committed, it's compromised!
    Attacker can: steal data, make requests, incur charges
    Even if you delete later, it's in git history
*/
```

**Right Option 1: Environment Variables**
```javascript
// ✅ GOOD - Uses local env file (never committed)
// In .env file (git-ignored):
OPENWEATHERMAP_API_KEY=abcd1234efgh5678ijkl9012

// In app.js:
const API_KEYS = {
    openweathermap: process.env.OPENWEATHERMAP_API_KEY
};
```

**Right Option 2: Local Config File**
```javascript
// ✅ GOOD - Uses local config.local.js (git-ignored)
// Create config.local.js:
window.Config = {
    apiKeys: {
        openweathermap: 'abcd1234efgh5678ijkl9012'
    }
};

// In app.js:
const API_KEYS = window.Config.apiKeys;

// In script tag before app.js:
<script src="config.local.js"></script>
```

**Right Option 3: Backend Proxy**
```javascript
// ✅ GOOD - API key on secure backend
// Only the server has the key, browser doesn't
// Frontend requests to: /api/weather/...
// Backend proxies to: OpenWeatherMap API
```

---

## Testing Your Setup

### Step 1: Verify API Key Works

In browser console (F12), run:

```javascript
// Test OpenWeatherMap
fetch('https://api.openweathermap.org/data/2.5/weather?lat=43.2380&lon=77.0496&appid=YOUR_KEY')
    .then(r => r.json())
    .then(d => console.log(d))
    .catch(e => console.error(e));

// Should show weather data, not error
```

### Step 2: Check Dashboard

1. Open application
2. Select a city
3. Check browser console (F12 → Console)
4. Look for API calls in Network tab
5. Verify data loads (not mock data)

### Step 3: Verify Real Data

Mock data shows exactly: generic numbers, same values every refresh
Real data shows: variable numbers, different each refresh

---

## Data Refresh Strategy

### Recommended Timing

```javascript
// Conservative (Best for free tier)
setInterval(loadAllCitiesData, 30 * 60 * 1000);  // 30 minutes

// Balanced (Good compromise)
setInterval(loadAllCitiesData, 15 * 60 * 1000);  // 15 minutes

// Aggressive (Premium tier)
setInterval(loadAllCitiesData, 5 * 60 * 1000);   // 5 minutes
```

### Rate Limit Calculation

- OpenWeatherMap free: 1,000,000 calls/month
- Dashboard: 8 cities per refresh
- Refresh every 15 minutes: ~768 calls/day ✅ Within limits!

### Manual vs Auto Refresh

```javascript
// Current: Auto-refresh every 10 minutes
setInterval(loadAllCitiesData, 10 * 60 * 1000);

// Manual only: Remove or comment out line 69-70 in app.js
// Users click button to refresh instead
```

---

## Monitoring & Debugging

### Enable Debug Logging

Add to top of `app.js`:

```javascript
const DEBUG = true;

function debugLog(...args) {
    if (DEBUG) console.log('[DEBUG]', ...args);
}
```

Then replace `console.log` with `debugLog`.

### Check API Requests

In browser (F12 → Network tab):

1. Filter by "Fetch/XHR"
2. Look for OpenWeatherMap requests
3. Click each request to see:
   - Request parameters
   - Response data
   - Status code
   - Response time

### Monitor API Usage

For OpenWeatherMap:
1. Dashboard → API Keys
2. Click key name
3. See "Call statistics" at bottom
4. Track usage vs limits

---

## Production Deployment

### Security Checklist

- [ ] No API keys in JavaScript files
- [ ] Using environment variables or backend proxy
- [ ] API keys rotated regularly
- [ ] Rate limiting configured
- [ ] Error handling for API failures
- [ ] Fallback to mock data if APIs down
- [ ] HTTPS required for sensitive operations
- [ ] CORS properly configured

### Performance Tuning

- [ ] Minimize API calls (increase refresh interval)
- [ ] Cache responses server-side
- [ ] Use CDN for static assets
- [ ] Compress API responses
- [ ] Monitor API response times

### Monitoring & Alerting

- [ ] Track API availability
- [ ] Alert on high error rates
- [ ] Monitor response times
- [ ] Log all API calls (security)

---

## Migration Path

### Start Simple (Demo)
```javascript
// No setup needed - works immediately with mock data
```

### Add Real Data (OAuth)
```javascript
// Step 1: Get free OpenWeatherMap key
// Step 2: Update app.js
// Step 3: Refresh browser
// Done! Real data now loads
```

### Scale (Production)
```javascript
// Set up backend proxy
// Move API keys to environment variables
// Add error monitoring
// Deploy monitoring dashboard
```

---

## FAQ

**Q: Do I need API keys to use the dashboard?**
A: No! Demo mode works immediately. Real data requires keys (optional).

**Q: Which API should I use?**
A: Start with OpenWeatherMap - it's easiest and most complete.

**Q: Can I use multiple APIs at once?**
A: Yes! Dashboard tries them in order - great for redundancy.

**Q: What if API goes down?**
A: Dashboard falls back to mock data automatically.

**Q: How often should I refresh?**
A: Every 10-15 minutes is typical. Don't go below 5 (rate limits).

**Q: Can I deploy without API keys?**
A: Yes! It works as a demo. Visitors see sample data.

**Q: How do I prevent API key theft?**
A: Never expose keys in browser code. Use backend proxy.

---

## Support

- OpenWeatherMap Help: https://openweathermap.org/faq
- IQAir Support: https://api-docs.iqair.com/#support
- GitHub Issues: Report bugs and ask questions
- Documentation: Check README.md

---

**Remember**: Your API keys are like passwords. Keep them secret! 🔐
