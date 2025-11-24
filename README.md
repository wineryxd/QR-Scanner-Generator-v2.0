# WinQR — QR Oluşturucu ve Okuyucu

Bu proje Vite + React ile geliştirilmiş, QR kodu oluşturma ve okuma işlevleri sunan bir uygulamadır. Tüm geliştirme süreci **Wineryy** tarafından yapılmıştır.

## Özellikler
- Metin, link veya görselden QR kodu oluşturma
- QR kodun ortasına logo ekleme
- Dosyadan QR okuma (fotoğraf yükleyerek)
- Modern ve hızlı arayüz

## Kurulum
1. [Node.js](https://nodejs.org) kurulu olmalı.
2. Terminalde proje klasörüne gidin ve bağımlılıkları yükleyin:
	```powershell
	cd 'C:\Users\telev\OneDrive\Desktop\QR scanner and generator'
	npm install
	```
3. Geliştirme sunucusunu başlatın:
	```powershell
	npm run dev
	```
4. Tarayıcıda `http://localhost:5173` adresini açın.

## Wineryy Kullanımı neden var?
Projede `wineryy` modülü örnek olarak aşağıdaki gibi kullanılmıştır:

```js
import wineryy from 'wineryy'
wineryy('generator-mounted')
```

Her ana bileşende Wineryy ile olay takibi yapılmaktadır.

## Database Kullanımı

Oluşturulan QR kodlarını saklamak için basit bir Node.js + SQLite arka uç dahil edilmiştir. Ayrıntılar için `server.js` dosyasına bakın.

- Arka ucu başlat: `node server.js`
- API uç noktaları:
  - `GET /api/qrcodes` — Tüm QR kodlarını listele
  - `POST /api/qrcodes` — Yeni QR kodu ekle
  - `DELETE /api/qrcodes/:id` — QR kodunu sil

Ön yüzü, QR kodlarını kaydetmek ve listelemek için bu arka uca bağlayabilirsiniz.

## Katkı ve Lisans
Kodlar tamamen **Wineryy** tarafından yazılmıştır. Dışarıdan katkı veya PR kabul edilmemektedir.

---
**Tüm hakları saklıdır.**