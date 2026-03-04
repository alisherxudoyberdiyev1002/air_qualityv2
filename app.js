// ===========================
// Main Application Controller
// ===========================

let currentCity = null;
let cityDataCache = {};
let aqiChart = null;
let pollutantsChart = null;
let map = null;
let cityMarkers = {};

// Update these with your API keys
const API_KEYS = {
    openweathermap: 'YOUR_API_KEY_HERE',
    iqair: 'YOUR_API_KEY_HERE'
};

// ===========================
// Initialization
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    console.log('Initializing dashboard...');
    
    // Initialize UI
    initializeCitiesList();
    initializeMap();
    initializeCharts();
    setupEventListeners();
    
    // Load data for all cities
    loadAllCitiesData();
    
    // Select first city by default
    selectCity(CITIES[0]);
    
    // Auto-refresh every 10 minutes
    setInterval(loadAllCitiesData, 10 * 60 * 1000);
    
    console.log('Dashboard initialized');
}

// ===========================
// Cities List
// ===========================

function initializeCitiesList() {
    const citiesList = document.getElementById('citiesList');
    citiesList.innerHTML = '';
    
    CITIES.forEach(city => {
        const cityItem = document.createElement('div');
        cityItem.className = 'city-item';
        cityItem.innerHTML = `
            <div class="city-item-name">
                <strong>${city.name}</strong>
                <small>${city.country}</small>
            </div>
            <div class="city-item-aqi">AQI: --</div>
        `;
        cityItem.addEventListener('click', () => selectCity(city));
        cityItem.id = `city-${city.id}`;
        citiesList.appendChild(cityItem);
    });
    
    // Setup search functionality
    document.getElementById('searchCities').addEventListener('input', (e) => {
        filterCities(e.target.value.toLowerCase());
    });
}

function filterCities(query) {
    document.querySelectorAll('.city-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
    });
}

// ===========================
// City Selection
// ===========================

function selectCity(city) {
    currentCity = city;
    
    // Update active state
    document.querySelectorAll('.city-item').forEach(item => {
        item.classList.remove('active');
    });
    document.getElementById(`city-${city.id}`)?.classList.add('active');
    
    // Load and display city data
    loadCityData(city);
}

async function loadCityData(city) {
    if (!cityDataCache[city.id]) {
        showLoadingState();
    }
    
    try {
        const cachedData = cityDataCache[city.id];
        
        if (cachedData) {
            displayCityData(city, cachedData);
        } else {
            const aqi = await fetchCityAirQuality(city);
            const weather = await fetchCityWeather(city);
            const historical = generateMockHistoricalData(24);
            
            cityDataCache[city.id] = { aqi, weather, historical };
            displayCityData(city, cityDataCache[city.id]);
        }
        updateCityAQIDisplay(city);
        updateTimestamps();
    } catch (error) {
        console.error('Error loading city data:', error);
        showAlert('Error', 'Failed to load data for ' + city.name);
    }
}

async function loadAllCitiesData() {
    console.log('Loading data for all cities...');
    
    document.getElementById('refreshBtn').classList.add('loading');
    
    try {
        const promises = CITIES.map(async (city) => {
            try {
                const aqi = await fetchCityAirQuality(city);
                const weather = await fetchCityWeather(city);
                
                cityDataCache[city.id] = { aqi, weather, timestamp: new Date() };
                updateCityAQIDisplay(city);
                
                // Update map marker
                updateMapMarker(city, aqi);
                
                return { city, success: true };
            } catch (error) {
                console.error(`Error loading data for ${city.name}:`, error);
                return { city, success: false };
            }
        });
        
        await Promise.all(promises);
        
        // Refresh current city display
        if (currentCity && cityDataCache[currentCity.id]) {
            displayCityData(currentCity, cityDataCache[currentCity.id]);
        }
        
        updateTimestamps();
        showAlert('Success', 'Data updated successfully', false);
    } catch (error) {
        console.error('Error loading all cities data:', error);
        showAlert('Error', 'Failed to update data');
    } finally {
        document.getElementById('refreshBtn').classList.remove('loading');
    }
}

function updateCityAQIDisplay(city) {
    const data = cityDataCache[city.id];
    if (!data) return;
    
    const item = document.getElementById(`city-${city.id}`);
    if (item) {
        const aqi = data.aqi.aqi || 0;
        const aqiElement = item.querySelector('.city-item-aqi');
        if (aqiElement) {
            aqiElement.textContent = `AQI: ${aqi}`;
            aqiElement.style.background = getAQIColor(aqi);
            aqiElement.style.color = aqi > 100 ? 'white' : 'black';
        }
    }
}

// ===========================
// Display City Data
// ===========================

function displayCityData(city, data) {
    const { aqi, weather, historical } = data;
    
    // City name and country
    document.getElementById('selectedCityName').textContent = city.name;
    document.getElementById('selectedCityCountry').textContent = city.country;
    
    // AQI Display
    displayAQI(aqi.aqi);
    
    // Weather conditions
    displayWeatherConditions(weather);
    
    // Pollutants
    displayPollutants(aqi.pollutants);
    
    // Dust hazard detection
    const dustHazard = detectDustHazard(weather, aqi);
    displayDustHazard(dustHazard);
    
    // Charts
    updateCharts(historical, aqi.pollutants);
}

function displayAQI(aqiValue) {
    const gauge = document.getElementById('aqiGauge');
    const valueEl = document.getElementById('aqiValue');
    const labelEl = document.getElementById('aqiLabel');
    
    valueEl.textContent = Math.round(aqiValue);
    
    // Remove previous category classes
    gauge.classList.remove(...Object.keys(AQI_CATEGORIES).map(k => `aqi-${k}`));
    
    // Add new category class
    let category = 'good';
    for (const [key, def] of Object.entries(AQI_CATEGORIES)) {
        if (aqiValue >= def.min && aqiValue <= def.max) {
            category = key;
            labelEl.textContent = def.label;
            labelEl.style.color = def.color;
            break;
        }
    }
    
    gauge.classList.add(`aqi-${category}`);
    valueEl.style.color = AQI_CATEGORIES[category].color;
}

function displayWeatherConditions(weather) {
    document.getElementById('temperature').textContent = `${weather.temperature}°C`;
    document.getElementById('humidity').textContent = `${weather.humidity}%`;
    document.getElementById('windSpeed').textContent = `${weather.windSpeed} m/s`;
    document.getElementById('visibility').textContent = `${(weather.visibility / 1000).toFixed(1)} km`;
    document.getElementById('weatherDescription').textContent = weather.description;
    document.getElementById('uvIndex').textContent = weather.uvIndex.toFixed(1);
    
    // Update weather icon
    updateWeatherIcon(weather.description);
}

function displayPollutants(pollutants) {
    const grid = document.getElementById('pollutantsGrid');
    grid.innerHTML = '';
    
    for (const [key, value] of Object.entries(pollutants)) {
        if (!POLLUTANTS_INFO[key]) continue;
        
        const info = POLLUTANTS_INFO[key];
        const level = getPollutantLevel(key, value);
        
        const item = document.createElement('div');
        item.className = 'pollutant-item';
        item.innerHTML = `
            <div class="pollutant-name">${info.name}</div>
            <div class="pollutant-value">${Math.round(value)}</div>
            <div class="pollutant-unit">${info.unit}</div>
            <div class="pollutant-level">${level}</div>
        `;
        
        // Color code based on level
        const levelColor = getLevelColor(level);
        item.style.borderLeftColor = levelColor;
        item.style.borderLeftWidth = '4px';
        
        grid.appendChild(item);
    }
}

function displayDustHazard(dustHazard) {
    const warning = document.getElementById('dustWarning');
    
    if (dustHazard.isDustHazard && dustHazard.recommendation) {
        warning.classList.remove('hidden');
        document.getElementById('dustWarningText').textContent = dustHazard.recommendation.text;
    } else {
        warning.classList.add('hidden');
    }
}

// ===========================
// Charts
// ===========================

function initializeCharts() {
    // Don't initialize yet - will create when needed
}

function updateCharts(historical, pollutants) {
    updateAQIChart(historical);
    updatePollutantsChart(pollutants);
}

function updateAQIChart(historical) {
    const ctx = document.getElementById('aqiChart').getContext('2d');
    const labels = historical.map(d => new Date(d.time).toLocaleTimeString('en-US', { hour: '2-digit', hour12: false }));
    const data = historical.map(d => d.aqi);
    
    if (aqiChart) {
        aqiChart.destroy();
    }
    
    aqiChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'AQI',
                data,
                borderColor: '#2196F3',
                backgroundColor: 'rgba(33, 150, 243, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#2196F3',
                pointBorderColor: '#fff',
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#b0b8c5',
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 500,
                    grid: { color: '#3a4450' },
                    ticks: { color: '#b0b8c5' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#b0b8c5' }
                }
            }
        }
    });
}

function updatePollutantsChart(pollutants) {
    const ctx = document.getElementById('pollutantsChart').getContext('2d');
    const labels = Object.keys(pollutants).filter(k => POLLUTANTS_INFO[k]);
    const data = labels.map(label => pollutants[label]);
    
    if (pollutantsChart) {
        pollutantsChart.destroy();
    }
    
    pollutantsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Concentration',
                data,
                backgroundColor: [
                    '#FF6B6B',
                    '#4ECDC4',
                    '#45B7D1',
                    '#FFA07A',
                    '#98D8C8',
                    '#F7DC6F'
                ],
                borderColor: '#fff',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#b0b8c5',
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: '#3a4450' },
                    ticks: { color: '#b0b8c5' }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: '#b0b8c5' }
                }
            }
        }
    });
}

// ===========================
// Map
// ===========================

function initializeMap() {
    // Initialize Leaflet map centered on Central Asia
    map = L.map('map').setView([42.5, 70], 5);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add city markers
    CITIES.forEach(city => {
        addCityMarker(city);
    });
}

function addCityMarker(city) {
    const marker = L.circleMarker([city.lat, city.lng], {
        radius: 8,
        fillColor: '#2196F3',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    }).addTo(map);
    
    marker.on('click', () => selectCity(city));
    cityMarkers[city.id] = marker;
}

function updateMapMarker(city, aqi) {
    const marker = cityMarkers[city.id];
    if (!marker) return;
    
    const color = getAQIColor(aqi.aqi);
    marker.setStyle({
        fillColor: color
    });
    
    // Update popup
    const category = getAQICategory(aqi.aqi);
    marker.bindPopup(`
        <div style="text-align: center; color: #000;">
            <strong>${city.name}</strong><br>
            AQI: ${Math.round(aqi.aqi)}<br>
            <small>${category}</small>
        </div>
    `);
}

// ===========================
// Event Listeners
// ===========================

function setupEventListeners() {
    document.getElementById('refreshBtn').addEventListener('click', loadAllCitiesData);
    
    // Alert banner close button
    document.querySelector('.btn-close').addEventListener('click', hideAlert);
}

// ===========================
// Helper Functions
// ===========================

function getAQIColor(aqi) {
    for (const [key, def] of Object.entries(AQI_CATEGORIES)) {
        if (aqi >= def.min && aqi <= def.max) {
            return def.color;
        }
    }
    return '#8B0000';
}

function getAQICategory(aqi) {
    for (const [key, def] of Object.entries(AQI_CATEGORIES)) {
        if (aqi >= def.min && aqi <= def.max) {
            return def.label;
        }
    }
    return 'Unknown';
}

function getPollutantLevel(pollutant, value) {
    const thresholds = {
        'PM2.5': [12, 35.4, 55.4, 150.4, 250.4],
        'PM10': [54, 154, 254, 354, 424],
        'O3': [0, 50, 100, 168, 208],
        'NO2': [0, 40, 80, 200, 280],
        'SO2': [0, 20, 80, 380, 800],
        'CO': [0, 2.3, 5.7, 11.5, 15.4]
    };
    
    const levels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor', 'Severe'];
    const cityThresholds = thresholds[pollutant] || [];
    
    for (let i = 0; i < cityThresholds.length; i++) {
        if (value <= cityThresholds[i]) {
            return levels[i];
        }
    }
    return levels[levels.length - 1];
}

function getLevelColor(level) {
    const colors = {
        'Good': '#2ECC71',
        'Fair': '#F1C40F',
        'Moderate': '#E67E22',
        'Poor': '#E74C3C',
        'Very Poor': '#9B59B6',
        'Severe': '#8B0000'
    };
    return colors[level] || '#95A5A6';
}

function updateWeatherIcon(description) {
    const iconEl = document.getElementById('weatherIcon');
    const descLower = description.toLowerCase();
    
    let icon = 'fa-cloud';
    if (descLower.includes('clear')) icon = 'fa-sun';
    else if (descLower.includes('cloud')) icon = 'fa-cloud';
    else if (descLower.includes('rain')) icon = 'fa-cloud-rain';
    else if (descLower.includes('snow')) icon = 'fa-snowflake';
    else if (descLower.includes('wind')) icon = 'fa-wind';
    else if (descLower.includes('hazy')) icon = 'fa-smog';
    else if (descLower.includes('dust')) icon = 'fa-wind';
    
    iconEl.className = `fas ${icon}`;
}

function showLoadingState() {
    document.getElementById('selectedCityName').textContent = 'Loading...';
    document.getElementById('aqiValue').textContent = '--';
    document.getElementById('aqiLabel').textContent = 'Loading...';
}

function showAlert(title, text, isError = true) {
    const banner = document.getElementById('alertBanner');
    const titleEl = document.getElementById('alertTitle');
    const textEl = document.getElementById('alertText');
    
    titleEl.textContent = title;
    textEl.textContent = text;
    
    banner.classList.remove('hidden');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        banner.classList.add('hidden');
    }, 5000);
}

function hideAlert() {
    document.getElementById('alertBanner').classList.add('hidden');
}

function updateTimestamps() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
    });
    
    document.getElementById('updateTime').textContent = timeString;
    document.getElementById('footerTime').textContent = now.toLocaleString();
}

// ===========================
// API Functions (from data.js concepts)
// ===========================

async function fetchCityAirQuality(city) {
    try {
        // Try OpenWeatherMap API first
        if (API_KEYS.openweathermap !== 'YOUR_API_KEY_HERE') {
            const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${city.lat}&lon=${city.lng}&appid=${API_KEYS.openweathermap}`;
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                return parseOpenWeatherAQI(data);
            }
        }
        
        // Fallback to mock data
        return generateMockAQIData(city);
    } catch (error) {
        console.error('Error fetching air quality:', error);
        return generateMockAQIData(city);
    }
}

async function fetchCityWeather(city) {
    try {
        if (API_KEYS.openweathermap !== 'YOUR_API_KEY_HERE') {
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lng}&units=metric&appid=${API_KEYS.openweathermap}`;
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                return parseOpenWeatherData(data);
            }
        }
        
        return generateMockWeatherData(city);
    } catch (error) {
        console.error('Error fetching weather:', error);
        return generateMockWeatherData(city);
    }
}

function parseOpenWeatherAQI(data) {
    const comp = data.components || {};
    return {
        aqi: calculateAQI(comp),
        pollutants: {
            'PM2.5': comp.pm2_5 || 0,
            'PM10': comp.pm10 || 0,
            'O3': comp.o3 || 0,
            'NO2': comp.no2 || 0,
            'SO2': comp.so2 || 0,
            'CO': comp.co || 0
        },
        timestamp: new Date().toISOString()
    };
}

function parseOpenWeatherData(data) {
    return {
        temperature: Math.round(data.main.temp * 10) / 10,
        feelsLike: Math.round(data.main.feels_like * 10) / 10,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Math.round(data.wind.speed * 10) / 10,
        windDirection: data.wind.deg || 0,
        cloudiness: data.clouds.all,
        visibility: data.visibility,
        uvIndex: 0,
        description: data.weather[0].main,
        precipitation: data.rain?.['1h'] || 0,
        timestamp: new Date().toISOString()
    };
}

function calculateAQI(comp) {
    const pm25 = comp.pm2_5 || 0;
    if (pm25 <= 12) return Math.round(pm25 / 12 * 50);
    else if (pm25 <= 35.4) return Math.round(50 + (pm25 - 12) / 23.4 * 50);
    else if (pm25 <= 55.4) return Math.round(100 + (pm25 - 35.4) / 20 * 50);
    else if (pm25 <= 150.4) return Math.round(150 + (pm25 - 55.4) / 95 * 50);
    else if (pm25 <= 250.4) return Math.round(200 + (pm25 - 150.4) / 100 * 100);
    else return Math.round(300 + (pm25 - 250.4) / 250.4 * 200);
}

function generateMockAQIData(city) {
    return {
        aqi: Math.floor(Math.random() * 200) + 30,
        pollutants: {
            'PM2.5': Math.floor(Math.random() * 150) + 10,
            'PM10': Math.floor(Math.random() * 250) + 20,
            'O3': Math.floor(Math.random() * 100) + 20,
            'NO2': Math.floor(Math.random() * 80) + 10,
            'SO2': Math.floor(Math.random() * 50) + 5,
            'CO': (Math.random() * 1.5 + 0.1).toFixed(2)
        },
        timestamp: new Date().toISOString()
    };
}

function generateMockWeatherData(city) {
    const baseTemp = { almaty: 5, bishop: 3, dushanbe: 12, ashgabat: 18, tashkent: 8, namangan: 7, bukhara: 15, khujand: 10 }[city.id] || 10;
    
    return {
        temperature: Math.round((Math.random() * 8 - 4 + baseTemp) * 10) / 10,
        feelsLike: Math.round((Math.random() * 8 - 4 + baseTemp - 2) * 10) / 10,
        humidity: Math.floor(Math.random() * 40 + 30),
        pressure: Math.floor(Math.random() * 20 + 1010),
        windSpeed: Math.round((Math.random() * 15 + 2) * 10) / 10,
        windDirection: Math.floor(Math.random() * 360),
        cloudiness: Math.floor(Math.random() * 60 + 20),
        visibility: Math.floor(Math.random() * 8000 + 2000),
        uvIndex: Math.round(Math.random() * 8 * 10) / 10,
        description: ['Clear', 'Cloudy', 'Partly Cloudy', 'Overcast', 'Hazy'][Math.floor(Math.random() * 5)],
        precipitation: Math.random() > 0.8 ? Math.floor(Math.random() * 10) : 0,
        timestamp: new Date().toISOString()
    };
}

function generateMockHistoricalData(hours = 24) {
    const data = [];
    const now = new Date();
    
    for (let i = hours - 1; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        const baseAQI = 80 + Math.sin(i / 6) * 40 + Math.random() * 20;
        
        data.push({
            time: time.toISOString(),
            aqi: Math.max(20, Math.round(baseAQI))
        });
    }
    
    return data;
}

function detectDustHazard(weather, aqi) {
    const PM10_HIGH = 300;
    const PM25_HIGH = 150;
    const VISIBILITY_LOW = 1000;
    const WIND_SPEED_HIGH = 40;
    
    let severityScore = 0;
    const factors = [];

    if (weather.visibility < VISIBILITY_LOW) {
        factors.push('Low visibility');
        severityScore += 3;
    }

    if (aqi.pollutants['PM10'] > PM10_HIGH) {
        factors.push('High PM10 levels');
        severityScore += 3;
    }

    if (aqi.pollutants['PM2.5'] > PM25_HIGH) {
        factors.push('High PM2.5 levels');
        severityScore += 2;
    }

    if (weather.windSpeed > WIND_SPEED_HIGH) {
        factors.push('High wind speed');
        severityScore += 2;
    }

    let recommendation = null;
    if (severityScore >= 6) {
        recommendation = {
            level: 'SEVERE',
            text: '⚠️ SEVERE dust hazard. Limit outdoor activities. Wear N95 masks. Close windows and doors.'
        };
    } else if (severityScore >= 4) {
        recommendation = {
            level: 'HIGH',
            text: '⚠️ High dust hazard. Reduce outdoor activities. Wear masks outdoors.'
        };
    } else if (severityScore >= 3) {
        recommendation = {
            level: 'MODERATE',
            text: '⚠️ Dust hazard present. Sensitive groups should limit outdoor activities.'
        };
    }

    return {
        isDustHazard: severityScore >= 3,
        severityScore,
        recommendation
    };
}

const AQI_CATEGORIES = {
    good: { min: 0, max: 50, label: 'Good', color: '#2ECC71' },
    fair: { min: 51, max: 100, label: 'Fair', color: '#F1C40F' },
    moderate: { min: 101, max: 150, label: 'Moderate', color: '#E67E22' },
    poor: { min: 151, max: 200, label: 'Poor', color: '#E74C3C' },
    veryPoor: { min: 201, max: 300, label: 'Very Poor', color: '#9B59B6' },
    severe: { min: 301, max: 500, label: 'Severe', color: '#8B0000' }
};

const CITIES = [
    { id: 'almaty', name: 'Almaty', country: 'Kazakhstan', lat: 43.2380, lng: 77.0496 },
    { id: 'bishop', name: 'Bishkek', country: 'Kyrgyzstan', lat: 42.8746, lng: 74.5698 },
    { id: 'dushanbe', name: 'Dushanbe', country: 'Tajikistan', lat: 38.5598, lng: 68.7738 },
    { id: 'ashgabat', name: 'Ashgabat', country: 'Turkmenistan', lat: 37.9601, lng: 58.3261 },
    { id: 'tashkent', name: 'Tashkent', country: 'Uzbekistan', lat: 41.2995, lng: 69.2401 },
    { id: 'namangan', name: 'Namangan', country: 'Uzbekistan', lat: 40.9981, lng: 71.6725 },
    { id: 'bukhara', name: 'Bukhara', country: 'Uzbekistan', lat: 39.7747, lng: 64.4247 },
    { id: 'khujand', name: 'Khujand', country: 'Tajikistan', lat: 40.2795, lng: 69.6206 }
];

const POLLUTANTS_INFO = {
    'PM2.5': { name: 'PM2.5', unit: 'µg/m³' },
    'PM10': { name: 'PM10', unit: 'µg/m³' },
    'O3': { name: 'O₃', unit: 'µg/m³' },
    'NO2': { name: 'NO₂', unit: 'µg/m³' },
    'SO2': { name: 'SO₂', unit: 'µg/m³' },
    'CO': { name: 'CO', unit: 'mg/m³' }
};
