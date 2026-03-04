// ===========================
// Central Asian Cities Configuration
// ===========================

const CITIES = [
    {
        id: 'almaty',
        name: 'Almaty',
        country: 'Kazakhstan',
        lat: 43.2380,
        lng: 77.0496,
        timezone: 'Asia/Almaty',
        region: 'Southeast Kazakhstan'
    },
    {
        id: 'bishop',
        name: 'Bishkek',
        country: 'Kyrgyzstan',
        lat: 42.8746,
        lng: 74.5698,
        timezone: 'Asia/Bishkek',
        region: 'Central Kyrgyzstan'
    },
    {
        id: 'dushanbe',
        name: 'Dushanbe',
        country: 'Tajikistan',
        lat: 38.5598,
        lng: 68.7738,
        timezone: 'Asia/Dushanbe',
        region: 'Central Tajikistan'
    },
    {
        id: 'ashgabat',
        name: 'Ashgabat',
        country: 'Turkmenistan',
        lat: 37.9601,
        lng: 58.3261,
        timezone: 'Asia/Ashgabat',
        region: 'Central Turkmenistan'
    },
    {
        id: 'tashkent',
        name: 'Tashkent',
        country: 'Uzbekistan',
        lat: 41.2995,
        lng: 69.2401,
        timezone: 'Asia/Tashkent',
        region: 'Central Uzbekistan'
    },
    {
        id: 'namangan',
        name: 'Namangan',
        country: 'Uzbekistan',
        lat: 40.9981,
        lng: 71.6725,
        timezone: 'Asia/Tashkent',
        region: 'Eastern Uzbekistan'
    },
    {
        id: 'bukhara',
        name: 'Bukhara',
        country: 'Uzbekistan',
        lat: 39.7747,
        lng: 64.4247,
        timezone: 'Asia/Tashkent',
        region: 'Western Uzbekistan'
    },
    {
        id: 'khujand',
        name: 'Khujand',
        country: 'Tajikistan',
        lat: 40.2795,
        lng: 69.6206,
        timezone: 'Asia/Dushanbe',
        region: 'Northern Tajikistan'
    }
];

// ===========================
// AQI Categories
// ===========================
const AQI_CATEGORIES = {
    good: { min: 0, max: 50, label: 'Good', color: '#2ECC71', level: 0 },
    fair: { min: 51, max: 100, label: 'Fair', color: '#F1C40F', level: 1 },
    moderate: { min: 101, max: 150, label: 'Moderate', color: '#E67E22', level: 2 },
    poor: { min: 151, max: 200, label: 'Poor', color: '#E74C3C', level: 3 },
    veryPoor: { min: 201, max: 300, label: 'Very Poor', color: '#9B59B6', level: 4 },
    severe: { min: 301, max: 500, label: 'Severe', color: '#8B0000', level: 5 }
};

// ===========================
// Pollutants Reference
// ===========================
const POLLUTANTS_INFO = {
    'PM2.5': {
        name: 'PM2.5',
        unit: 'µg/m³',
        description: 'Fine Particulate Matter',
        healthEffects: 'Respiratory and cardiovascular issues'
    },
    'PM10': {
        name: 'PM10',
        unit: 'µg/m³',
        description: 'Coarse Particulate Matter',
        healthEffects: 'Upper respiratory tract irritation'
    },
    'O3': {
        name: 'O₃',
        unit: 'µg/m³',
        description: 'Ozone',
        healthEffects: 'Respiratory issues, reduced lung function'
    },
    'NO2': {
        name: 'NO₂',
        unit: 'µg/m³',
        description: 'Nitrogen Dioxide',
        healthEffects: 'Inflammation of respiratory tract'
    },
    'SO2': {
        name: 'SO₂',
        unit: 'µg/m³',
        description: 'Sulfur Dioxide',
        healthEffects: 'Respiratory and cardiovascular effects'
    },
    'CO': {
        name: 'CO',
        unit: 'mg/m³',
        description: 'Carbon Monoxide',
        healthEffects: 'Reduces oxygen delivery to organs'
    }
};

// ===========================
// Dust Hazard Criteria
// ===========================
const DUST_HAZARD_THRESHOLDS = {
    VISIBILITY_LOW: 1000,      // meters
    PM10_HIGH: 300,             // µg/m³
    PM25_HIGH: 150,             // µg/m³
    WIND_SPEED_HIGH: 40         // km/h
};

// ===========================
// API Configuration
// ===========================

// OpenWeatherMap API (requires API key)
// Get free tier from: https://openweathermap.org/api
const OPENWEATHER_API_KEY = 'YOUR_API_KEY_HERE';  // Replace with your API key
const OPENWEATHER_AQI_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';
const OPENWEATHER_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const OPENWEATHER_FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// IQAir API (free tier available)
// Get API key from: https://api-docs.iqair.com/
const IQAIR_API_KEY = 'YOUR_API_KEY_HERE';  // Replace with your API key
const IQAIR_API_URL = 'https://api.waqi.info';

// NOAA Weather Data (no API key needed)
const NOAA_GRID_URL = 'https://api.weather.gov';

// ===========================
// Mock Data Generator (for demo purposes)
// ===========================
function generateMockAQIData(city) {
    const baseAQI = Math.floor(Math.random() * 200) + 30;
    const pm25 = Math.floor(Math.random() * 150) + 10;
    const pm10 = Math.floor(Math.random() * 250) + 20;
    const o3 = Math.floor(Math.random() * 100) + 20;
    const no2 = Math.floor(Math.random() * 80) + 10;
    const so2 = Math.floor(Math.random() * 50) + 5;
    const co = (Math.random() * 1.5 + 0.1).toFixed(2);

    return {
        aqi: baseAQI,
        pollutants: {
            'PM2.5': pm25,
            'PM10': pm10,
            'O3': o3,
            'NO2': no2,
            'SO2': so2,
            'CO': parseFloat(co)
        },
        timestamp: new Date().toISOString()
    };
}

function generateMockWeatherData(city) {
    const tempBase = { almaty: 5, bishop: 3, dushanbe: 12, ashgabat: 18, tashkent: 8, namangan: 7, bukhara: 15, khujand: 10 };
    const baseTemp = tempBase[city.id] || 10;
    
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

// ===========================
// Dust Hazard Detection
// ===========================
function detectDustHazard(weather, aqi) {
    const hazardFactors = [];
    let severityScore = 0;

    if (weather.visibility < DUST_HAZARD_THRESHOLDS.VISIBILITY_LOW) {
        hazardFactors.push({
            type: 'low_visibility',
            value: weather.visibility,
            severity: 'high'
        });
        severityScore += 3;
    }

    if (aqi.pollutants['PM10'] > DUST_HAZARD_THRESHOLDS.PM10_HIGH) {
        hazardFactors.push({
            type: 'high_pm10',
            value: aqi.pollutants['PM10'],
            severity: 'high'
        });
        severityScore += 3;
    }

    if (aqi.pollutants['PM2.5'] > DUST_HAZARD_THRESHOLDS.PM25_HIGH) {
        hazardFactors.push({
            type: 'high_pm25',
            value: aqi.pollutants['PM2.5'],
            severity: 'high'
        });
        severityScore += 2;
    }

    if (weather.windSpeed > DUST_HAZARD_THRESHOLDS.WIND_SPEED_HIGH) {
        hazardFactors.push({
            type: 'high_wind',
            value: weather.windSpeed,
            severity: 'medium'
        });
        severityScore += 2;
    }

    if (weather.description === 'Hazy' || weather.cloudiness > 80) {
        hazardFactors.push({
            type: 'hazy_conditions',
            value: weather.cloudiness,
            severity: 'medium'
        });
        severityScore += 1;
    }

    return {
        isDustHazard: severityScore >= 3,
        severityScore: severityScore,
        factors: hazardFactors,
        recommendation: generateDustHazardRecommendation(severityScore, hazardFactors)
    };
}

function generateDustHazardRecommendation(score, factors) {
    if (score < 3) return null;
    
    if (score >= 6) {
        return {
            level: 'SEVERE',
            text: '⚠️ SEVERE dust hazard. Limit outdoor activities. Wear N95 masks. Close windows and doors. Keep indoor air filtered.',
            icon: 'danger'
        };
    } else if (score >= 4) {
        return {
            level: 'HIGH',
            text: '⚠️ High dust hazard. Reduce outdoor activities. Wear masks outdoors. Monitor air quality.',
            icon: 'warning'
        };
    } else {
        return {
            level: 'MODERATE',
            text: '⚠️ Dust hazard present. Sensitive groups should limit outdoor activities.',
            icon: 'info'
        };
    }
}

// ===========================
// Data Fetching Functions
// ===========================

async function fetchCityAirQuality(city) {
    try {
        // Try to fetch from IQAir first
        if (IQAIR_API_KEY !== 'YOUR_API_KEY_HERE') {
            const url = `${IQAIR_API_URL}/feed/geo:${city.lat};${city.lng}/?token=${IQAIR_API_KEY}`;
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                if (data.data) {
                    return parseIQAirData(data.data);
                }
            }
        }
        
        // Fallback to OpenWeatherMap
        if (OPENWEATHER_API_KEY !== 'YOUR_API_KEY_HERE') {
            const url = `${OPENWEATHER_AQI_URL}?lat=${city.lat}&lon=${city.lng}&appid=${OPENWEATHER_API_KEY}`;
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                return parseOpenWeatherAQI(data);
            }
        }
        
        // Fallback to mock data
        console.warn('Using mock data for AQI');
        return generateMockAQIData(city);
    } catch (error) {
        console.error('Error fetching air quality data:', error);
        return generateMockAQIData(city);
    }
}

async function fetchCityWeather(city) {
    try {
        if (OPENWEATHER_API_KEY !== 'YOUR_API_KEY_HERE') {
            const url = `${OPENWEATHER_WEATHER_URL}?lat=${city.lat}&lon=${city.lng}&metric=true&appid=${OPENWEATHER_API_KEY}`;
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                return parseOpenWeatherData(data);
            }
        }
        
        console.warn('Using mock data for weather');
        return generateMockWeatherData(city);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        return generateMockWeatherData(city);
    }
}

// ===========================
// Data Parsing Functions
// ===========================

function parseOpenWeatherAQI(data) {
    const components = data.components || {};
    
    return {
        aqi: calculateAQI(components),
        pollutants: {
            'PM2.5': components.pm2_5 || 0,
            'PM10': components.pm10 || 0,
            'O3': components.o3 || 0,
            'NO2': components.no2 || 0,
            'SO2': components.so2 || 0,
            'CO': components.co || 0
        },
        timestamp: new Date().toISOString()
    };
}

function parseOpenWeatherData(data) {
    const weatherDesc = data.weather[0].main.toLowerCase();
    
    return {
        temperature: Math.round(data.main.temp * 10) / 10,
        feelsLike: Math.round(data.main.feels_like * 10) / 10,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Math.round(data.wind.speed * 10) / 10,
        windDirection: data.wind.deg || 0,
        cloudiness: data.clouds.all,
        visibility: Math.round(data.visibility / 1000 * 10) / 10,
        uvIndex: 0,
        description: data.weather[0].main,
        precipitation: data.rain?.['1h'] || 0,
        timestamp: new Date().toISOString()
    };
}

function parseIQAirData(data) {
    const pollutants = data.pollutants || {};
    
    return {
        aqi: data.aqi || calculateAQI(pollutants),
        pollutants: {
            'PM2.5': pollutants.PM2_5 || 0,
            'PM10': pollutants.PM10 || 0,
            'O3': pollutants.O3 || 0,
            'NO2': pollutants.NO2 || 0,
            'SO2': pollutants.SO2 || 0,
            'CO': pollutants.CO || 0
        },
        timestamp: new Date().toISOString()
    };
}

function calculateAQI(components) {
    // Simplified AQI calculation based on PM2.5
    const pm25 = components.pm2_5 || components.PM2_5 || 0;
    
    if (pm25 <= 12) return Math.round(pm25 / 12 * 50);
    else if (pm25 <= 35.4) return Math.round(50 + (pm25 - 12) / 23.4 * 50);
    else if (pm25 <= 55.4) return Math.round(100 + (pm25 - 35.4) / 20 * 50);
    else if (pm25 <= 150.4) return Math.round(150 + (pm25 - 55.4) / 95 * 50);
    else if (pm25 <= 250.4) return Math.round(200 + (pm25 - 150.4) / 100 * 100);
    else return Math.round(300 + (pm25 - 250.4) / 250.4 * 200);
}

// ===========================
// Export Functions
// ===========================

export {
    CITIES,
    AQI_CATEGORIES,
    POLLUTANTS_INFO,
    DUST_HAZARD_THRESHOLDS,
    generateMockAQIData,
    generateMockWeatherData,
    generateMockHistoricalData,
    detectDustHazard,
    generateDustHazardRecommendation,
    fetchCityAirQuality,
    fetchCityWeather,
    parseOpenWeatherAQI,
    parseOpenWeatherData,
    parseIQAirData,
    calculateAQI
};
