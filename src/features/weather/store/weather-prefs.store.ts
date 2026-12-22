import { create } from 'zustand';
import type { GeoCity, TemperatureUnit } from '../types/weather.type';

export const DEFAULT_CITY: GeoCity = {
  id: 1642911,
  name: 'Jakarta',
  country: 'Indonesia',
  latitude: -6.2146,
  longitude: 106.8451,
  timezone: 'Asia/Jakarta',
};

export interface WeatherPrefsState {
  unit: TemperatureUnit;
  selectedCity: GeoCity;
  pinnedCities: GeoCity[];
  toggleUnit: () => void;
  selectCity: (city: GeoCity) => void;
  togglePinCity: (city: GeoCity) => void;
}

export const useWeatherPrefsStore = create<WeatherPrefsState>((set) => ({
  unit: 'celsius',
  selectedCity: DEFAULT_CITY,
  pinnedCities: [
    DEFAULT_CITY,
    {
      id: 1850147,
      name: 'Tokyo',
      country: 'Japan',
      latitude: 35.6895,
      longitude: 139.6917,
      timezone: 'Asia/Tokyo',
    },
    {
      id: 1880252,
      name: 'Singapore',
      country: 'Singapore',
      latitude: 1.2897,
      longitude: 103.8501,
      timezone: 'Asia/Singapore',
    },
  ],
  toggleUnit: () =>
    set((state) => ({
      unit: state.unit === 'celsius' ? 'fahrenheit' : 'celsius',
    })),
  selectCity: (city) => set({ selectedCity: city }),
  togglePinCity: (city) =>
    set((state) => {
      const exists = state.pinnedCities.some((item) => item.id === city.id);
      return {
        pinnedCities: exists
          ? state.pinnedCities.filter((item) => item.id !== city.id)
          : [...state.pinnedCities, city],
      };
    }),
}));
