/* =========================================================
   detay.js — yemek detay sayfası (yemek.html?id=...)
   - Yemeği data/yemekler.json içinden bulur
   - Künye, X-Ray tabak, tarihçe, kültürel hikâye, malzemeler, yapılış
   - Porsiyon değişince malzeme miktarlarını yeniden hesaplar
   - Vikipedi REST API'den (anahtarsız) kısa özet çeker
   ========================================================= */

const VIKIPEDI_OZET_ADRESI = "https://tr.wikipedia.org/api/rest_v1/page/summary/";

document.addEventListener("DOMContentLoaded", detayBaslat);

async function detayBaslat() {
  const kok = document.getElementById("detay-kok");
  const durumKutusu = document.getElementById("detay-durum");
  const yemekId = new URLSearchParams(window.location.search).get("id");

  durumGoster(durumKutusu, "yukleniyor", "Yemek bilgileri yükleniyor…");

  let veri;
  try {
    veri = await veriyiYukle();
  } catch (hata) {
    durumGoster(durumKutusu, "hata", "Yemek bilgileri yüklenemedi. Sayfayı yenileyip tekrar deneyin. (" + hata.message + ")");
    return;
  }

  const yemek = veri.yemekler.find((y) => y.id === yemekId);
  if (!yemek) {
    bulunamadiGoster(durumKutusu);
    return;
  }

  const bolge = veri.bolgeler.find((b) => b.id === yemek.bolge);
  document.title = yemek.ad + " · Yöre Defteri";

  kok.replaceChildren(
    ustBolumOlustur(yemek, bolge),
    xrayBolumuOlustur(yemek, veri),
    tarihVeHikayeBolumuOlustur(yemek),
    tarifBolumuOlustur(yemek, veri),
    ansiklopediBolumuOlustur(yemek),
    benzerBolumuOlustur(yemek, veri)
  );
}

/* ---------- Bulunamadı ---------- */

function bulunamadiGoster(kutu) {
  const bos = elemanOlustur("div", "bos-durum");
  bos.appendChild(elemanOlustur("h3", null, "Bu yemeği bulamadık"));
  bos.appendChild(elemanOlustur("p", null, "Adres eksik ya da hatalı olabilir. Yemek arşivinden seçerek tekrar deneyin."));
  const baglanti = elemanOlustur("a", "dugme dugme--dolu", "Yemek arşivine dön");
  baglanti.href = "yemekler.html";
  bos.appendChild(baglanti);
  kutu.replaceChildren(bos);
}

/* ---------- Üst bölüm: başlık, özet, künye ---------- */

function ustBolumOlustur(yemek, bolge) {
  const bolum = elemanOlustur("section", "sayfa-baslik");
  const kap = elemanOlustur("div", "kap");

  /* Kırıntılar */
  const kirinti = elemanOlustur("nav", "kirintilar etiket");
  kirinti.setAttribute("aria-label", "Konum");
  const liste = elemanOlustur("ol");
  const adimlar = [
    { ad: "Ana sayfa", adres: "index.html" },
    { ad: "Yemekler", adres: "yemekler.html" },
    { ad: bolge ? bolge.ad : yemek.il, adres: bolge ? "yemekler.html?bolge=" + bolge.id : null },
    { ad: yemek.ad, adres: null }
  ];
  adimlar.forEach((adim, sira) => {
    const madde = elemanOlustur("li");
    if (adim.adres) {
      const baglanti = elemanOlustur("a", null, adim.ad);
      baglanti.href = adim.adres;
      madde.appendChild(baglanti);
    } else {
      madde.textContent = adim.ad;
      if (sira === adimlar.length - 1) {
        madde.setAttribute("aria-current", "page");
      }
    }
    liste.appendChild(madde);
  });
  kirinti.appendChild(liste);
  kap.appendChild(kirinti);

  const izgara = elemanOlustur("div", "detay-ust");
  const sol = elemanOlustur("div");
  sol.appendChild(elemanOlustur("h1", null, yemek.ad));
  if (yemek.digerAdlari.length > 0) {
    sol.appendChild(elemanOlustur("p", "detay-ust__adlar", "Diğer adları: " + yemek.digerAdlari.join(", ")));
  }
  sol.appendChild(elemanOlustur("p", "detay-ust__ozet", yemek.ozet));

  /* Düğmeler: favori + X-Ray'e git */
  const dugmeler = elemanOlustur("div", "detay-ust__dugmeler");
  const favoriDugmesi = elemanOlustur("button", "dugme dugme--favori");
  favoriDugmesi.type = "button";
  const favoriYaz = (favoride) => {
    favoriDugmesi.setAttribute("aria-pressed", String(favoride));
    favoriDugmesi.textContent = favoride ? "♥ Favorilerde" : "♡ Favorilere ekle";
  };
  favoriYaz(favoriMi(yemek.id));
  favoriDugmesi.addEventListener("click", () => favoriYaz(favoriDegistir(yemek.id)));

  const incele = elemanOlustur("a", "dugme dugme--dolu", "Tabağı incele");
  incele.href = "#tabak";
  dugmeler.append(incele, favoriDugmesi);
  if (yemek.cografiIsaret === true) {
    dugmeler.appendChild(elemanOlustur("span", "rozet rozet--isaret", "Coğrafi işaretli"));
  }
  sol.appendChild(dugmeler);

  /* Künye */
  const kunye = elemanOlustur("dl", "kunye");
  const bilgiler = [
    ["Yöre", yemek.il],
    ["Bölge", bolge ? bolge.ad : "—"],
    ["Kategori", yemek.kategori],
    ["Dönem", yemek.donem],
    ["Süre", (yemek.sure.hazirlikDk + yemek.sure.pismeDk) + " dk"],
    ["Zorluk", zorlukMetni(yemek.zorluk)]
  ];
  bilgiler.forEach(([baslik, deger]) => {
    const satir = elemanOlustur("div");
    satir.appendChild(elemanOlustur("dt", "etiket", baslik));
    satir.appendChild(elemanOlustur("dd", null, deger));
    kunye.appendChild(satir);
  });

  izgara.append(sol, kunye);
  kap.appendChild(izgara);
  bolum.appendChild(kap);
  return bolum;
}

/* ---------- X-Ray bölümü ---------- */

function xrayBolumuOlustur(yemek, veri) {
  const bolum = elemanOlustur("section", "bolum");
  bolum.id = "tabak";
  bolum.setAttribute("aria-label", "Tabak inceleme");
  const kap = elemanOlustur("div", "kap");

  const baslik = elemanOlustur("div", "bolum__baslik");
  baslik.appendChild(elemanOlustur("h2", "alt-baslik", "Tabağın içinde ne var?"));
  baslik.appendChild(elemanOlustur("p", null, "Noktalara dokunarak her katmanın malzemesini ve hikâyesini görün. Röntgen modu bütün katmanları etiketler."));
  kap.appendChild(baslik);

  const xrayKutusu = elemanOlustur("div");
  kap.appendChild(xrayKutusu);

  if (yemek.tabak.katmanlar.length > 0) {
    xrayKur(xrayKutusu, yemek, veri.katmanTurleri);
  } else {
    // Katman haritası olmayan yemeklerde yalnızca tabak gösterilir.
    const sahne = elemanOlustur("div", "xray__sahne");
    sahne.style.maxWidth = "560px";
    const tabak = elemanOlustur("div", "xray__tabak");
    tabak.appendChild(tabakGorseliOlustur(yemek));
    sahne.appendChild(tabak);
    xrayKutusu.appendChild(sahne);
  }

  // Lisansı gereği kaynağı belirtilmesi gereken fotoğraflar
  if (yemek.tabak.kaynak) {
    const kaynak = elemanOlustur("p", "etiket ansiklopedi__kaynak");
    const baglanti = elemanOlustur("a", null, yemek.tabak.kaynak.metin);
    baglanti.href = yemek.tabak.kaynak.adres;
    baglanti.target = "_blank";
    baglanti.rel = "noopener noreferrer";
    kaynak.appendChild(baglanti);
    kap.appendChild(kaynak);
  }

  bolum.appendChild(kap);
  return bolum;
}

/* ---------- Tarihçe ve kültürel hikâye ---------- */

function tarihVeHikayeBolumuOlustur(yemek) {
  const bolum = elemanOlustur("section", "bolum bolum--cizgili");
  bolum.setAttribute("aria-label", "Tarihçe ve kültür");
  const kap = elemanOlustur("div", "kap iki-sutun");

  /* Tarihçe */
  const tarihce = elemanOlustur("article");
  tarihce.appendChild(elemanOlustur("h2", "alt-baslik", "Tarihçe"));
  const cizelge = elemanOlustur("ol", "zaman-cizelgesi");
  yemek.tarihce.forEach((olay) => {
    const madde = elemanOlustur("li");
    madde.appendChild(elemanOlustur("span", "etiket", olay.donem));
    madde.appendChild(elemanOlustur("p", null, olay.metin));
    cizelge.appendChild(madde);
  });
  tarihce.appendChild(cizelge);

  /* Hikâye */
  const hikaye = elemanOlustur("article", "hikaye");
  hikaye.appendChild(elemanOlustur("span", "etiket", "Kültürel hikâye"));
  hikaye.appendChild(elemanOlustur("h3", null, yemek.kulturelHikaye.baslik));
  hikaye.appendChild(elemanOlustur("p", null, yemek.kulturelHikaye.metin));
  const gelenek = elemanOlustur("div", "hikaye__gelenek");
  gelenek.appendChild(elemanOlustur("span", "etiket", "Gelenek"));
  gelenek.appendChild(elemanOlustur("p", null, yemek.kulturelHikaye.gelenek));
  hikaye.appendChild(gelenek);

  kap.append(tarihce, hikaye);
  bolum.appendChild(kap);
  return bolum;
}

/* ---------- Malzemeler ve yapılış ---------- */

const sayiBicimi = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

function tarifBolumuOlustur(yemek, veri) {
  const bolum = elemanOlustur("section", "bolum bolum--cizgili");
  bolum.setAttribute("aria-label", "Tarif");
  const kap = elemanOlustur("div", "kap iki-sutun");

  /* Malzemeler */
  const malzemeAlani = elemanOlustur("article");
  malzemeAlani.appendChild(elemanOlustur("h2", "alt-baslik", "Malzemeler"));

  const porsiyon = elemanOlustur("div", "porsiyon");
  const etiket = elemanOlustur("label", "etiket", "Kaç kişilik?");
  etiket.htmlFor = "porsiyon-alani";
  const porsiyonAlani = elemanOlustur("input", "alan");
  porsiyonAlani.id = "porsiyon-alani";
  porsiyonAlani.type = "number";
  porsiyonAlani.min = "1";
  porsiyonAlani.max = "40";
  porsiyonAlani.value = yemek.porsiyon;
  const porsiyonNotu = elemanOlustur("span", "etiket", "Tarif " + yemek.porsiyon + " kişiliktir");
  porsiyon.append(etiket, porsiyonAlani, porsiyonNotu);
  malzemeAlani.appendChild(porsiyon);

  const liste = elemanOlustur("ul", "malzeme-listesi");
  const miktarAlanlari = yemek.malzemeler.map((malzeme) => {
    const madde = elemanOlustur("li");
    const nokta = elemanOlustur("span", "renk-nokta");
    const tur = veri.katmanTurleri[malzeme.grup];
    nokta.style.setProperty("--tur-renk", tur ? tur.renk : "var(--safran)");
    nokta.title = tur ? tur.ad : malzeme.grup;
    const miktar = elemanOlustur("span", "miktar");
    madde.append(nokta, elemanOlustur("span", null, malzeme.ad), miktar);
    liste.appendChild(madde);
    return miktar;
  });
  malzemeAlani.appendChild(liste);

  function miktarlariYaz(kisiSayisi) {
    const oran = kisiSayisi / yemek.porsiyon;
    yemek.malzemeler.forEach((malzeme, sira) => {
      miktarAlanlari[sira].textContent = sayiBicimi.format(malzeme.miktar * oran) + " " + malzeme.birim;
    });
  }
  miktarlariYaz(yemek.porsiyon);

  porsiyonAlani.addEventListener("input", () => {
    const kisiSayisi = Number(porsiyonAlani.value);
    if (kisiSayisi >= 1 && kisiSayisi <= 40) {
      miktarlariYaz(kisiSayisi);
    }
  });

  /* Yapılış */
  const yapilisAlani = elemanOlustur("article");
  yapilisAlani.appendChild(elemanOlustur("h2", "alt-baslik", "Yapılışın özü"));
  const adimListesi = elemanOlustur("ol", "adimlar");
  yemek.yapilisOzu.forEach((adim) => adimListesi.appendChild(elemanOlustur("li", null, adim)));
  yapilisAlani.appendChild(adimListesi);

  const eslesme = elemanOlustur("div", "eslesme");
  [["Yanında içilir", yemek.eslesme.icecek], ["Yanına yakışır", yemek.eslesme.yanina]].forEach(([baslik, deger]) => {
    const kutu = elemanOlustur("div");
    kutu.appendChild(elemanOlustur("span", "etiket", baslik));
    kutu.appendChild(elemanOlustur("strong", null, deger));
    eslesme.appendChild(kutu);
  });
  yapilisAlani.appendChild(eslesme);

  kap.append(malzemeAlani, yapilisAlani);
  bolum.appendChild(kap);
  return bolum;
}

/* ---------- Vikipedi özeti (fetch + async/await) ---------- */

function ansiklopediBolumuOlustur(yemek) {
  const bolum = elemanOlustur("section", "bolum bolum--cizgili");
  bolum.setAttribute("aria-label", "Ansiklopedi notu");
  const kap = elemanOlustur("div", "kap");
  kap.appendChild(elemanOlustur("h2", "alt-baslik", "Ansiklopedi notu"));
  const kutu = elemanOlustur("div");
  kap.appendChild(kutu);
  bolum.appendChild(kap);

  vikipediOzetiniGetir(yemek.vikipedi, kutu);
  return bolum;
}

async function vikipediOzetiniGetir(maddeAdi, kutu) {
  durumGoster(kutu, "yukleniyor", "Vikipedi özeti getiriliyor…");

  try {
    const yanit = await fetch(VIKIPEDI_OZET_ADRESI + encodeURIComponent(maddeAdi));
    if (yanit.status === 404) {
      throw new Error("Bu yemek için Vikipedi'de bir madde bulunamadı.");
    }
    if (!yanit.ok) {
      throw new Error("Vikipedi şu an yanıt vermiyor (HTTP " + yanit.status + ").");
    }
    const ozet = await yanit.json();

    const not = elemanOlustur("div", "ansiklopedi");
    not.appendChild(elemanOlustur("p", null, ozet.extract));
    const baglanti = elemanOlustur("a", null, "Vikipedi'de devamını okuyun ↗");
    baglanti.href = ozet.content_urls.desktop.page;
    baglanti.target = "_blank";
    baglanti.rel = "noopener noreferrer";
    not.appendChild(baglanti);
    not.appendChild(elemanOlustur("span", "etiket ansiklopedi__kaynak", "Kaynak: Vikipedi · CC BY-SA 4.0"));
    kutu.replaceChildren(not);
  } catch (hata) {
    // Ağ hatasında fetch'in kendi mesajı yerine anlaşılır bir mesaj göster.
    const mesaj = hata instanceof TypeError
      ? "Vikipedi'ye bağlanılamadı. İnternet bağlantınızı kontrol edin."
      : hata.message;
    durumGoster(kutu, "hata", mesaj);
  }
}

/* ---------- Aynı yöreden ---------- */

function benzerBolumuOlustur(yemek, veri) {
  const bolum = elemanOlustur("section", "bolum bolum--cizgili");
  bolum.setAttribute("aria-label", "Benzer yemekler");
  const kap = elemanOlustur("div", "kap");

  const ayniBolge = veri.yemekler.filter((y) => y.id !== yemek.id && y.bolge === yemek.bolge);
  const ayniKategori = veri.yemekler.filter((y) => y.id !== yemek.id && y.bolge !== yemek.bolge && y.kategori === yemek.kategori);
  // Aynı bölge ve kategori 3 yemeği doldurmazsa listeden diğerleriyle tamamlanır.
  const digerleri = veri.yemekler.filter((y) => y.id !== yemek.id && !ayniBolge.includes(y) && !ayniKategori.includes(y));
  const benzerler = ayniBolge.concat(ayniKategori, digerleri).slice(0, 3);

  kap.appendChild(elemanOlustur("h2", "alt-baslik", "Sofrada bunlar da var"));
  const izgara = elemanOlustur("div", "yemek-izgara");
  benzerler.forEach((benzer, sira) => {
    const bolge = veri.bolgeler.find((b) => b.id === benzer.bolge);
    izgara.appendChild(yemekKartiOlustur(benzer, bolge, sira));
  });
  kap.appendChild(izgara);
  bolum.appendChild(kap);
  return bolum;
}
