# Weather Forecast App

A modern, responsive weather forecasting application with both frontend and backend components, built with Node.js/Express backend and vanilla JavaScript frontend.

## Features

- **Current Weather Display**: Real-time weather information for any city
- **5-Day Forecast**: Extended weather forecast with daily predictions
- **Location-Based Weather**: Automatic weather detection using geolocation
- **City Search**: Search for weather in any city worldwide
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Visual feedback during data fetching

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Axios** - HTTP client for API requests
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **Vanilla JavaScript** - No frameworks required
- **CSS3** - Modern styling with animations
- **HTML5** - Semantic markup
- **Font Awesome** - Icon library
- **Google Fonts** - Typography

### API
- **OpenWeatherMap API** - Weather data provider

## Project Structure

```
weather-app/
├── backend/
│   ├── package.json          # Backend dependencies
│   ├── server.js             # Express server and API routes
│   ├── .env.example          # Environment variables template
│   └── node_modules/         # Installed dependencies
├── frontend/
│   ├── index.html            # Main HTML file
│   ├── styles.css            # Styles and animations
│   └── script.js             # Frontend JavaScript logic
└── README.md                 # This file
```

## Quick Start

**For immediate testing:**
1. Backend is already configured and running on `http://localhost:3001`
2. Open `frontend/index.html` in your browser
3. The app will automatically load weather for your location or default to London

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)
- OpenWeatherMap API key (free)

### 1. Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Edit the `.env` file and add your API key:
   ```
   OPENWEATHER_API_KEY=your_actual_api_key_here
   PORT=3001
   NODE_ENV=development
   ```
   
   **Important**: Make sure to replace `your_actual_api_key_here` with your actual OpenWeatherMap API key.

5. Start the backend server:
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

The backend server will run on `http://localhost:3001`

### 3. Frontend Setup

**Option 1: Direct Browser Access (Easiest)**
1. Open the `frontend/index.html` file directly in your web browser:
   - Double-click the file or right-click → "Open with" → your browser

**Option 2: Static File Server**
1. Use any static file server:
   ```bash
   cd frontend
   npx serve . --port 8000
   # or
   python -m http.server 8000
   ```

**Option 3: VS Code Live Server**
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

The frontend will be available at `http://localhost:8000` (or whichever port you choose).

## API Endpoints

### Current Weather
```
GET /api/weather/current/:city
```
Returns current weather data for the specified city.

### Weather Forecast
```
GET /api/weather/forecast/:city
```
Returns 5-day weather forecast for the specified city.

### Weather by Coordinates
```
GET /api/weather/coordinates/:lat/:lon
```
Returns current weather data for the specified latitude and longitude.

### Health Check
```
GET /api/health
```
Returns server health status.

## Usage

1. **Search by City**: Type a city name in the search box and press Enter or click the search button.

2. **Use Current Location**: Click the location button to get weather for your current location (requires geolocation permission).

3. **View Forecast**: Scroll down to see the 5-day forecast with temperature ranges and weather conditions.

4. **Weather Details**: View detailed information including humidity, wind speed, pressure, and visibility.

## Features Breakdown

### Current Weather Display
- City and country information
- Current temperature with "feels like" temperature
- Weather description and icon
- Detailed metrics: humidity, wind speed, pressure, visibility

### 5-Day Forecast
- Daily weather cards with date information
- High and low temperatures
- Weather icons and descriptions
- Humidity and wind speed for each day

### User Experience
- Loading animations during data fetching
- Error messages for invalid cities or network issues
- Responsive design for mobile and desktop
- Smooth transitions and hover effects
- Auto-detection of user's location on page load

## Troubleshooting

### Common Issues

1. **"City not found" error**
   - Check the spelling of the city name
   - Try using the full city name with country (e.g., "London, UK")

2. **"Failed to fetch weather data" error**
   - Verify your OpenWeatherMap API key is correctly set in the `.env` file
   - Check your internet connection
   - Ensure the backend server is running

3. **CORS errors**
   - Make sure the backend server is running on port 3001
   - Check that the frontend is making requests to the correct URL

4. **Geolocation not working**
   - Ensure you've granted location permissions to your browser
   - Some browsers require HTTPS for geolocation features

### Development Tips

- Use the browser's developer tools to debug network requests
- Check the backend console for any error messages
- The API has rate limits (1000 calls/day for free tier)
- If the API key shows 401 errors, verify it's correctly set in the `.env` file
- Restart the backend server after changing the `.env` file

## Project Status

✅ **Backend**: Fully functional with OpenWeatherMap API integration
✅ **Frontend**: Complete with modern UI and responsive design
✅ **API Integration**: Working with real weather data
✅ **Error Handling**: Comprehensive error messages and loading states
✅ **Documentation**: Complete setup and usage instructions

The weather app is **production-ready** and can be deployed immediately.

## License

This project is licensed under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons by [Font Awesome](https://fontawesome.com/)
- Fonts by [Google Fonts](https://fonts.google.com/)
