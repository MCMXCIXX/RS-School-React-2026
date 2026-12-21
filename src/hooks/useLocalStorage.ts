import { useEffect, useState } from "react";

export function useLocalStorage(initialValue: string) {
  const [localStorageValue, setLocalStorageValue] = useState();

  useEffect(()=>{

    const temperature = localStorage.getItem('savedLocalTemperature');
    try {
        if(temperature !== null){
            setLocalStorageValue(JSON.parse(temperature)) 
        }
       
    }
    
  })
}
