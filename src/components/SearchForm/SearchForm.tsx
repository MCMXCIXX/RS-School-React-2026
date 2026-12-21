import { useState } from 'react';
import { SearchInputCity } from '../SearchInputCity/SearchInputCity';
import { WeatherDashbord } from '../WeatherDashbord/WeatherDashbord';
import { TemperatureUnitSwitcher } from '../TemperatureUnitSwitcher/TemperatureUnitSwitcher';

async function getCity(cityName: string): Promise<CityMatch[]> {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`);
  if (!response.ok) {
    throw new Error('Failed to load city');
  }
  const data: unknown = await response.json();

  if (
    typeof data === 'object' &&
    data !== null &&
    'results' in data &&
    Array.isArray(data.results)
  ) {
    return data.results;
  }

  return [];
}

export async function getWeather(latitude: number, longitude: number, temperatureUnit: string): Promise<Weather> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${temperatureUnit}`,
  );
  if (!response.ok) {
    throw new Error('Failed to load weather');
  }
  const data: Weather = await response.json();

  return data;
}

export interface CityMatch {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
}

export interface Weather {
  latitude: number;
  longitude: number;
  current_units: {
    temperature_2m: string;
  };
  current: {
    time: string;
    temperature_2m: number;
    weather_code: number;
  };
}



export function SearchForm() {
  const [cityName, setCityName] = useState('');
  const [cityListData, setCityListData] = useState<CityMatch[]>([]);
  const [weatherCity, setWeatherCity] = useState<Weather | null>(null);
  const [temperatureUnit, setTemperatureUnit] = useState<string>('celsius')
  return (
    <>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          setCityListData(await getCity(cityName));
        }}
      >
        <SearchInputCity
          value={cityName}
          onValueChange={setCityName}
          cityListData={cityListData}
          setWeatherCity={setWeatherCity}
          temperatureUnit={temperatureUnit}
        />
        <TemperatureUnitSwitcher setTemperatureUnit={setTemperatureUnit} />
        <button type="submit">Search</button>
        <p>City to search: {}</p>
      </form>
      {weatherCity ? <WeatherDashbord weatherCity={weatherCity} /> : null}
    </>
  );
}
