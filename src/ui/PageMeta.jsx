import { useLocation } from 'react-router-dom'

// Her sayfa için <title> ve canonical adres. React 19 bunları <head>'e taşır.
// Canonical, sorgu parametrelerini (?category=...) ve sondaki "/" işaretini
// atar; böylece Google aynı sayfanın farklı adreslerini tek sayfa sayar.
const SITE_URL = 'https://aksoypark.com.tr'
// Ana sayfa başlığı index.html'deki <title> ile aynı tutulmalı.
const HOME_TITLE =
  'Aksoy Park | Peyzaj, Çocuk Oyun Grupları ve Kent Ekipmanları'
const PAGE_TITLES = {
  '/works': 'Çalışmalarımız',
  '/examples': 'Örnekler'
}
const PRODUCT_PREFIX = '/childrenParkProduct/'

function safeDecode (value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export default function PageMeta () {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  const pageName = PAGE_TITLES[path] ??
    (path.startsWith(PRODUCT_PREFIX) ? safeDecode(path.split('/').pop()) : null)

  return (
    <>
      <title>{pageName ? `${pageName} | Aksoy Park` : HOME_TITLE}</title>
      <link rel='canonical' href={SITE_URL + path} />
    </>
  )
}
