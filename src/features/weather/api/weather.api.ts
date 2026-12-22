import type {
  CityForecast,
  GeoCity,
  TemperatureUnit,
  WeatherAlertResult,
  WeatherAlertSubscription,
} from '../types/weather.type';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

interface OpenMeteoGeoResponse {
  results?: Array<{
    id: number;
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
    timezone?: string;
  }>;
}

interface OpenMeteoForecastResponse {
  current_weather?: {
    temperature: number;
    windspeed: number;
    weathercode: number;
    is_day: number;
  };
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weathercode: number[];
  };
}

export function describeWeatherCode(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 67) return 'Rainy';
  if (code <= 77) return 'Snowy';
  if (code <= 82) return 'Rain Showers';
  return 'Thunderstorm';
}

export async function searchWeatherCities(query: string): Promise<GeoCity[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const url = new URL(GEOCODING_URL);
  url.searchParams.set('name', trimmed);
  url.searchParams.set('count', '5');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error('Failed to search cities from Open-Meteo');
  }

  const data = (await res.json()) as OpenMeteoGeoResponse;
  return (data.results ?? []).map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country ?? 'Unknown',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone ?? 'UTC',
  }));
}

export async function fetchCityForecast(params: {
  cityName: string;
  latitude: number;
  longitude: number;
  unit: TemperatureUnit;
}): Promise<CityForecast> {
  const url = new URL(FORECAST_URL);
  url.searchParams.set('latitude', String(params.latitude));
  url.searchParams.set('longitude', String(params.longitude));
  url.searchParams.set('current_weather', 'true');
  url.searchParams.set(
    'daily',
    'temperature_2m_max,temperature_2m_min,weathercode',
  );
  url.searchParams.set('temperature_unit', params.unit);
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', '4');

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error('Failed to load weather forecast from Open-Meteo');
  }

  const data = (await res.json()) as OpenMeteoForecastResponse;
  const current = data.current_weather;
  if (!current) {
    throw new Error('Weather data unavailable for this location');
  }

  const times = data.daily?.time ?? [];
  const maxTemps = data.daily?.temperature_2m_max ?? [];
  const minTemps = data.daily?.temperature_2m_min ?? [];
  const codes = data.daily?.weathercode ?? [];

  return {
    cityName: params.cityName,
    temperature: current.temperature,
    windSpeed: current.windspeed,
    weatherCode: current.weathercode,
    conditionLabel: describeWeatherCode(current.weathercode),
    isDay: current.is_day === 1,
    daily: times.map((date, idx) => {
      const code = codes[idx] ?? 0;
      return {
        date,
        tempMax: maxTemps[idx] ?? current.temperature,
        tempMin: minTemps[idx] ?? current.temperature,
        weatherCode: code,
        conditionLabel: describeWeatherCode(code),
      };
    }),
  };
}

export async function subscribeWeatherAlert(
  payload: WeatherAlertSubscription,
): Promise<WeatherAlertResult> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Failed to subscribe to weather alert');
  }
  const created = (await res.json()) as { id?: number };
  return {
    subscriptionId: String(created.id ?? 'alert-1'),
    cityName: payload.cityName,
    status: 'subscribed',
  };
}
