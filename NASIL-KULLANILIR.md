# Portfolyo Sitesi — Kullanım

## Siteyi açmak
`baslat.bat` dosyasına çift tıkla → tarayıcıda http://localhost:8080 açılır.
(Dünya sahnesi ve görseller için siteyi doğrudan `index.html` ile değil, bu şekilde açmak gerekir.
Dünya dokuları ve 3D kütüphanesi internetten yüklendiği için internet bağlantısı gerekir.)

## Klasör yapısı
```
portolio/
├─ index.html              ← sayfa iskeleti (dokunmana gerek yok)
├─ data/site-data.js       ← TÜM YAZILAR: isim, hakkımda, zaman çizelgesi, yetenekler, projeler
├─ data/medya.js           ← otomatik üretilir, elle düzenleme
├─ projeler/<proje-adı>/   ← her projenin görsel / video / 3D modeli
├─ css/style.css           ← renkler ve görünüm (en üstteki :root kısmı)
├─ js/                     ← site kodu (globe.js: Dünya ve yörünge kartları)
├─ baslat.bat              ← siteyi açar
└─ medya-guncelle.bat      ← projeler klasörünü tarar
```

## Yeni proje eklemek (3 adım)
1. `projeler/` içine yeni klasör aç, örn. `projeler/hidrolik-pres`
   - Görselleri ve videoları içine at.
   - Kapak olmasını istediğin görselin adını **kapak.jpg** yap (yoksa ilk görsel kapak olur).
   - Varsa 3D modeli **.glb** olarak koy → detay sayfasında döndürülebilir model olarak görünür.
   - Kapak görseli, giriş sahnesinde Dünya'nın etrafında dönen kartta da kullanılır.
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
- Proje sırası = listedeki sıra (yörüngedeki kartların sırası da aynı).
- Giriş başlığını değiştirmek için `profil` içine `girisBasligi: ["Satır 1", "Satır 2", "Satır 3"],` ekle.
- Her projenin kendi linki vardır: `.../#proje/klasor-adi` (paylaşılabilir).

## Yayınlamak
Klasörün tamamını GitHub Pages, Netlify veya Vercel'e yükleyebilirsin — derleme gerekmez.

## Sürümler (git)
- `main` dalı: şu anki tasarım (Dünya + yörünge kartları).
- `ilk-surum` etiketi: ilk tasarım (dişliler + 3D atölye). Bakmak için:
  `git switch --detach ilk-surum` — geri dönmek için: `git switch main`
