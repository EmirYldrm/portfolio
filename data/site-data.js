/* =====================================================================
   SİTE VERİLERİ — Sitedeki tüm yazılar buradan gelir.
   Bu dosyayı herhangi bir metin editörüyle (VS Code, Not Defteri) düzenle.
   Kural: tırnak işaretlerini ("...") ve virgülleri silme.
   ===================================================================== */

window.SITE = {

  /* ---------------- KİŞİSEL BİLGİLER ---------------- */
  profil: {
    ad: "Emir Yıldırım",
    unvan: "Bilgisayar Mühendisi | Robotik, Endüstriyel Otomasyon & Gömülü Sistemler",
    // Giriş ekranı: üstteki küçük etiket, büyük başlık (her öğe bir satır) ve hemen altındaki alt başlık
    girisEtiketi: "Akil Endüstri · Kurucu Ortak",
    girisBasligi: ["Bilgisayar", "mühendisi"],
    girisAltBaslik: ["Robotik,", "Endüstriyel Otomasyon &", "Gömülü Sistemler"],
    kisaTanitim:
      "Endüstriyel makinelerin yazılım, PLC, otomasyon ve elektrik panosu tarafını tasarlıyor, montajını ve devreye alınmasını yapıyorum.",
    hakkimda: [
      "Konya Teknik Üniversitesi Bilgisayar Mühendisliği mezunuyum. 2023'ten beri kurucu ortağı olduğum Akil Endüstri'de yazılım bölümünü yönetiyor, makinelerimizin elektronik ve yazılım tarafını geliştiriyorum.",
      "Lisedeyken ses ile kontrol edilen bir protez kol geliştirdik ve 15 Temmuz Gazisi Üzeyir Civan'a teslim ettik. Bugün TÜBİTAK 1507 kapsamında adaptif dikiş takibi yapan, kapalı çevrim kontrollü bir kaynak robotu üzerinde çalışıyorum.",
      "Mühendisliğin dışında okçuluk, tambur ve astronomi ile ilgileniyorum."
    ],
    konum: "Konya, Türkiye",
    eposta: "yildirimemir149@gmail.com",
    telefon: "507 329 34 69",                // Sitede görünsün istersen: "+90 5xx xxx xx xx"
    cvDosyasi: "",              // örn: "cv.pdf" — klasöre koyup adını yaz, "CV'yi indir" butonu çıkar
    linkler: [
      { ad: "LinkedIn", url: "https://www.linkedin.com/in/emir-y%C4%B1ld%C4%B1r%C4%B1m-b8a92a248" },
      { ad: "GitHub",   url: "https://github.com/EmirYldrm" },
      { ad: "Akil Endüstri", url: "https://www.akilendustri.com/" },
      { ad: "HackerRank Sertifikası", url: "https://www.hackerrank.com/certificates/cb48d1fcbb65" }
    ]
  },

  /* ---------------- ÜST KISIMDAKİ SAYILAR ---------------- */
  // "auto" yazarsan proje sayısı otomatik hesaplanır.
  istatistikler: [
    { deger: "auto", etiket: "Proje" },
    { deger: "3+",   etiket: "Yıl sektör deneyimi" },
    { deger: "5",    etiket: "Programlama dili" }
  ],

  /* ---------------- ZAMAN ÇİZELGESİ (CV) ---------------- */
  // tur: "egitim" | "is" | "odul" | "proje"     link: isteğe bağlı
  zamanCizelgesi: [
    {
      tarih: "Tem 2026 — Ağu 2026",
      baslik: "Stajyer — Robot Sistemleri Ar-Ge",
      kurum: "Zenopix Smart Solutions, Konya",
      tur: "is",
      aciklama: "Robot Sistemleri Ar-Ge biriminde stajımı gerçekleştirdim."
    },
    {
      tarih: "Tem 2026 — Devam",
      baslik: "Adaptif Dikiş Takipli Kaynak Robotu",
      kurum: "TÜBİTAK 1507 Projesi · Akil Endüstri",
      tur: "proje",
      aciklama: "Büyük çalışma uzaylı kaynak işlemleri için adaptif dikiş takibi ve kapalı çevrim kontrollü kaynak robotu tasarımı ve prototip imalatı. Görevim: Elektronik ve Yazılım Sorumlusu."
    },
    {
      tarih: "Mar 2023 — Devam",
      baslik: "Kurucu Ortak — Yazılım Bölümü Sorumlusu",
      kurum: "Akil Endüstri, Konya",
      tur: "is",
      aciklama: "Yazılım geliştirme ve yönetim konularında liderlik ediyorum. Şirketin teknolojik stratejilerini belirleyerek yazılım projelerini planlıyor ve ekibin başarılı şekilde uygulamasını sağlıyorum.",
      link: "https://www.akilendustri.com/"
    },
    {
      tarih: "Ağu 2022 — Eyl 2022",
      baslik: "Stajyer — Yazılım Mimarisi",
      kurum: "TÜBİTAK-SAGE, Ankara",
      tur: "is",
      aciklama: "Yazılım Mimarisi biriminde stajımı gerçekleştirdim."
    },
    {
      tarih: "2020 — 2026",
      baslik: "Bilgisayar Mühendisliği — Mezun",
      kurum: "Konya Teknik Üniversitesi",
      tur: "egitim",
      aciklama: "Genel ortalama 3,23 / 4,00. Yüksek Onur Belgesi (2020–2021 Güz), Onur Belgesi (2020–2021 Bahar, 2021–2022 Güz)."
    },
    {
      tarih: "Lise dönemi",
      baslik: "Hackathon Proje Yarışması — İkincilik",
      kurum: "Mevlana Kalkınma Ajansı",
      tur: "odul",
      aciklama: "Ses ile kontrol edilebilen Protez Kol projesiyle ikincilik ödülü."
    },
    {
      tarih: "2015 — 2020",
      baslik: "Lise",
      kurum: "Tahir Büyükkörükçü AİHL, Konya",
      tur: "egitim",
      aciklama: "Ses ile kontrol edilen protez kol projesinde elektronik devre tasarımı ve yazılımı üstlendim; kol 15 Temmuz Gazisi Üzeyir Civan'a teslim edildi. Lise öğrencilerine programlamaya giriş eğitimi verdim (eğitmen)."
    }
  ],

  /* ---------------- YETENEKLER ---------------- */
  yetenekler: [
    { grup: "Programlama",           liste: ["C", "C++", "Java", "JavaFX", "C#", "Python"] },
    { grup: "Elektronik & Robotik",  liste: ["Elektronik devre tasarımı", "Gömülü yazılım", "Robot sistemleri", "Kapalı çevrim kontrol"] },
    { grup: "Mühendislik",           liste: ["Yazılım mimarisi", "Proje yönetimi", "Ar-Ge", "Prototip geliştirme"] },
    { grup: "Diller",                liste: ["Türkçe — ana dil", "İngilizce — YDS 67,5", "Arapça"] }
  ],

  /* ---------------- PROJELER ----------------
     YENİ PROJE EKLEMEK İÇİN:
       1) "projeler" klasörünün içinde yeni bir klasör aç (örn: projeler/konveyor-hatti)
       2) Görsel ve videolarını o klasöre at. Kapak olmasını istediğin görsele "kapak.jpg" adını ver.
          (İstersen 3D model: "model.glb")
       3) Aşağıdaki şablonu kopyalayıp listeye ekle, "klasor" alanına klasör adını yaz.
       4) "medya-guncelle.bat" dosyasına çift tıkla (dosya listesini otomatik çıkarır).

     durum: "tamamlandi" | "devam" | "yakinda"
       — "yakinda": henüz medyası hazır olmayan projeler için. Sitede "Yakında" etiketiyle görünür.

     ŞABLON:
     {
       klasor: "klasor-adi",
       baslik: "Proje Adı",
       yil: "2025",
       kategori: "Otomasyon",
       durum: "tamamlandi",
       ozet: "Kartta görünen tek cümlelik açıklama.",
       aciklama: ["Detay sayfasındaki 1. paragraf.", "2. paragraf."],
       teknolojiler: ["SolidWorks", "Arduino"],
       ozellikler: [ { ad: "Boyut", deger: "600×400 mm" } ],
       youtube: ["VIDEO_ID"],                         // isteğe bağlı: YouTube videoları
       linkler: [ { ad: "Haber", url: "https://..." } ], // isteğe bağlı
       oneCikan: false
     },
  -------------------------------------------- */
  projeler: [
    {
      klasor: "5-eksen-kaynak-robotu",
      baslik: "5 Eksen Kaynak Robotu",
      yil: "2026",
      kategori: "Kaynak",
      durum: "tamamlandi",
      ozet: "Çelik kapı üretiiminde kullanılmak üzere 8mt lineer eksende hareket eden, operatör panelli 5 eksenli kaynak robotu.",
      aciklama: [
        "Uzun çelik konstrüksiyon ve şase parçalarının kaynağı için geliştirilen, 8mt lineer eksen üzerinde ilerleyen 5 eksenli kaynak robotu. İş parçası döner fikstürlerle tutuluyor; operatör, dokunmatik panelden programı seçip kaynak sürecini başlatıyor.",
        ""
      ],
      teknolojiler: ["Robotik", "Hareket kontrolü", "HMI", "Kaynak otomasyonu"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "5 (X, Y, Z, A, C)" },
        { ad: "Çalışma Ölçüleri", deger: "8000mm, 1400mm, 800mm" },
        { ad: "Motor Tipi", deger: "İnovance Absolute Servo Motor" },
        { ad: "Kaynak Tipi", deger: "Gazaltı Kaynak" },
        { ad: "Uygulama", deger: "Profil / şase kaynağı" },
        { ad: "Firma", deger: "Akil Endüstri" }
      ],
      oneCikan: true
    },
    {
      klasor: "6-eksen-kaynak-taslama-robotu",
      baslik: "6 Eksen Kaynak ve Taşlama Robotu",
      yil: "2026",
      kategori: "Kaynak",
      durum: "devam",
      ozet: "Aynı gantri üzerinde hem kaynak hem taşlama yapabilen 6 eksenli robot sistemi.",
      aciklama: [
        "Kaynak torcu ve taşlama ünitesini aynı gantri yapısında birleştiren 6 eksenli robot. Paslanmaz hazne / tank gibi parçaların köşe kaynaklarını yaptıktan sonra kaynak dikişlerini taşlayarak yüzeyi bitiriyor.",
        "[DÜZENLE: Bu makine TÜBİTAK 1507 kapsamındaki adaptif dikiş takipli kaynak robotu mu? Öyleyse iki kartı birleştirelim. Görevin ve teknik detaylar.]"
      ],
      teknolojiler: ["Robotik", "Gantri sistemi", "Kaynak", "Taşlama"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "6" },
        { ad: "Çalışma Ölçüleri", deger: "2000mm, 400mm, 1600mm" },
        { ad: "Motor Tipi", deger: "İnovance Absolute Servo Motor" },
        { ad: "İşlemler", deger: "Kaynak + taşlama" },
        { ad: "Firma", deger: "Akil Endüstri" }
      ],
      oneCikan: false
    },
    {
      klasor: "gantry-cnc-besleme",
      baslik: "4 Eksen Gantri CNC Besleme Robotu",
      yil: "2026",
      kategori: "Robotik",
      durum: "tamamlandi",
      ozet: "CNC torna tezgâhına parça yükleyip boşaltan 4 eksenli gantri besleme robotu.",
      aciklama: [
        "CNC torna tezgâhının üzerine kurulan, ham parçayı aynaya takıp işlenmiş parçayı alan 4 eksenli gantri robot. Operatörsüz, seri üretimde tezgâhın sürekli çalışmasını sağlıyor.",
        
      ],
      teknolojiler: ["Gantri robot", "CNC entegrasyonu", "Pnömatik tutucu", "Hareket kontrolü"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "4" },
        { ad: "Çalışma Ölçüleri", deger: "2000mm, 400mm, 1600mm" },
        { ad: "Motor Tipi", deger: "İnovance Absolute Servo Motor" },
        { ad: "Uygulama", deger: "CNC torna besleme" },
        { ad: "Firma", deger: "Akil Endüstri" }
      ],
      oneCikan: false
    },
    {
      klasor: "silindirik-pick-and-place",
      baslik: "4 Eksen Silindirik Pick & Place",
      yil: "2026",
      kategori: "Robotik",
      durum: "tamamlandi",
      ozet: "Pres hattında parçaları alıp kalıba yerleştiren silindirik koordinatlı 4 eksenli robot.",
      aciklama: [
        "Silindirik koordinat sisteminde çalışan, pres hattında parçaları besleme oluğundan alıp kalıba yerleştiren 4 eksenli pick & place robotu.",
        
      ],
      teknolojiler: ["Robotik", "Pnömatik", "Pres otomasyonu"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "4" },
        { ad: "Kinematik", deger: "Silindirik" },
        { ad: "Firma", deger: "Akil Endüstri" }
      ],
      oneCikan: false
    },
    {
      klasor: "medikal-asansor",
      baslik: "Medikal Asansör Sistemi",
      yil: "2026",
      kategori: "Medikal",
      durum: "tamamlandi",
      ozet: "Makaslı mekanizmayla yükselip alçalan, ekrandan kontrol edilen tekerlekli medikal kaldırma platformu.",
      aciklama: [
        "Paslanmaz gövdeli, çift makaslı mekanizmayla platformu yükseltip alçaltan, tekerlekli medikal asansör sistemi. Yükseklik, gövde üzerindeki ekranlı kontrol panelinden ayarlanıyor.",
        
      ],
      teknolojiler: ["Makaslı mekanizma", "Motor kontrolü", "HMI"],
      ozellikler: [
        { ad: "Mekanizma", deger: "Çift makas" },
        { ad: "Kontrol", deger: "Ekranlı panel" }
      ],
      oneCikan: false
    },
    {
      klasor: "kaynak-robotu",
      baslik: "Adaptif Dikiş Takipli Kaynak Robotu",
      yil: "2026",
      kategori: "Kaynak",
      durum: "devam",
      ozet: "Büyük çalışma uzaylı kaynak işlemleri için dikişi takip eden, kapalı çevrim kontrollü kaynak robotu.",
      aciklama: [
        "TÜBİTAK 1507 kapsamında Akil Endüstri bünyesinde yürüttüğümüz proje: büyük çalışma uzaylı kaynak işlemleri için adaptif dikiş takibi yapan ve kapalı çevrim kontrolle çalışan bir kaynak robotunun tasarımı ve prototip imalatı.",
        "Projede elektronik ve yazılım sorumlusu olarak görev alıyorum.",
        "[DÜZENLE: Bu proje '6 Eksen Kaynak ve Taşlama Robotu' ya da '5 Eksen Kaynak Robotu' ile aynıysa söyle, kartları birleştirelim.]"
      ],
      teknolojiler: ["Robotik", "Kapalı çevrim kontrol", "Elektronik", "Gömülü yazılım"],
      ozellikler: [
        { ad: "Destek", deger: "TÜBİTAK 1507" },
        { ad: "Firma", deger: "Akil Endüstri" },
        { ad: "Görevim", deger: "Elektronik & Yazılım Sorumlusu" },
        { ad: "Başlangıç", deger: "Temmuz 2026" }
      ],
      oneCikan: false
    },
    {
      klasor: "etek-kivirma-makinesi",
      baslik: "4 Eksen Etek Kıvırma Makinesi",
      yil: "2025",
      kategori: "Otomasyon",
      durum: "tamamlandi",
      ozet: "Sac panellerin kenarını makaralarla takip ederek kıvıran 4 eksenli makine.",
      aciklama: [
        "Sac parçanın kenarını, köşeleri de dahil olmak üzere çevresi boyunca makaralarla takip ederek kıvıran (etek kıvırma / hemming) 4 eksenli makine.",
        
      ],
      teknolojiler: ["Hareket kontrolü", "Döner tabla", "Sac şekillendirme"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "4" },
        { ad: "İşlem", deger: "Kenar kıvırma" }
      ],
      oneCikan: false
    },
    {
      klasor: "pres-besleme",
      baslik: "Pres Besleme Otomasyonları",
      yil: "2024 — 2026",
      kategori: "Otomasyon",
      durum: "tamamlandi",
      ozet: "Eksantrik preslere parçayı otomatik süren pnömatik besleme sistemleri.",
      aciklama: [
        "Mevcut eksantrik preslere eklenen, parçaları sırayla kalıba süren pnömatik besleme otomasyonları. Operatörün elini kalıba sokmasına gerek kalmadan seri üretim yapılmasını sağlıyor.",
        
      ],
      teknolojiler: ["Pnömatik", "PLC", "Sensörler", "Pres otomasyonu"],
      ozellikler: [
        { ad: "Tahrik", deger: "Pnömatik" },
        { ad: "Uygulama", deger: "Eksantrik pres" }
      ],
      oneCikan: false
    },
    {
      klasor: "doner-tabla-kaynak",
      baslik: "2 İstasyonlu Döner Tabla Kaynak Makinesi",
      yil: "2024",
      kategori: "Kaynak",
      durum: "tamamlandi",
      ozet: "Aynı anda iki parçayı da kaynak yapılmasını sağlayan, döner eksenli kaynak otomasyonu.",
      aciklama: [
        "Boru ve flanş gibi parçaları kendi ekseninde döndürerek çevresel kaynak yapan, iki istasyonlu döner tabla kaynak makinesi. Bir istasyonda kaynak devam ederken operatör diğer istasyona yeni parçayı takabiliyor.",
        
      ],
      teknolojiler: ["Döner eksen", "Kaynak otomasyonu", "PLC"],
      ozellikler: [
        { ad: "İstasyon", deger: "2" },
        { ad: "Kaynak", deger: "Çevresel" }
      ],
      oneCikan: false
    },
    {
      klasor: "4-eksen-kaynak-makinesi",
      baslik: "4 Eksen Kaynak Makinesi",
      yil: "2024",
      kategori: "Kaynak",
      durum: "tamamlandi",
      ozet: "Delikli fikstür tablası üzerinde parçaları programlanan yolla kaynaklayan 4 eksenli kaynak makinesi.",
      aciklama: [
        "Delikli fikstür tablasına sabitlenen parçaları, bilgisayar arayüzünden programlanan yol boyunca otomatik kaynaklayan 4 eksenli kaynak makinesi.",
       
      ],
      teknolojiler: ["CNC kontrol", "Kaynak otomasyonu", "Arayüz yazılımı"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "4" },
        { ad: "Motor Tipi", deger: "Step Motor" },
        { ad: "Tabla", deger: "Delikli fikstür tablası" }
      ],
      oneCikan: false
    },
    {
      klasor: "6m-cift-kafa-kesim",
      baslik: "6 m Çift Kafa Kesim Makinesi",
      yil: "2024",
      kategori: "CNC",
      durum: "tamamlandi",
      ozet: "6 metrelik profilleri iki kafayla açılı kesen otomatik kesim makinesi.",
      aciklama: [
        "6 metre uzunluğundaki alüminyum profilleri iki kesim kafasıyla aynı anda, istenen açılarda kesen makine. Kafalardan biri ray üzerinde hareket ederek kesim boyunu ayarlamakla kalmayıp aynı zamanda seri kesim modu ile de haeketli kafa sabit kafaya sürekli besleme yaparak kesintisiz kesim yapılabiliyor.",
       
      ],
      teknolojiler: ["Hareket kontrolü", "PLC", "Elektrik panosu"],
      ozellikler: [
        { ad: "Kesim boyu", deger: "6 m" },
        { ad: "Kafa sayısı", deger: "2" },
        { ad: "PLC", deger: "Fatek" },
        { ad: "HMI", deger: "Delta" },
        { ad: "Motor tipi", deger: "Inkremental Xinje Servo" }
      ],
      oneCikan: false
    },
    {
      klasor: "masaustu-enjeksiyon",
      baslik: "Masaüstü Plastik Enjeksiyon Makinesi",
      yil: "2022 — 2023",
      kategori: "Otomasyon",
      durum: "tamamlandi",
      ozet: "Küçük seri üretim için tasarlanan, dokunmatik ekranlı masaüstü plastik enjeksiyon makinesi.",
      aciklama: [
        "Küçük seri plastik parça üretimi için tasarladığımız masaüstü enjeksiyon makinesi. Tasarım, kalıp, elektrik panosu ve dokunmatik ekranlı kontrol arayüzü dahil uçtan uca geliştirildi; ilk müşteri siparişi olarak anahtarlık üretimi yapıldı. Linux tabanlı sistem arka tarafta bir mikrokontrolcü ile haberleştirilerek hesaplama ve human interface tarfı dokunmatik ekran üzerine JavaFX ile geliştirilip seri haberleşme yolu ile esp32 mikrokontrolcülü özel tasarım kartımız ile haberleşerek kontrol sağlanıyor. Eksen, sıcaklık, pnömatik gibi çevre elemanlarının kontrolü mikrokontrolcümüzdeyken, enjeksiyon proses ayarları ise javafx tarafından anlık olarak değiştirilip kaydedilebiliyor.",
        
      ],
      teknolojiler: ["Elektrik panosu", "Arayüz yazılımı", "Kalıp"],
      ozellikler: [
        { ad: "Tip", deger: "Masaüstü" },
        { ad: "Kontrol", deger: "Rpi - Esp32" },
        { ad: "Yazılımlar", deger: "JavaFX, C++" }
      ],
      oneCikan: true
    },
    {
      klasor: "kuvvet-olcum-cihazi",
      baslik: "Medikal Kuvvet Ölçüm Cihazı",
      yil: "2023",
      kategori: "Medikal",
      durum: "tamamlandi",
      ozet: "El ve parmak kavrama kuvvetini ölçüp sonuçları ekranda gösteren medikal cihaz.",
      aciklama: [
        "İki ayrı kuvvet sensörüyle kavrama kuvvetini ölçen, cinsiyet seçimi, canlı ölçüm ve sonuç göstergeleri içeren dokunmatik arayüzlü medikal ölçüm cihazı.",
        
      ],
      teknolojiler: ["Yük hücresi", "Elektronik", "Arayüz yazılımı"],
      ozellikler: [
        { ad: "Sensör", deger: "2 kanal kuvvet" },
        { ad: "Arayüz", deger: "C tabanlı Programlanabilir HMI" }
      ],
      oneCikan: false
    },
    {
      klasor: "3-eksen-metal-router",
      baslik: "3 Eksen Metal Router",
      yil: "2023",
      kategori: "CNC",
      durum: "tamamlandi",
      ozet: "Alüminyum ve çelik parçaları işlemek için kurulan rijit gövdeli 3 eksenli CNC router.",
      aciklama: [
        "Kaynaklı çelik gövde üzerine kurulan, metal işlemeye yönelik 3 eksenli CNC router. Enjeksiyon makinesinin parçaları bu tezgâhta işlendi.",
        
      ],
      teknolojiler: ["CNC", "Talaşlı imalat", "Kaynaklı konstrüksiyon"],
      ozellikler: [
        { ad: "Eksen sayısı", deger: "3" },
        { ad: "Malzeme", deger: "Metal" },
        { ad: "Kontrolcü", deger: "Mach3" }
      ],
      oneCikan: false
    },
    {
      klasor: "disci-hassas-enjektor",
      baslik: "Dişçi Hassas Enjektörü",
      yil: "—",
      kategori: "Medikal",
      durum: "devam",
      ozet: "Diş hekimliği uygulamaları için hassas dozlama yapan enjektör sistemi.",
      aciklama: [
        "Diş hekimliği uygulamaları için iki hazneli, hassas dozlama yapan enjektör sistemi tasarımı.",
        
      ],
      teknolojiler: ["Ürün tasarımı", "Hassas dozlama"],
      ozellikler: [
        { ad: "Kontrol", deger: "Atmel Avr 328P + özel pcb tasarımı" }
      ],
      oneCikan: false
    },
    {
      klasor: "akvaryum-uv-aydinlatma",
      baslik: "Akvaryum Ultraviyole Aydınlatma",
      yil: "2021",
      kategori: "Elektronik",
      durum: "tamamlandi",
      ozet: "Mercan akvaryumları için çok kanallı, zamanlayıcılı tam spektrum LED aydınlatma.",
      aciklama: [
        "UV, kraliyet mavisi, beyaz, kırmızı ve yeşil gibi farklı dalga boylarındaki LED'leri bir arada kullanan, akvaryum için tam spektrum aydınlatma. PCB tasarımı, lens yerleşimi, kasa ve zamanlayıcılı kontrol ünitesi geliştirildi.",
        
      ],
      teknolojiler: ["PCB tasarımı", "LED sürücü", "Gömülü yazılım"],
      ozellikler: [
        { ad: "Spektrum", deger: "UV · mavi · beyaz · kırmızı · yeşil" },
        { ad: "Kontrol", deger: "Zamanlayıcılı" },
        { ad: "Tasarım", deger: "Kicad - Baskı devre" }
      ],
      oneCikan: false
    },
    {
      klasor: "protez-kol",
      baslik: "Ses ile Kontrol Edilen Protez Kol",
      yil: "Lise",
      kategori: "Medikal",
      durum: "tamamlandi",
      ozet: "Kullanıcının sesiyle kontrol edilen protez kol — 15 Temmuz Gazisi Üzeyir Civan'a teslim edildi.",
      aciklama: [
        "Lise döneminde ekip olarak geliştirdiğimiz, kullanıcının sesli komutlarıyla kontrol edilen bir protez kol. Proje, 15 Temmuz Gazisi Üzeyir Civan'a teslim edildi ve ulusal basında yer aldı.",
        "Projede elektronik devre tasarımı ve yazılım benim sorumluluğumdaydı. Proje, Mevlana Kalkınma Ajansı Hackathon Proje Yarışması'nda ikincilik kazandı."
      ],
      teknolojiler: ["Elektronik devre tasarımı", "Gömülü yazılım", "Ses tanıma"],
      ozellikler: [
        { ad: "Kontrol", deger: "Sesli komut" },
        { ad: "Görevim", deger: "Elektronik & Yazılım" },
        { ad: "Ödül", deger: "MEVKA Hackathon 2.'lik" }
      ],
      youtube: ["EUdryY5ngAw"],
      linkler: [
        { ad: "TRT Haber'de", url: "https://www.trthaber.com/haber/turkiye/vatana-kolunu-feda-eden-gaziyeliselilerden-protez-kol-375417.html" },
        { ad: "YouTube'da izle", url: "https://www.youtube.com/watch?v=EUdryY5ngAw" }
      ],
      oneCikan: true
    }

    // Yeni projeleri buraya ekle (bir önceki projenin "}" işaretinden sonra virgül koymayı unutma).
  ]
};
