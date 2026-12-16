import { useState } from 'react';
import { SearchInputCity } from '../SearchInputCity/SearchInputCity';
import { WeatherDashbord } from '../WeatherDashbord/WeatherDashbord';

async function getCity(cityName: string): Promise<CityMatch[]> {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`);
  if (!response.ok) {
    throw new Error('Не удалось загрузить город');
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

export async function getWeather(latitude: number, longitude: number): Promise<Weather> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`,
  );
  if (!response.ok) {
    throw new Error('Не удалось загрузить погоду');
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
        />

        <button type="submit"> отправить</button>
        <p>город для поиска {}</p>
      </form>
      {weatherCity ? <WeatherDashbord weatherCity={weatherCity} /> : null}
    </>
  );
}
