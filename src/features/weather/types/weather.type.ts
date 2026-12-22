export type TemperatureUnit = 'celsius' | 'fahrenheit';

export interface GeoCity {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface DailyForecastItem {
  date: string;
  tempMax: number;
  tempMin: number;
  weatherCode: number;
  conditionLabel: string;
}

export interface CityForecast {
  cityName: string;
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  conditionLabel: string;
  isDay: boolean;
  daily: DailyForecastItem[];
}

export interface WeatherAlertSubscription {
  email: string;
  cityName: string;
  thresholdCelsius: number;
}

export interface WeatherAlertResult {
  subscriptionId: string;
  cityName: string;
  status: 'subscribed';
}
