import { useEffect, useState } from "react";

export const useLocalStorageState = (key) => {
  const [value, setValue] = useState(() => {
    const StorageData = localStorage.getItem(key);
    return StorageData ? JSON.parse(StorageData) : []
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value]);

  return [value, setValue]
};
