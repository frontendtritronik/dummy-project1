import { useMutation, useQuery } from '@tanstack/react-query';
import type {
  GeoCity,
  TemperatureUnit,
  WeatherAlertSubscription,
} from '../types/weather.type';
import {
  fetchCityForecast,
  searchWeatherCities,
  subscribeWeatherAlert,
} from './weather.api';

export const weatherKeys = {
  all: ['weather'] as const,
  search: (query: string) => [...weatherKeys.all, 'search', query] as const,
  forecast: (cityId: number, unit: TemperatureUnit) =>
    [...weatherKeys.all, 'forecast', cityId, unit] as const,
};

export function useCitySearchQuery(query: string) {
  return useQuery({
    queryKey: weatherKeys.search(query),
    queryFn: () => searchWeatherCities(query),
    enabled: query.trim().length >= 2,
  });
}

export function useCityForecastQuery(
  city: GeoCity | null,
  unit: TemperatureUnit,
) {
  return useQuery({
    queryKey: weatherKeys.forecast(city?.id ?? 0, unit),
    queryFn: () =>
      fetchCityForecast({
        cityName: city!.name,
        latitude: city!.latitude,
        longitude: city!.longitude,
        unit,
      }),
    enabled: Boolean(city),
  });
}

export function useSubscribeWeatherAlertMutation() {
  return useMutation({
    mutationFn: (payload: WeatherAlertSubscription) =>
      subscribeWeatherAlert(payload),
  });
}
