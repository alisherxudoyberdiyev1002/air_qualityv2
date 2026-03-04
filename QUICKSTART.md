# Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Option 1: Quick Browser Preview (Easiest)

1. Download all files or clone the repository
2. Double-click `index.html` to open in your browser
3. Dashboard loads with demo data immediately!

**Note**: Demo mode uses generated sample data. See Option 2 for real data.

---

### Option 2: Local Server + Real Data (Recommended)

#### Step 1: Install Node.js
- Download from: https://nodejs.org/ (LTS version)
- Install and verify: `node --version`

#### Step 2: Start the Server

**Windows (PowerShell or Command Prompt):**
```powershell
npm start
```

**Mac/Linux:**
```bash
npm start
```

This opens `http://localhost:8000` automatically.

#### Step 3: Get API Keys (Optional - Demo Works Without)

**For OpenWeatherMap (Recommended):**
1. Visit: https://openweathermap.org/api
2. Sign up (free tier available)
3. Copy your API key
4. Open `app.js` in text editor
5. Find line ~14: `const API_KEYS = {`
6. Replace `YOUR_ACTUAL_API_KEY_HERE` with your key
7. Save and refresh browser

```javascript
const API_KEYS = {
    openweathermap: 'your_actual_key_here',
    iqair: 'your_actual_key_here'
};
```

---

## 📊 What You Can Do

### Immediately Available
- ✅ View real-time AQI for 8 cities
- ✅ See weather conditions
- ✅ Check dust hazard alerts
- ✅ View interactive maps
- ✅ See hourly AQI trends
- ✅ Compare pollutant levels

### With API Keys
- ✅ Real data instead of samples
- ✅ 10-minute auto-refresh
- ✅ More accurate forecasts

---

## 🎯 Basic Usage

1. **Select a City**: Click any city in the left sidebar
2. **View Data**: 
   - Large gauge shows current AQI
   - Color indicates air quality level
3. **Check Alerts**: Red banner shows dust warnings if active
4. **Read Details**:
   - Temperature, humidity, wind
   - Individual pollutant levels
   - Health recommendations
5. **View Trends**:
   - Left chart shows 24-hour AQI trend
   - Right chart shows pollutant breakdown
6. **Explore Map**: Click cities on the map to select them

---

## 🌍 Supported Cities

| City | Country |
|------|---------|
| Almaty | 🇰🇿 Kazakhstan |
| Bishkek | 🇰🇬 Kyrgyzstan |
| Dushanbe | 🇹🇯 Tajikistan |
| Ashgabat | 🇹🇲 Turkmenistan |
| Tashkent | 🇺🇿 Uzbekistan |
| Namangan | 🇺🇿 Uzbekistan |
| Bukhara | 🇺🇿 Uzbekistan |
| Khujand | 🇹🇯 Tajikistan |

---

## 🎨 Understanding the Colors

### AQI (Main Gauge)
- 🟢 Green (0-50): Good
- 🟡 Yellow (51-100): Fair
- 🟠 Orange (101-150): Moderate
- 🔴 Red (151-200): Poor
- 🟣 Purple (201-300): Very Poor
- ◼️ Dark (301+): Severe

### Map Markers
Same colors as AQI - hover or click to see details

---

## ⚠️ Dust Hazard Alerts

You'll see warnings if conditions match:
- Low visibility (< 1km)
- High PM10 (> 300 µg/m³)
- High PM2.5 (> 150 µg/m³)
- Strong winds (> 40 km/h)

Recommendations appear during alerts (e.g., "Wear N95 masks").

---

## 🔧 Troubleshooting

#### "I see only mock data"
- API keys not configured
- APIs not working
- **Solution**: Add valid API keys to `app.js` lines 14-15

#### Charts aren't showing
- Check internet connection (needs CDN)
- **Solution**: Refresh page (F5)

#### Map is blank
- Leaflet.js not loaded
- **Solution**: Check browser console for CDN errors

#### Refresh button does nothing
- API service down
- **Solution**: Wait and try again later

#### Mobile layout is cramped
- Website is responsive
- **Solution**: Try landscape orientation or rotate device

---

## 📱 Mobile Usage

Dashboard is fully responsive:
- **Portrait**: Vertical sidebar, cards stack
- **Landscape**: Horizontal layout, full view
- **Tablets**: Optimized layout
- **Desktop**: Full featured layout

---

## 🌐 Deploying Online

### GitHub Pages (Free)
1. Fork repository to your GitHub
2. Go to repository Settings → Pages
3. Select main branch as source
4. Dashboard goes live at: `https://username.github.io/air_qualityv2`

### Netlify (Free with more options)
1. Connect your GitHub repository
2. Deploy automatically with each push
3. Custom domain support

### Traditional Hosting
1. Upload all files to your web server
2. Access via your domain
3. No special configuration needed

---

## 📞 Need Help?

### Check These First
- ✓ Did you read the main README.md?
- ✓ Are API keys configured correctly?
- ✓ Is internet connection working?
- ✓ Try refreshing the page (F5)

### Common Issues
- **No data loading**: Check browser console (F12) for errors
- **Old data**: Click Refresh button to force update
- **Slow loading**: Might be API rate limits, wait a minute

### Resources
- OpenWeatherMap Docs: https://openweathermap.org/api
- Leaflet.js Docs: https://leafletjs.com/
- Chart.js Docs: https://www.chartjs.org/

---

## 💡 Pro Tips

1. **Bookmark for quick access**: Save dashboard as bookmark
2. **Dark theme helps**: Use at night to reduce eye strain
3. **Search cities**: Type in search box to filter list
4. **Click map**: Faster than scrolling sidebar
5. **Set refresh**: Auto-updates every 10 minutes
6. **Mobile first**: Website works great on phones!
7. **Print data**: Use browser print (Ctrl+P) to save as PDF

---

## 🎓 Customization

Want to change something? See [README.md](README.md) for:
- Adding more cities
- Changing theme colors
- Adjusting refresh frequency
- Modifying alerts

---

Happy monitoring! 🌍💨

**Questions?** Open an issue on GitHub or review the code comments.
