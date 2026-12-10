# Portfolyo Sitesi — Kullanım

## Siteyi açmak
`baslat.bat` dosyasına çift tıkla → tarayıcıda http://localhost:8080 açılır.
(3D atölye ve görseller için siteyi doğrudan `index.html` ile değil, bu şekilde açmak gerekir.)

## Klasör yapısı
```
portolio/
├─ index.html              ← sayfa iskeleti (dokunmana gerek yok)
├─ data/site-data.js       ← TÜM YAZILAR: isim, hakkımda, zaman çizelgesi, yetenekler, projeler
├─ data/medya.js           ← otomatik üretilir, elle düzenleme
├─ projeler/<proje-adı>/   ← her projenin görsel / video / 3D modeli
├─ css/style.css           ← renkler ve görünüm (en üstteki :root kısmı)
├─ js/                     ← site kodu
├─ baslat.bat              ← siteyi açar
└─ medya-guncelle.bat      ← projeler klasörünü tarar
```

## Yeni proje eklemek (3 adım)
1. `projeler/` içine yeni klasör aç, örn. `projeler/hidrolik-pres`
   - Görselleri ve videoları içine at.
   - Kapak olmasını istediğin görselin adını **kapak.jpg** yap (yoksa ilk görsel kapak olur).
   - Varsa 3D modeli **.glb** olarak koy → hem detay sayfasında döndürülebilir model hem 3D atölyede kaide üzerinde görünür.
2. `data/site-data.js` içindeki `projeler` listesine şablonu kopyala, `klasor: "hidrolik-pres"` yaz.
3. `medya-guncelle.bat`'a çift tıkla (veya `baslat.bat` zaten bunu otomatik yapar).

Medyası henüz hazır olmayan projeler için `durum: "yakinda"` yaz; sitede "Yakında" etiketiyle,
şık bir yer tutucu görselle görünür. Dosyaları sonra klasöre atman yeterli.

## Düzenleme yaptıktan sonra
- Siteyi `baslat.bat` ile açtıysan sadece tarayıcıda sayfayı yenile (F5). Sunucuyu yeniden başlatmana gerek yok.
- `site-data.js`'te bir yazım hatası olursa sayfanın en üstünde **kırmızı bir şerit** çıkar ve hatanın satırını gösterir.
- En sık hata: listedeki iki öğe arasında **virgül unutmak**. Her `{ ... }` ve her `"..."` satırının sonunda virgül olmalı
  (listenin son öğesinde olmasa da olur):
  ```
  ozellikler: [
    { ad: "PLC", deger: "Fatek" },     ← virgül
    { ad: "HMI", deger: "Delta" }
  ],
  ```

## Geçici açıklamalar
`data/site-data.js` içinde **[DÜZENLE: ...]** ile başlayan satırlar benim bıraktığım sorular/notlar.
Sitede sarı kesik çizgili kutu olarak görünürler. Dosyada "DÜZENLE" diye arat, kendi metninle değiştir.

## İpuçları
- Video formatı: **.mp4 (H.264)** her tarayıcıda çalışır. Telefon .mov videolarını mp4'e çevirmek iyi olur.
- Görselleri 2000 px genişliği geçmeyecek şekilde küçültmek siteyi hızlandırır.
- Öne çıkan (geniş kart) projeler için `oneCikan: true`.
- Proje sırası = listedeki sıra (3D atölyedeki sıra da aynı).
- Her projenin kendi linki vardır: `.../#proje/klasor-adi` (paylaşılabilir).

## Yayınlamak
Klasörün tamamını GitHub Pages, Netlify veya Vercel'e yükleyebilirsin — derleme gerekmez.
