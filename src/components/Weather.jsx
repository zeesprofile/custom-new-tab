
import { useEffect, useState } from 'react';

import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Droplets,
  Wind,
  RefreshCw,
  MapPin,
  Thermometer,
} from 'lucide-react';

function getWeatherInfo(code, isDay) {
  if (code === 0) {
    return { label: 'Clear sky', Icon: isDay ? Sun : Cloud };
  }

  if (code === 1) {
    return { label: 'Mainly clear', Icon: isDay ? Sun : Cloud };
  }

  if (code === 2) {
    return { label: 'Partly cloudy', Icon: CloudSun };
  }

  if (code === 3) {
    return { label: 'Overcast', Icon: Cloud };
  }

  if (code === 45 || code === 48) {
    return { label: 'Foggy', Icon: CloudFog };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { label: 'Drizzle', Icon: CloudDrizzle };
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return { label: 'Rain', Icon: CloudRain };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: 'Snow', Icon: CloudSnow };
  }

  if ([80, 81, 82].includes(code)) {
    return { label: 'Rain showers', Icon: CloudRain };
  }

  if ([95, 96, 99].includes(code)) {
    return { label: 'Thunderstorm', Icon: CloudLightning };
  }

  return { label: 'Weather unavailable', Icon: Cloud };
}

export default function Weather() {
  const geolocationAvailable =
    typeof navigator !== 'undefined' &&
    'geolocation' in navigator;

  const [coordinates, setCoordinates] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(geolocationAvailable);
  const [error, setError] = useState(
    geolocationAvailable
      ? ''
      : 'Your browser does not support location access.'
  );
  const [refreshKey, setRefreshKey] = useState(0);

  // Get the user's location
  useEffect(() => {
    if (!geolocationAvailable) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setError('');
      },
      (locationError) => {
        console.error('Location error:', locationError);

        setError(
          locationError.code === 1
            ? 'Please allow location access to see your local weather.'
            : 'Could not get your location. Please try again.'
        );

        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 600000,
      }
    );
  }, [geolocationAvailable]);

  // Fetch weather from Open-Meteo
  useEffect(() => {
    if (!coordinates) return;

    let active = true;

    async function fetchWeather() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams({
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          current:
            'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m',
          daily: 'temperature_2m_max,temperature_2m_min',
          timezone: 'auto',
          forecast_days: '1',
        });

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?${params}`
        );

        if (!response.ok) {
          throw new Error('Weather service is unavailable.');
        }

        const data = await response.json();

        if (!data.current || !data.daily) {
          throw new Error('Weather data is incomplete.');
        }

        if (active) {
          setWeather(data);
          setError('');
        }
      } catch (fetchError) {
        console.error('Weather fetch failed:', fetchError);

        if (active) {
          setError('Could not load weather. Please try again.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    // Automatically refresh every 30 minutes
    const interval = setInterval(
      fetchWeather,
      30 * 60 * 1000
    );

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [coordinates, refreshKey]);

  // Refresh weather manually
  function refreshWeather() {
    if (coordinates) {
      setRefreshKey((current) => current + 1);
      return;
    }

    if (!geolocationAvailable) {
      setError('Your browser does not support location access.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        setError(
          'Location unavailable. Please allow location access.'
        );
        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 600000,
      }
    );
  }

  const current = weather?.current;
  const daily = weather?.daily;

  const weatherInfo = current
    ? getWeatherInfo(current.weather_code, current.is_day)
    : null;

  const WeatherIcon = weatherInfo?.Icon || CloudSun;

  return (
    <section className="weather-widget">
      <div className="weather-header">
        <div className="weather-location">
          <MapPin size={16} />
          <span>Local Weather</span>
        </div>

        <button
          type="button"
          className="weather-refresh-btn"
          onClick={refreshWeather}
          disabled={loading}
          aria-label="Refresh weather"
          title="Refresh weather"
        >
          <RefreshCw
            size={17}
            className={loading ? 'weather-spinning' : ''}
          />
        </button>
      </div>

      {loading && !weather ? (
        <div className="weather-message">
          <RefreshCw
            size={24}
            className="weather-spinning"
          />
          <p>Getting your local weather...</p>
        </div>
      ) : error && !weather ? (
        <div className="weather-message">
          <CloudSun size={28} />
          <p>{error}</p>

          <button
            type="button"
            className="weather-retry-btn"
            onClick={refreshWeather}
          >
            Try Again
          </button>
        </div>
      ) : weather && current && daily ? (
        <>
          <div className="weather-main">
            <div className="weather-temperature">
              <span>
                {Math.round(current.temperature_2m)}°
              </span>

              <p>{weatherInfo.label}</p>
            </div>

            <WeatherIcon
              className="weather-main-icon"
              size={76}
              strokeWidth={1.4}
            />
          </div>

          <div className="weather-high-low">
            <span>
              H: {Math.round(daily.temperature_2m_max[0])}°
            </span>

            <span>
              L: {Math.round(daily.temperature_2m_min[0])}°
            </span>
          </div>

          <div className="weather-divider"></div>

          <div className="weather-details">
            <div className="weather-detail">
              <Thermometer size={18} />

              <div>
                <span>Feels like</span>
                <strong>
                  {Math.round(current.apparent_temperature)}°
                </strong>
              </div>
            </div>

            <div className="weather-detail">
              <Droplets size={18} />

              <div>
                <span>Humidity</span>
                <strong>
                  {current.relative_humidity_2m}%
                </strong>
              </div>
            </div>

            <div className="weather-detail">
              <Wind size={18} />

              <div>
                <span>Wind</span>
                <strong>
                  {Math.round(current.wind_speed_10m)} km/h
                </strong>
              </div>
            </div>
          </div>

          {error && (
            <p className="weather-update-error">
              Latest refresh failed. Showing previous data.
            </p>
          )}
        </>
      ) : null}
    </section>
  );
}
