interface TemperatureUnitSwitcherProps {
  setTemperatureUnit: (currentUnit: string) => void;
}

export function TemperatureUnitSwitcher(props: TemperatureUnitSwitcherProps) {
  const {setTemperatureUnit} = props;

  return (
    <div>
      <button onClick={()=> setTemperatureUnit("celsius")}>Celsius</button>
      <button onClick={()=> setTemperatureUnit("fahrenheit")}>Fahrenheit</button>
    </div>
  );
}
