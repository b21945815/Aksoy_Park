import { useState, useEffect } from "react";

// localStorage bozuk/elle değiştirilmiş bir değer içerirse veya tarayıcı
// erişimi engellerse (ör. bazı gizli modlar) uygulama çökmesin diye
// okuma ve yazma hataları yutulur, varsayılan değere düşülür.
function readStoredValue(key, initialState) {
  try {
    const storedValue = localStorage.getItem(key);
    return storedValue !== null ? JSON.parse(storedValue) : initialState;
  } catch {
    return initialState;
  }
}

export function useLocalStorageState(initialState, key) {
  const [value, setValue] = useState(() => readStoredValue(key, initialState));

  useEffect(
    function () {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Depolama kullanılamıyorsa tercih sadece bu oturumda geçerli kalır.
      }
    },
    [value, key]
  );

  return [value, setValue];
}
