import React, { useState, useEffect } from 'react';

function App() {
  const [city, setCity] = useState('London');
  const [searchCity, setSearchCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mockWeatherData = {
    London: {
      current: { temp: 15, condition: 'Cloudy', humidity: 65, windSpeed: 12, icon: '☁️' },
      forecast: [
        { day: 'Mon', temp: 16, icon: '🌤️' },
        { day: 'Tue', temp: 14, icon: '🌧️' },
        { day: 'Wed', temp: 17, icon: '☀️' },
        { day: 'Thu', temp: 15, icon: '⛅' },
        { day: 'Fri', temp: 13, icon: '🌧️' }
      ]
    },
    Paris: {
      current: { temp: 18, condition: 'Sunny', humidity: 55, windSpeed: 8, icon: '☀️' },
      forecast: [
        { day: 'Mon', temp: 19, icon: '☀️' },
        { day: 'Tue', temp: 20, icon: '☀️' },
        { day: 'Wed', temp: 18, icon: '⛅' },
        { day: 'Thu', temp: 17, icon: '☁️' },
        { day: 'Fri', temp: 16, icon: '🌧️' }
      ]
    },
    'New York': {
      current: { temp: 22, condition: 'Partly Cloudy', humidity: 60, windSpeed: 15, icon: '⛅' },
      forecast: [
        { day: 'Mon', temp: 23, icon: '⛅' },
        { day: 'Tue', temp: 25, icon: '☀️' },
        { day: 'Wed', temp: 24, icon: '☀️' },
        { day: 'Thu', temp: 21, icon: '🌧️' },
        { day: 'Fri', temp: 20, icon: '⛅' }
      ]
    },
    Tokyo: {
      current: { temp: 20, condition: 'Clear', humidity: 70, windSpeed: 10, icon: '☀️' },
      forecast: [
        { day: 'Mon', temp: 21, icon: '☀️' },
        { day: 'Tue', temp: 22, icon: '⛅' },
        { day: 'Wed', temp: 19, icon: '🌧️' },
        { day: 'Thu', temp: 18, icon: '🌧️' },
        { day: 'Fri', temp: 20, icon: '⛅' }
      ]
    },
    Sydney: {
      current: { temp: 25, condition: 'Sunny', humidity: 50, windSpeed: 18, icon: '☀️' },
      forecast: [
        { day: 'Mon', temp: 26, icon: '☀️' },
        { day: 'Tue', temp: 27, icon: '☀️' },
        { day: 'Wed', temp: 25, icon: '⛅' },
        { day: 'Thu', temp: 24, icon: '⛅' },
        { day: 'Fri', temp: 23, icon: '☁️' }
      ]
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  const fetchWeather = (cityName) => {
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      const data = mockWeatherData[cityName];
      if (data) {
        setWeather(data.current);
        setForecast(data.forecast);
        setLoading(false);
      } else {
        setError('City not found. Try: London, Paris, New York, Tokyo, or Sydney');
        setLoading(false);
      }
    }, 500);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCity.trim()) {
      setCity(searchCity.trim());
      setSearchCity('');
    }
  };

  const popularCities = ['London', 'Paris', 'New York', 'Tokyo', 'Sydney'];

  return (
    <div style={styles.container}>
      <div style={styles.dashboard}>
        <header style={styles.header}>
          <h1 style={styles.title}>🌤️ Weather Dashboard</h1>
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <input
              type="text"
              placeholder="Search city..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              style={styles.searchInput}
            />
            <button type="submit" style={styles.searchButton}>Search</button>
          </form>
        </header>

        <div style={styles.quickAccess}>
          {popularCities.map((popularCity) => (
            <button
              key={popularCity}
              onClick={() => setCity(popularCity)}
              style={{
                ...styles.cityButton,
                backgroundColor: city === popularCity ? '#3b82f6' : '#e5e7eb',
                color: city === popularCity ? '#ffffff' : '#374151'
              }}
            >
              {popularCity}
            </button>
          ))}
        </div>

        {error && (
          <div style={styles.error}>{error}</div>
        )}

        {loading ? (
          <div style={styles.loading}>Loading weather data...</div>
        ) : weather ? (
          <>
            <div style={styles.currentWeather}>
              <div style={styles.cityName}>{city}</div>
              <div style={styles.weatherIcon}>{weather.icon}</div>
              <div style={styles.temperature}>{weather.temp}°C</div>
              <div style={styles.condition}>{weather.condition}</div>
              
              <div style={styles.details}>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>💧 Humidity</span>
                  <span style={styles.detailValue}>{weather.humidity}%</span>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>💨 Wind Speed</span>
                  <span style={styles.detailValue}>{weather.windSpeed} km/h</span>
                </div>
              </div>
            </div>

            <div style={styles.forecastSection}>
              <h2 style={styles.forecastTitle}>5-Day Forecast</h2>
              <div style={styles.forecastContainer}>
                {forecast.map((day, index) => (
                  <div key={index} style={styles.forecastCard}>
                    <div style={styles.forecastDay}>{day.day}</div>
                    <div style={styles.forecastIcon}>{day.icon}</div>
                    <div style={styles.forecastTemp}>{day.temp}°C</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  dashboard: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  title: {
    fontSize: '36px',
    color: '#1f2937',
    margin: '0 0 20px 0',
    fontWeight: '700'
  },
  searchForm: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginTop: '20px'
  },
  searchInput: {
    padding: '12px 20px',
    fontSize: '16px',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    width: '300px',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  searchButton: {
    padding: '12px 30px',
    fontSize: '16px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.3s'
  },
  quickAccess: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '30px'
  },
  cityButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.3s'
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    padding: '15px',
    borderRadius: '10px',
    textAlign: 'center',
    marginBottom: '20px',
    fontWeight: '500'
  },
  loading: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#6b7280',
    padding: '40px'
  },
  currentWeather: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: '#f9fafb',
    borderRadius: '15px',
    marginBottom: '30px'
  },
  cityName: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '20px'
  },
  weatherIcon: {
    fontSize: '80px',
    marginBottom: '10px'
  },
  temperature: {
    fontSize: '60px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '10px'
  },
  condition: {
    fontSize: '24px',
    color: '#6b7280',
    marginBottom: '30px'
  },
  details: {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    marginTop: '20px'
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px'
  },
  detailLabel: {
    fontSize: '16px',
    color: '#6b7280'
  },
  detailValue: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937'
  },
  forecastSection: {
    marginTop: '20px'
  },
  forecastTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '20px',
    textAlign: 'center'
  },
  forecastContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: '15px'
  },
  forecastCard: {
    backgroundColor: '#f9fafb',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer'
  },
  forecastDay: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: '10px'
  },
  forecastIcon: {
    fontSize: '40px',
    marginBottom: '10px'
  },
  forecastTemp: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1f2937'
  }
};

export default App;