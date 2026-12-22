import { CloudSun, RefreshCw, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useCityForecastQuery } from '../api/weather.queries';
import { useWeatherPrefsStore } from '../store/weather-prefs.store';
import type { GeoCity } from '../types/weather.type';
import { WeatherMetricBadge } from './WeatherMetricBadge';

export interface CityForecastCardProps {
  city: GeoCity;
}

export function CityForecastCard({ city }: CityForecastCardProps) {
  const unit = useWeatherPrefsStore((state) => state.unit);
  const toggleUnit = useWeatherPrefsStore((state) => state.toggleUnit);
  const forecastQuery = useCityForecastQuery(city, unit);
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  if (forecastQuery.isLoading) {
    return (
      <Card className="weather-card">
        <CardContent>
          <p className="muted-text">Loading live forecast...</p>
        </CardContent>
      </Card>
    );
  }

  if (forecastQuery.isError) {
    return (
      <Card className="weather-card">
        <CardContent>
          <p className="error-text">Unable to fetch weather forecast.</p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void forecastQuery.refetch()}
          >
            <RefreshCw size={14} aria-hidden="true" />
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  const forecast = forecastQuery.data;
  if (!forecast) {
    return (
      <Card className="weather-card">
        <CardContent>
          <p className="muted-text">No forecast data available.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="weather-card">
      <CardHeader className="weather-card__header">
        <div>
          <span className="eyebrow">Open-Meteo Live Forecast</span>
          <h2 className="weather-card__city">{forecast.cityName}</h2>
          <p className="muted-text">{forecast.conditionLabel}</p>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={toggleUnit}>
          {unit === 'celsius' ? 'Switch to °F' : 'Switch to °C'}
        </Button>
      </CardHeader>

      <CardContent>
        <div className="weather-hero">
          <div className="weather-hero__temp">
            <CloudSun size={32} aria-hidden="true" />
            <span>
              {Math.round(forecast.temperature)}
              {unitSymbol}
            </span>
          </div>

          <div className="weather-metrics">
            <WeatherMetricBadge
              label="Wind"
              value={`${forecast.windSpeed} km/h`}
              tone="cool"
            />
            <WeatherMetricBadge
              label="Cycle"
              value={forecast.isDay ? 'Daytime' : 'Nighttime'}
              tone="warm"
            />
          </div>
        </div>

        {forecast.daily.length > 0 && (
          <div className="forecast-grid" aria-label="4-day forecast">
            {forecast.daily.map((day) => (
              <div key={day.date} className="forecast-day">
                <span className="forecast-day__date">{day.date}</span>
                <span className="forecast-day__cond">{day.conditionLabel}</span>
                <strong className="forecast-day__range">
                  <Wind size={12} aria-hidden="true" />
                  {Math.round(day.tempMin)}° / {Math.round(day.tempMax)}°
                </strong>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
