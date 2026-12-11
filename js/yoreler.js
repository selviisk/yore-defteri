/* =========================================================
   yoreler.js — yöreler sayfası
   - Yedi bölgeyi CSS Grid karo haritası olarak oluşturur
   - Karoya tıklanınca (click) bölgenin yemeklerini listeler
   - Adresteki #bolge değişince (hashchange) seçimi günceller
   ========================================================= */

document.addEventListener("DOMContentLoaded", yorelerBaslat);

async function yorelerBaslat() {
  const harita = document.getElementById("karo-harita");
  const detay = document.getElementById("yore-detay");

  durumGoster(harita, "yukleniyor", "Harita hazırlanıyor…");

  let veri;
  try {
    veri = await veriyiYukle();
  } catch (hata) {
    durumGoster(harita, "hata", "Bölgeler yüklenemedi. Sayfayı yenileyip tekrar deneyin. (" + hata.message + ")");
    return;
  }

  /* --- Karolar --- */
  const karolar = veri.bolgeler.map((bolge, sira) => {
    const yemekSayisi = veri.yemekler.filter((yemek) => yemek.bolge === bolge.id).length;

    const karo = elemanOlustur("button", "karo karo--" + bolge.id);
    karo.type = "button";
    karo.dataset.bolge = bolge.id;
    karo.setAttribute("aria-pressed", "false");
    karo.style.setProperty("--yore-renk", bolge.renk);
    karo.style.setProperty("--karo-yazi", yaziRengiSec(bolge.renk));

    karo.appendChild(elemanOlustur("span", "karo__no etiket-mono", ikiHaneli(sira + 1)));
    const alt = elemanOlustur("span");
    alt.appendChild(elemanOlustur("span", "karo__ad", bolge.ad));
    alt.appendChild(elemanOlustur("span", "karo__sayi etiket-mono", yemekSayisi + " yemek"));
    karo.appendChild(alt);

    karo.addEventListener("click", () => bolgeyiSec(bolge.id, true));
    return karo;
  });
  harita.replaceChildren(...karolar);

  /* --- Adres çubuğu (#marmara gibi) --- */
  window.addEventListener("hashchange", adrestenSec);
  adrestenSec();

  function adrestenSec() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (veri.bolgeler.some((bolge) => bolge.id === id)) {
      bolgeyiSec(id, false);
    } else {
      ipucuGoster();
    }
  }

  function ipucuGoster() {
    const bos = elemanOlustur("div", "bos-durum");
    bos.appendChild(elemanOlustur("h3", null, "Bir bölge seçin"));
    bos.appendChild(elemanOlustur("p", null, "Haritadaki karolardan birine dokunduğunuzda o yörenin yemekleri burada listelenir."));
    detay.replaceChildren(bos);
  }

  function bolgeyiSec(bolgeId, kaydir) {
    const bolge = veri.bolgeler.find((b) => b.id === bolgeId);
    const yemekler = veri.yemekler.filter((yemek) => yemek.bolge === bolgeId);

    karolar.forEach((karo) => {
      karo.setAttribute("aria-pressed", String(karo.dataset.bolge === bolgeId));
    });
    harita.classList.add("karo-harita--secili");

    // replaceState sayfayı kaydırmadan adresi günceller.
    history.replaceState(null, "", "#" + bolgeId);

    detay.style.setProperty("--yore-renk", bolge.renk);
    detay.replaceChildren(detayUstOlustur(bolge, yemekler, veri), kartlariOlustur(yemekler, bolge), altBaglantiOlustur(bolge));

    if (kaydir) {
      detay.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

/* ---------- Detay parçaları ---------- */

function detayUstOlustur(bolge, yemekler, veri) {
  const ust = elemanOlustur("div", "yore-detay__ust");
  const sol = elemanOlustur("div");
  const sira = veri.bolgeler.indexOf(bolge) + 1;
  sol.appendChild(elemanOlustur("span", "etiket-mono", "Bölge " + ikiHaneli(sira) + " / " + ikiHaneli(veri.bolgeler.length)));

  const baslik = elemanOlustur("h2");
  baslik.appendChild(elemanOlustur("span", null, bolge.ad));
  baslik.append(" mutfağı");
  sol.appendChild(baslik);
  sol.appendChild(elemanOlustur("p", "yore-detay__ozet", bolge.ozet));

  const sayaclar = elemanOlustur("dl", "mini-sayaclar");
  const kategoriSayisi = new Set(yemekler.map((yemek) => yemek.kategori)).size;
  const isaretSayisi = yemekler.filter((yemek) => yemek.cografiIsaret === true).length;
  [["Yemek", yemekler.length], ["Kategori", kategoriSayisi], ["Coğrafi işaret", isaretSayisi]].forEach(([ad, deger]) => {
    const kutu = elemanOlustur("div");
    kutu.appendChild(elemanOlustur("dt", "etiket-mono", ad));
    kutu.appendChild(elemanOlustur("dd", null, ikiHaneli(deger)));
    sayaclar.appendChild(kutu);
  });

  ust.append(sol, sayaclar);
  return ust;
}

function kartlariOlustur(yemekler, bolge) {
  const izgara = elemanOlustur("div", "yemek-izgara");
  yemekler.forEach((yemek, sira) => izgara.appendChild(yemekKartiOlustur(yemek, bolge, sira)));
  return izgara;
}

function altBaglantiOlustur(bolge) {
  const alt = elemanOlustur("p", "yore-detay__alt");
  const baglanti = elemanOlustur("a", "dugme", bolge.ad + " yemeklerini arşivde aç →");
  baglanti.href = "yemekler.html?bolge=" + encodeURIComponent(bolge.id);
  alt.appendChild(baglanti);
  return alt;
}

/* ---------- Okunabilir yazı rengi ---------- */

// Karo rengi açıksa koyu, koyuysa açık yazı seçer (algılanan parlaklığa göre).
function yaziRengiSec(hexRenk) {
  const r = parseInt(hexRenk.slice(1, 3), 16);
  const g = parseInt(hexRenk.slice(3, 5), 16);
  const b = parseInt(hexRenk.slice(5, 7), 16);
  const parlaklik = (r * 299 + g * 587 + b * 114) / 1000;
  return parlaklik > 150 ? "#14110F" : "#FFF8F2";
}
