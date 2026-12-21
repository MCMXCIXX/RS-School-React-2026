import type { Weather } from '../SearchForm/SearchForm';

interface WeatherDashbordProps {
  weatherCity: Weather;
}

export function WeatherDashbord(props: WeatherDashbordProps) {
  const { weatherCity } = props;
  console.log(weatherCity);
  return <h2>{weatherCity.current.temperature_2m}</h2>;
}
