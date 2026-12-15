/* =========================================================
   katalog.js — yemekler sayfası
   - Arama (input olayı): ad, diğer adlar, il, etiket ve malzemelerde arar
   - Bölge sekmeleri (click) ve kategori seçimi (change) ile süzme
   - Favoriler filtresi ve ızgara / liste görünümü (localStorage)
   - Adres çubuğundan ?bolge=, ?kategori= ve ?q= okunur
   ========================================================= */

const GORUNUM_ANAHTARI = "sofra-gorunum";

document.addEventListener("DOMContentLoaded", katalogBaslat);

async function katalogBaslat() {
  const izgara = document.getElementById("yemek-izgara");
  const aramaAlani = document.getElementById("arama");
  const kategoriSecimi = document.getElementById("kategori");
  const bolgeKutusu = document.getElementById("bolge-filtre");
  const favoriFiltreDugmesi = document.getElementById("favori-filtre");
  const gorunumDugmesi = document.getElementById("gorunum-dugme");
  const sonucSayisi = document.getElementById("sonuc-sayisi");
  const temizleDugmesi = document.getElementById("filtre-temizle");

  const adresParametreleri = new URLSearchParams(window.location.search);
  const filtre = {
    metin: adresParametreleri.get("q") || "",
    bolge: adresParametreleri.get("bolge") || "hepsi",
    kategori: adresParametreleri.get("kategori") || "hepsi",
    sadeceFavori: false
  };

  // Görünüm tercihi veri beklemeden uygulanır.
  gorunumuUygula(localStorage.getItem(GORUNUM_ANAHTARI) === "liste");

  durumGoster(izgara, "yukleniyor", "Yemekler yükleniyor…");

  let veri;
  try {
    veri = await veriyiYukle();
  } catch (hata) {
    durumGoster(izgara, "hata", "Yemekler yüklenemedi. Sayfayı yenileyip tekrar deneyin. (" + hata.message + ")");
    return;
  }

  // Adresteki bölge geçerli değilse "hepsi"ye dön.
  if (!veri.bolgeler.some((bolge) => bolge.id === filtre.bolge)) {
    filtre.bolge = "hepsi";
  }

  /* --- Kategori seçenekleri --- */
  veri.kategoriler.forEach((kategori) => {
    const secenek = elemanOlustur("option", null, kategori);
    secenek.value = kategori;
    kategoriSecimi.appendChild(secenek);
  });
  if (!veri.kategoriler.includes(filtre.kategori)) {
    filtre.kategori = "hepsi";
  }
  kategoriSecimi.value = filtre.kategori;

  /* --- Bölge sekmeleri --- */
  const bolgeSecenekleri = [{ id: "hepsi", ad: "Bütün bölgeler" }].concat(veri.bolgeler);
  const bolgeSekmeleri = bolgeSecenekleri.map((bolge) => {
    const sekme = elemanOlustur("button", "sekme", bolge.ad);
    sekme.type = "button";
    sekme.dataset.bolge = bolge.id;
    sekme.addEventListener("click", () => {
      filtre.bolge = bolge.id;
      listele();
    });
    bolgeKutusu.appendChild(sekme);
    return sekme;
  });

  /* --- Olaylar --- */
  aramaAlani.value = filtre.metin;
  aramaAlani.addEventListener("input", () => {
    filtre.metin = aramaAlani.value;
    listele();
  });

  kategoriSecimi.addEventListener("change", () => {
    filtre.kategori = kategoriSecimi.value;
    listele();
  });

  favoriFiltreDugmesi.addEventListener("click", () => {
    filtre.sadeceFavori = !filtre.sadeceFavori;
    listele();
  });

  gorunumDugmesi.addEventListener("click", () => {
    const listeMi = !izgara.classList.contains("yemek-izgara--liste");
    gorunumuUygula(listeMi);
    localStorage.setItem(GORUNUM_ANAHTARI, listeMi ? "liste" : "izgara");
  });

  temizleDugmesi.addEventListener("click", filtreleriTemizle);

  listele();

  /* --- İç fonksiyonlar --- */
  function gorunumuUygula(listeMi) {
    izgara.classList.toggle("yemek-izgara--liste", listeMi);
    gorunumDugmesi.setAttribute("aria-pressed", String(listeMi));
    gorunumDugmesi.textContent = listeMi ? "Izgara görünümü" : "Liste görünümü";
  }

  function filtreleriTemizle() {
    filtre.metin = "";
    filtre.bolge = "hepsi";
    filtre.kategori = "hepsi";
    filtre.sadeceFavori = false;
    aramaAlani.value = "";
    kategoriSecimi.value = "hepsi";
    listele();
    aramaAlani.focus();
  }

  function listele() {
    const sonuclar = veri.yemekler.filter((yemek) => filtreyeUyuyorMu(yemek, filtre, veri));

    bolgeSekmeleri.forEach((sekme) => {
      sekme.setAttribute("aria-pressed", String(sekme.dataset.bolge === filtre.bolge));
    });
    favoriFiltreDugmesi.setAttribute("aria-pressed", String(filtre.sadeceFavori));

    const filtreVar = filtre.metin.trim() !== "" || filtre.bolge !== "hepsi" || filtre.kategori !== "hepsi" || filtre.sadeceFavori;
    temizleDugmesi.hidden = !filtreVar;
    sonucSayisi.textContent = sonuclar.length + " / " + veri.yemekler.length + " yemek gösteriliyor";

    adresiGuncelle();

    if (sonuclar.length === 0) {
      izgara.replaceChildren(bosDurumOlustur());
      return;
    }

    const kartlar = sonuclar.map((yemek, sira) => {
      const bolge = veri.bolgeler.find((b) => b.id === yemek.bolge);
      return yemekKartiOlustur(yemek, bolge, sira, () => {
        // Favoriler süzülüyorsa, favoriden çıkarılan kart listeden kalksın.
        if (filtre.sadeceFavori) {
          listele();
        }
      });
    });
    izgara.replaceChildren(...kartlar);
  }

  function bosDurumOlustur() {
    const kutu = elemanOlustur("div", "bos-durum");
    if (filtre.sadeceFavori && favorileriGetir().length === 0) {
      kutu.appendChild(elemanOlustur("h3", null, "Henüz favoriniz yok"));
      kutu.appendChild(elemanOlustur("p", null, "Bir yemek kartındaki kalbe dokunduğunuzda o yemek burada görünür."));
    } else {
      kutu.appendChild(elemanOlustur("h3", null, "Bu sofrada aradığınız yok"));
      kutu.appendChild(elemanOlustur("p", null, "Başka bir kelime deneyin ya da filtreleri temizleyin."));
    }
    const dugme = elemanOlustur("button", "dugme dugme--dolu", "Filtreleri temizle");
    dugme.type = "button";
    dugme.addEventListener("click", filtreleriTemizle);
    kutu.appendChild(dugme);
    return kutu;
  }

  // Seçili filtreler adreste tutulur; sayfa paylaşılınca aynı liste açılır.
  function adresiGuncelle() {
    const parametreler = new URLSearchParams();
    if (filtre.metin.trim()) {
      parametreler.set("q", filtre.metin.trim());
    }
    if (filtre.bolge !== "hepsi") {
      parametreler.set("bolge", filtre.bolge);
    }
    if (filtre.kategori !== "hepsi") {
      parametreler.set("kategori", filtre.kategori);
    }
    const sorgu = parametreler.toString();
    history.replaceState(null, "", sorgu ? "?" + sorgu : window.location.pathname);

    // Üstteki kategori şeridinde seçili kategori işaretlenir.
    document.querySelectorAll(".kategori-serit a").forEach((baglanti) => {
      if (baglanti.dataset.kategori === filtre.kategori) {
        baglanti.setAttribute("aria-current", "page");
      } else {
        baglanti.removeAttribute("aria-current");
      }
    });
  }
}

/* ---------- Süzme kuralları ---------- */

function kucukHarf(metin) {
  return metin.toLocaleLowerCase("tr").trim();
}

function filtreyeUyuyorMu(yemek, filtre, veri) {
  if (filtre.bolge !== "hepsi" && yemek.bolge !== filtre.bolge) {
    return false;
  }
  if (filtre.kategori !== "hepsi" && yemek.kategori !== filtre.kategori) {
    return false;
  }
  if (filtre.sadeceFavori && !favoriMi(yemek.id)) {
    return false;
  }

  const arananlar = kucukHarf(filtre.metin);
  if (arananlar === "") {
    return true;
  }

  const bolge = veri.bolgeler.find((b) => b.id === yemek.bolge);
  const aranacakMetin = kucukHarf([
    yemek.ad,
    yemek.il,
    bolge ? bolge.ad : "",
    yemek.kategori,
    yemek.digerAdlari.join(" "),
    yemek.etiketler.join(" "),
    yemek.malzemeler.map((malzeme) => malzeme.ad).join(" ")
  ].join(" "));

  // Her kelime metinde geçmeli: "yoğurt kebap" iki kelimeyi birden arar.
  return arananlar.split(/\s+/).every((kelime) => aranacakMetin.includes(kelime));
}
