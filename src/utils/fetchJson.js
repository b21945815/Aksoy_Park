// public/ altındaki statik JSON dosyalarını okumak için küçük yardımcı.
// Tarayıcının yerleşik fetch'i yeterli olduğu için axios'a gerek yok.
export async function fetchJson(url) {
  const response = await fetch(url, { headers: { Accept: "application/json" } });

  if (!response.ok) {
    throw new Error(`${url} yüklenemedi (HTTP ${response.status})`);
  }

  return response.json();
}
