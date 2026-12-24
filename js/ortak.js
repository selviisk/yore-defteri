/* =========================================================
   ortak.js — her sayfada çalışan ortak kodlar
   - Tema (açık / karanlık) ve tema geçiş dalgası
   - Mobil menü
   - Veri yükleme (fetch + async/await)
   - Favoriler (localStorage)
   - Yükleniyor / hata kutuları
   ========================================================= */

const VERI_ADRESI = "data/yemekler.json";
const TEMA_ANAHTARI = "sofra-tema";
const FAVORI_ANAHTARI = "sofra-favoriler";

/* ---------- Tema ---------- */

// Sayfa çizilmeden önce kayıtlı temayı uygula (beyaz ekran parlamasını önler).
function kayitliTemayiGetir() {
  // Sitenin asıl görünümü lacivert temadır; açık tema (defter kağıdı) isteğe bağlıdır.
  const kayitli = localStorage.getItem(TEMA_ANAHTARI);
  return kayitli === "acik" ? "acik" : "karanlik";
}

function temayiUygula(tema) {
  document.documentElement.classList.toggle("karanlik", tema === "karanlik");
}

temayiUygula(kayitliTemayiGetir());

function temaDugmesiniGuncelle(dugme) {
  const karanlikMi = document.documentElement.classList.contains("karanlik");
  dugme.setAttribute("aria-pressed", String(karanlikMi));
  dugme.setAttribute("aria-label", karanlikMi ? "Açık temaya geç" : "Karanlık temaya geç");
}

// Yeni tema, tıklanan noktadan daire şeklinde yayılarak gelir.
function temayiDegistir(olay, dugme) {
  const yeniTema = document.documentElement.classList.contains("karanlik") ? "acik" : "karanlik";
  const hareketAzaltilsin = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hareketAzaltilsin) {
    temayiUygula(yeniTema);
    localStorage.setItem(TEMA_ANAHTARI, yeniTema);
    temaDugmesiniGuncelle(dugme);
    return;
  }

  const dalga = document.createElement("div");
  dalga.className = "tema-dalga";
  dalga.style.setProperty("--dalga-renk", yeniTema === "karanlik" ? "#1C2F48" : "#F3ECDF");
  dalga.style.setProperty("--dalga-x", olay.clientX + "px");
  dalga.style.setProperty("--dalga-y", olay.clientY + "px");
  document.body.appendChild(dalga);

  dalga.addEventListener("animationend", () => {
    temayiUygula(yeniTema);
    localStorage.setItem(TEMA_ANAHTARI, yeniTema);
    temaDugmesiniGuncelle(dugme);
    dalga.remove();
  });
}

/* ---------- Veri ---------- */

let veriOnbellegi = null;

async function veriyiYukle() {
  if (veriOnbellegi) {
    return veriOnbellegi;
  }
  // Dosya çift tıklanarak açıldığında (file://) tarayıcı fetch'i engeller; yedek kopya kullanılır.
  if (window.location.protocol === "file:") {
    veriOnbellegi = await yedekVeriyiYukle();
    return veriOnbellegi;
  }
  const yanit = await fetch(VERI_ADRESI);
  if (!yanit.ok) {
    throw new Error("Veri dosyası okunamadı (HTTP " + yanit.status + ")");
  }
  veriOnbellegi = await yanit.json();
  return veriOnbellegi;
}

/* ---------- Küçük DOM yardımcıları ---------- */

// Tüm metinler textContent ile yazılır; innerHTML kullanılmaz.
function elemanOlustur(etiket, sinif, metin) {
  const eleman = document.createElement(etiket);
  if (sinif) {
    eleman.className = sinif;
  }
  if (metin !== undefined && metin !== null) {
    eleman.textContent = metin;
  }
  return eleman;
}

// tur: "yukleniyor" ya da "hata"
function durumGoster(kutu, tur, mesaj) {
  const durum = elemanOlustur("div", tur === "hata" ? "durum durum--hata" : "durum");
  durum.setAttribute("role", tur === "hata" ? "alert" : "status");
  if (tur === "yukleniyor") {
    durum.appendChild(elemanOlustur("span", "durum__donen"));
  }
  durum.appendChild(elemanOlustur("p", null, mesaj));
  kutu.replaceChildren(durum);
}

function ikiHaneli(sayi) {
  return String(sayi).padStart(2, "0");
}

/* ---------- Favoriler ---------- */

function favorileriGetir() {
  try {
    const kayit = JSON.parse(localStorage.getItem(FAVORI_ANAHTARI));
    return Array.isArray(kayit) ? kayit : [];
  } catch (hata) {
    return [];
  }
}

function favoriMi(yemekId) {
  return favorileriGetir().includes(yemekId);
}

// Favoriye ekler ya da çıkarır; yeni durumu döndürür.
function favoriDegistir(yemekId) {
  const favoriler = favorileriGetir();
  const sira = favoriler.indexOf(yemekId);
  if (sira === -1) {
    favoriler.push(yemekId);
  } else {
    favoriler.splice(sira, 1);
  }
  localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriler));
  return sira === -1;
}

/* ---------- Yemek kartı (katalog, detay ve yöreler sayfası ortak kullanır) ---------- */

const YEDEK_GORSEL = "img/tabaklar/genel.svg";
const SVG_ADRESI = "http://www.w3.org/2000/svg";

function zorlukMetni(zorluk) {
  return "●".repeat(zorluk) + "○".repeat(5 - zorluk);
}

function kalpIkonuOlustur() {
  const svg = document.createElementNS(SVG_ADRESI, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const yol = document.createElementNS(SVG_ADRESI, "path");
  yol.setAttribute("d", "M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z");
  svg.appendChild(yol);
  return svg;
}

// Tabak görseli bulunamazsa genel tabak çizimi gösterilir.
function tabakGorseliOlustur(yemek) {
  const gorsel = document.createElement("img");
  gorsel.src = yemek.tabak.gorsel;
  gorsel.alt = yemek.tabak.alt;
  gorsel.width = 400;
  gorsel.height = 400;
  gorsel.loading = "lazy";
  gorsel.addEventListener("error", () => {
    gorsel.src = YEDEK_GORSEL;
  }, { once: true });
  return gorsel;
}

// favoriDegisince: favori düğmesine basıldıktan sonra çağrılır (isteğe bağlı).
function yemekKartiOlustur(yemek, bolge, sira, favoriDegisince) {
  const kart = elemanOlustur("article", "yemek-kart yuksel");
  kart.style.setProperty("--yore-renk", bolge ? bolge.renk : "var(--safran)");
  kart.style.setProperty("--sira", sira);

  /* Görsel alanı */
  const gorselAlani = elemanOlustur("div", "yemek-kart__gorsel");
  gorselAlani.appendChild(tabakGorseliOlustur(yemek));

  const rozetler = elemanOlustur("div", "yemek-kart__rozetler");
  rozetler.appendChild(elemanOlustur("span", "rozet", yemek.kategori));
  if (yemek.cografiIsaret === true) {
    rozetler.appendChild(elemanOlustur("span", "rozet rozet--isaret", "Coğrafi işaret"));
  }
  gorselAlani.appendChild(rozetler);

  const favoriDugmesi = elemanOlustur("button", "favori-dugme");
  favoriDugmesi.type = "button";
  favoriDugmesi.appendChild(kalpIkonuOlustur());
  const favoriDurumunuYaz = (favoride) => {
    favoriDugmesi.setAttribute("aria-pressed", String(favoride));
    favoriDugmesi.setAttribute("aria-label", yemek.ad + (favoride ? " favorilerden çıkar" : " favorilere ekle"));
  };
  favoriDurumunuYaz(favoriMi(yemek.id));
  favoriDugmesi.addEventListener("click", () => {
    const favoride = favoriDegistir(yemek.id);
    favoriDurumunuYaz(favoride);
    if (favoriDegisince) {
      favoriDegisince(yemek, favoride);
    }
  });
  gorselAlani.appendChild(favoriDugmesi);

  /* Metin alanı */
  const govde = elemanOlustur("div", "yemek-kart__govde");
  govde.appendChild(elemanOlustur("span", "etiket yemek-kart__yore", yemek.il + (bolge ? " · " + bolge.ad : "")));

  const baslik = elemanOlustur("h3");
  const baglanti = elemanOlustur("a", "yemek-kart__baglanti", yemek.ad);
  baglanti.href = "yemek.html?id=" + encodeURIComponent(yemek.id);
  baslik.appendChild(baglanti);
  govde.appendChild(baslik);

  govde.appendChild(elemanOlustur("p", "yemek-kart__ozet", yemek.ozet));

  const meta = elemanOlustur("ul", "yemek-kart__meta etiket");
  meta.appendChild(elemanOlustur("li", null, (yemek.sure.hazirlikDk + yemek.sure.pismeDk) + " dk"));
  meta.appendChild(elemanOlustur("li", null, yemek.porsiyon + " kişilik"));
  const zorluk = elemanOlustur("li", "zorluk", zorlukMetni(yemek.zorluk));
  zorluk.setAttribute("aria-label", "Zorluk: 5 üzerinden " + yemek.zorluk);
  meta.appendChild(zorluk);
  govde.appendChild(meta);

  kart.append(gorselAlani, govde);
  return kart;
}

/* ---------- Sayfa hazır olunca ---------- */

document.addEventListener("DOMContentLoaded", () => {
  // Tema düğmesi
  const temaDugmesi = document.querySelector(".tema-dugme");
  if (temaDugmesi) {
    temaDugmesiniGuncelle(temaDugmesi);
    temaDugmesi.addEventListener("click", (olay) => temayiDegistir(olay, temaDugmesi));
  }

  // Mobil menü
  const menuDugmesi = document.querySelector(".menu-dugme");
  const anaMenu = document.getElementById("ana-menu");

  if (menuDugmesi && anaMenu) {
    anaMenu.querySelectorAll("li").forEach((madde, sira) => {
      madde.style.setProperty("--sira", sira);
    });

    const menuyuKapat = () => {
      anaMenu.classList.remove("acik");
      menuDugmesi.setAttribute("aria-expanded", "false");
    };

    menuDugmesi.addEventListener("click", () => {
      const acildi = anaMenu.classList.toggle("acik");
      menuDugmesi.setAttribute("aria-expanded", String(acildi));
    });

    document.addEventListener("keydown", (olay) => {
      if (olay.key === "Escape" && anaMenu.classList.contains("acik")) {
        menuyuKapat();
        menuDugmesi.focus();
      }
    });

    document.addEventListener("click", (olay) => {
      const menuDisi = !anaMenu.contains(olay.target) && !menuDugmesi.contains(olay.target);
      if (menuDisi) {
        menuyuKapat();
      }
    });
  }

  // Alt bilgideki yıl
  document.querySelectorAll("[data-yil]").forEach((alan) => {
    alan.textContent = new Date().getFullYear();
  });
});

/* ---------- Yedek veri (site sunucusuz açıldığında) ---------- */

// data/yemekler-yedek.js, yemekler.json ile aynı veriyi window.YEDEK_VERI olarak tanımlar.
function yedekVeriyiYukle() {
  return new Promise((tamam, hata) => {
    const betik = document.createElement("script");
    betik.src = "data/yemekler-yedek.js";
    betik.addEventListener("load", () => tamam(window.YEDEK_VERI));
    betik.addEventListener("error", () => hata(new Error("Yedek veri dosyası okunamadı")));
    document.head.appendChild(betik);
  });
}
