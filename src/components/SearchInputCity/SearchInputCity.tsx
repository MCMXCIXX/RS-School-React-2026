import { getWeather, type CityMatch, type Weather } from '../SearchForm/SearchForm';
import styles from './searchInputCity.module.css';
interface SearchInputCityProps {
  value: string;
  onValueChange: (newValueCity: string) => void;
  cityListData: CityMatch[];
  setWeatherCity: (currentCity: Weather) => void;
}
export function SearchInputCity(props: SearchInputCityProps) {
  const { value, onValueChange, cityListData, setWeatherCity } = props;
  return (
    <div className={styles.inputContainer}>
      <label htmlFor="inputCity">Введите название города</label>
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
                    setWeatherCity(await getWeather(city.latitude, city.longitude))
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
