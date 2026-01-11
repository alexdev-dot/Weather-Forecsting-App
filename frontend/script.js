class WeatherApp {
    constructor() {
        this.API_BASE_URL = 'http://localhost:3001/api';
        this.initializeElements();
        this.bindEvents();
        this.loadDefaultCity();
    }

    initializeElements() {
        // Search elements
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.locationBtn = document.getElementById('locationBtn');
        
        // State elements
        this.loadingState = document.getElementById('loadingState');
        this.errorState = document.getElementById('errorState');
        this.errorMessage = document.getElementById('errorMessage');
        
        // Current weather elements
        this.currentWeather = document.getElementById('currentWeather');
        this.cityName = document.getElementById('cityName');
        this.countryName = document.getElementById('countryName');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.temperature = document.getElementById('temperature');
        this.feelsLike = document.getElementById('feelsLike');
        this.description = document.getElementById('description');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('windSpeed');
        this.pressure = document.getElementById('pressure');
        this.visibility = document.getElementById('visibility');
        
        // Forecast elements
        this.forecastSection = document.getElementById('forecastSection');
        this.forecastContainer = document.getElementById('forecastContainer');
    }

    bindEvents() {
        this.searchBtn.addEventListener('click', () => this.searchWeather());
        this.locationBtn.addEventListener('click', () => this.getLocationWeather());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });
    }

    async loadDefaultCity() {
        // Try to get user's location, fallback to a default city
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    await this.getWeatherByCoordinates(
                        position.coords.latitude,
                        position.coords.longitude
                    );
                },
                async () => {
                    // Fallback to default city if geolocation is denied
                    await this.getWeatherByCity('London');
                }
            );
        } else {
            await this.getWeatherByCity('London');
        }
    }

    async searchWeather() {
        const city = this.cityInput.value.trim();
        if (!city) {
            this.showError('Please enter a city name');
            return;
        }
        await this.getWeatherByCity(city);
    }

    async getLocationWeather() {
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by your browser');
            return;
        }

        this.showLoading();
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                await this.getWeatherByCoordinates(
                    position.coords.latitude,
                    position.coords.longitude
                );
            },
            (error) => {
                this.hideLoading();
                let message = 'Unable to retrieve your location';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        message = 'Location permission denied. Please allow location access.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        message = 'Location information is unavailable.';
                        break;
                    case error.TIMEOUT:
                        message = 'Location request timed out.';
                        break;
                }
                this.showError(message);
            }
        );
    }

    async getWeatherByCity(city) {
        try {
            this.showLoading();
            
            // Fetch current weather and forecast in parallel
            const [currentResponse, forecastResponse] = await Promise.all([
                fetch(`${this.API_BASE_URL}/weather/current/${encodeURIComponent(city)}`),
                fetch(`${this.API_BASE_URL}/weather/forecast/${encodeURIComponent(city)}`)
            ]);

            if (!currentResponse.ok || !forecastResponse.ok) {
                throw new Error('City not found');
            }

            const currentData = await currentResponse.json();
            const forecastData = await forecastResponse.json();

            this.displayCurrentWeather(currentData);
            this.displayForecast(forecastData);
            this.hideLoading();
            
        } catch (error) {
            this.hideLoading();
            if (error.message === 'City not found') {
                this.showError('City not found. Please check the spelling and try again.');
            } else {
                this.showError('Failed to fetch weather data. Please try again.');
            }
        }
    }

    async getWeatherByCoordinates(lat, lon) {
        try {
            this.showLoading();
            
            const response = await fetch(`${this.API_BASE_URL}/weather/coordinates/${lat}/${lon}`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch weather data');
            }

            const currentData = await response.json();
            
            // Get forecast using the city name from coordinates response
            const forecastResponse = await fetch(`${this.API_BASE_URL}/weather/forecast/${encodeURIComponent(currentData.city)}`);
            const forecastData = await forecastResponse.json();

            this.displayCurrentWeather(currentData);
            this.displayForecast(forecastData);
            this.hideLoading();
            
        } catch (error) {
            this.hideLoading();
            this.showError('Failed to fetch weather data for your location.');
        }
    }

    displayCurrentWeather(data) {
        // Update location info
        this.cityName.textContent = data.city;
        this.countryName.textContent = data.country;
        
        // Update weather icon
        this.weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
        this.weatherIcon.alt = data.description;
        
        // Update temperature
        this.temperature.textContent = data.temperature;
        this.feelsLike.textContent = data.feels_like;
        this.description.textContent = data.description;
        
        // Update weather details
        this.humidity.textContent = `${data.humidity}%`;
        this.windSpeed.textContent = `${data.wind_speed} m/s`;
        this.pressure.textContent = `${data.pressure} hPa`;
        this.visibility.textContent = `${data.visibility} km`;
        
        // Show current weather section
        this.currentWeather.classList.remove('hidden');
    }

    displayForecast(data) {
        this.forecastContainer.innerHTML = '';
        
        data.forEach(day => {
            const forecastCard = this.createForecastCard(day);
            this.forecastContainer.appendChild(forecastCard);
        });
        
        this.forecastSection.classList.remove('hidden');
    }

    createForecastCard(day) {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        const date = new Date(day.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
        
        card.innerHTML = `
            <div class="forecast-date">${formattedDate}</div>
            <img src="https://openweathermap.org/img/wn/${day.icon}@2x.png" 
                 alt="${day.description}" 
                 class="forecast-icon">
            <div class="forecast-temps">
                <span class="temp-high">${day.temp_max}°</span>
                <span class="temp-low">${day.temp_min}°</span>
            </div>
            <div class="forecast-description">${day.description}</div>
            <div class="forecast-details">
                <span><i class="fas fa-tint"></i> ${day.humidity}%</span>
                <span><i class="fas fa-wind"></i> ${day.wind_speed} m/s</span>
            </div>
        `;
        
        return card;
    }

    showLoading() {
        this.loadingState.classList.remove('hidden');
        this.errorState.classList.add('hidden');
        this.currentWeather.classList.add('hidden');
        this.forecastSection.classList.add('hidden');
    }

    hideLoading() {
        this.loadingState.classList.add('hidden');
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorState.classList.remove('hidden');
        this.currentWeather.classList.add('hidden');
        this.forecastSection.classList.add('hidden');
        this.loadingState.classList.add('hidden');
    }

    hideError() {
        this.errorState.classList.add('hidden');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Add some utility functions for better UX
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
