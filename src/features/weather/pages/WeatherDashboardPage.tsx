import { zodResolver } from '@hookform/resolvers/zod';
import { Bell, MapPin, Search } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  useCitySearchQuery,
  useSubscribeWeatherAlertMutation,
} from '../api/weather.queries';
import { CityForecastCard } from '../components/CityForecastCard';
import { useWeatherPrefsStore } from '../store/weather-prefs.store';

const alertSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  thresholdCelsius: z.coerce.number().min(-30).max(55),
});

type AlertFormValues = z.infer<typeof alertSchema>;

export function WeatherDashboardPage() {
  const [searchText, setSearchText] = useState('');
  const selectedCity = useWeatherPrefsStore((state) => state.selectedCity);
  const pinnedCities = useWeatherPrefsStore((state) => state.pinnedCities);
  const selectCity = useWeatherPrefsStore((state) => state.selectCity);

  const searchQuery = useCitySearchQuery(searchText);
  const alertMutation = useSubscribeWeatherAlertMutation();

  const form = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: {
      email: '',
      thresholdCelsius: 32,
    },
  });

  const handleSubscribe = form.handleSubmit(async (values) => {
    try {
      await alertMutation.mutateAsync({
        email: values.email,
        cityName: selectedCity.name,
        thresholdCelsius: values.thresholdCelsius,
      });
      toast.success('Weather alert subscription saved.');
      form.reset();
    } catch {
      toast.error('Could not save weather alert.');
    }
  });

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <span className="eyebrow">Live Open API Integration</span>
          <h1>Weather Intelligence</h1>
          <p className="muted-text">
            Powered by Open-Meteo Geocoding &amp; Forecast APIs (no API key
            required).
          </p>
        </div>
      </section>

      <div className="two-col-grid">
        <div className="col-stack">
          <Card>
            <CardHeader>
              <h2 className="section-title">
                <Search size={16} aria-hidden="true" />
                Find a City
              </h2>
            </CardHeader>
            <CardContent>
              <label htmlFor="city-search-input" className="field-label">
                City name
              </label>
              <Input
                id="city-search-input"
                placeholder="Search city (e.g. Bandung, London, Seoul)"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              <div className="pill-row" aria-label="Pinned cities">
                {pinnedCities.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    className={`city-pill ${city.id === selectedCity.id ? 'city-pill--active' : ''}`}
                    onClick={() => selectCity(city)}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    {city.name}
                  </button>
                ))}
              </div>

              {searchQuery.isLoading && (
                <p className="muted-text">Searching cities...</p>
              )}

              {searchQuery.data && searchQuery.data.length === 0 && (
                <p className="muted-text">No matching cities found.</p>
              )}

              {searchQuery.data && searchQuery.data.length > 0 && (
                <ul className="search-results" aria-label="City results">
                  {searchQuery.data.map((city) => (
                    <li key={city.id}>
                      <button
                        type="button"
                        className="search-result-btn"
                        onClick={() => {
                          selectCity(city);
                          setSearchText('');
                        }}
                      >
                        <strong>{city.name}</strong>
                        <span>{city.country}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="section-title">
                <Bell size={16} aria-hidden="true" />
                Heat Alert Subscription
              </h2>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={handleSubscribe} className="form-stack">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Alert Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="ops@example.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="thresholdCelsius"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Alert Threshold (°C)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" disabled={alertMutation.isPending}>
                    {alertMutation.isPending
                      ? 'Saving Alert...'
                      : 'Subscribe Alert'}
                  </Button>

                  {alertMutation.isSuccess && (
                    <p className="success-text">
                      Alert active for {alertMutation.data.cityName}.
                    </p>
                  )}
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <CityForecastCard city={selectedCity} />
      </div>
    </div>
  );
}
