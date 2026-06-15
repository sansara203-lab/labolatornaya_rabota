import React, {useEffect} from "react"
function useLocalStorage(Key, initialValue){
const [value,setValue] = useState(() => {
  const storedValue = window.localStorage.getItem(key);
  if  (storedValue !== null) {
    return JSON.parse(storedValue);
  }
  return initiolValue;
});
const setStoredValue = (newValue) => {
  try {
    const serializedValue = (newValue) => {
      try {
        const serializedValue = JSON.stringify (newvalue);
        window.localStorage.setItem (key, serializedValue);
        setValue(newValue);
      } catch (err) {
        console.error('Ошибка при сохранении')
    }
  }
}

export default App
