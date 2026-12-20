import { getWeather, type CityMatch, type Weather } from '../SearchForm/SearchForm';
import styles from './searchInputCity.module.css';
interface SearchInputCityProps {
  value: string;
  onValueChange: (newValueCity: string) => void;
  cityListData: CityMatch[];
  setWeatherCity: (currentCity: Weather) => void;
  temperatureUnit: string;
}
export function SearchInputCity(props: SearchInputCityProps) {
  const { value, onValueChange, cityListData, setWeatherCity, temperatureUnit } = props;
  return (
    <div className={styles.inputContainer}>
      <label htmlFor="inputCity">Enter city name</label>
      <input
        className={styles.input}
        type="text"
        id="inputCity"
        name=""
        value={value}
        onChange={(e) => {
          onValueChange(e.currentTarget.value);
        }}
      />
      {cityListData.length > 0 ? (
        <ul className={styles.dropdownList}>
          {cityListData.map((city) => {
            return (
              <li className={styles['dropdownList-item']} key={city.id}>
                <button
                  className={styles.dropdownButton}
                  onClick={async () =>
                    setWeatherCity(await getWeather(city.latitude, city.longitude, temperatureUnit))
                  }
                >
                  {city.name} {city.country}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
