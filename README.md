# Aksoy Park ve Kent Ekipmanları

Bu proje, Aksoy Park firması için hazırlanmış, React ve Vite kullanılarak geliştirilmiş kurumsal bir web sitesidir.

## 🛠 Kurulum ve Çalıştırma

Gereksinim: Node.js 20.19+ veya 22.12+ (LTS önerilir).

1. Bağımlılıkları yükleyin:

   ```bash
   npm install
   ```

2. Geliştirme sunucusu:

   ```bash
   npm run dev
   ```

3. Kod kontrolü ve production build:

   ```bash
   npm run lint
   npm run build
   ```

4. Yayınlama (Cloudflare Pages):

   ```bash
   npm run deploy
   ```

   (`npm run build` + `npx wrangler pages deploy dist` ile aynıdır.)

## 🔒 Güvenlik

- Bağımlılık açıklarını kontrol etmek için: `npm audit`
- Yayındaki güvenlik başlıkları `public/_headers` dosyasında tanımlıdır.
