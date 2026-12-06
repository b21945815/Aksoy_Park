// Kartlarda ve küçük önizlemelerde, AksoyParkImages deposundaki
// orijinal JPEG yerine thumbs/ klasöründeki 720 px WebP kopyayı kullanır.
// Küçük kopya yüklenemezse <img> otomatik olarak orijinale döner.
const IMAGE_BASE =
  'https://raw.githubusercontent.com/b21945815/AksoyParkImages/refs/heads/main/'
const JPEG_EXT = /\.jpe?g$/i

export function thumbUrl (url) {
  if (typeof url !== 'string' || !url.startsWith(IMAGE_BASE)) return url
  const rel = url.slice(IMAGE_BASE.length)
  if (!JPEG_EXT.test(rel) || rel.startsWith('thumbs/')) return url
  return `${IMAGE_BASE}thumbs/${rel.replace(JPEG_EXT, '.webp')}`
}

// <img {...thumbProps(url)} />: src küçük kopya, hata olursa orijinal.
export function thumbProps (url) {
  const src = thumbUrl(url)
  if (src === url) return { src }
  return {
    src,
    onError: event => {
      const img = event.currentTarget
      // Aynı orijinal için yalnızca bir kez dene (orijinal de bozuksa döngü olmasın).
      if (img.dataset.fallbackFor === url) return
      img.dataset.fallbackFor = url
      img.src = url
    }
  }
}
