# Webhook Panel (Next.js)

Bu proje basit bir webhook listener ve küçük bir web paneli içerir.

**Dosyalar:**
- `pages/api/webhook.js` : Webhook POST alır ve bellekte saklar.
- `pages/api/data.js` : Saklanan webhookları JSON olarak döner.
- `pages/index.js` : Basit web arayüzü; 2s'de bir API'yi sorgular.

## Local çalıştırma
1. Node.js (16+ veya 18+) yüklü olmalı.
2. `npm install`
3. `npm run dev`
4. Tarayıcıda `http://localhost:3000` aç.

## Deploy (özet)
- Git'e push et ve Vercel ile bağla (Vercel otomatik olarak Next.js projeni algılar). Daha fazla bilgi: Vercel docs.
- Alternatif: `npm i -g vercel` ve `vercel` CLI ile deploy et.
