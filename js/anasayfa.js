/* =========================================================
   anasayfa.js — ana sayfaya özel kodlar
   - Sayaçlar (yemek, bölge, coğrafi işaret)
   - Öne çıkan tabaklar için sekmeler + X-Ray
   - Yöre kartlarının dinamik oluşturulması
   ========================================================= */

const SON_TABAK_ANAHTARI = "sofra-son-tabak";

document.addEventListener("DOMContentLoaded", anaSayfayiBaslat);

async function anaSayfayiBaslat() {
  const sekmeKutusu = document.getElementById("xray-sekmeler");
  const xrayKutusu = document.getElementById("xray-kutu");
  const xrayAltBilgi = document.getElementById("xray-alt-bilgi");
  const yoreKutusu = document.getElementById("yore-izgara");
  const tarifKutusu = document.getElementById("tarif-izgara");

  durumGoster(tarifKutusu, "yukleniyor", "Tarifler yükleniyor…");
  durumGoster(xrayKutusu, "yukleniyor", "Tabaklar hazırlanıyor…");
  durumGoster(yoreKutusu, "yukleniyor", "Yöreler yükleniyor…");

  try {
    const veri = await veriyiYukle();
    sayaclariDoldur(veri);
    tarifleriListele(veri, tarifKutusu);
    oneCikanlariKur(veri, sekmeKutusu, xrayKutusu, xrayAltBilgi);
    yoreleriListele(veri, yoreKutusu);
  } catch (hata) {
    const mesaj = "Veriler yüklenemedi. Sayfayı yenileyip tekrar deneyin. (" + hata.message + ")";
    durumGoster(tarifKutusu, "hata", mesaj);
    durumGoster(xrayKutusu, "hata", mesaj);
    durumGoster(yoreKutusu, "hata", mesaj);
  }
}

/* ---------- Sayaçlar ---------- */

function sayaclariDoldur(veri) {
  const degerler = {
    yemek: veri.yemekler.length,
    bolge: veri.bolgeler.length,
    isaret: veri.yemekler.filter((yemek) => yemek.cografiIsaret === true).length
  };

  document.querySelectorAll("[data-sayac]").forEach((alan) => {
    sayaciCalistir(alan, degerler[alan.dataset.sayac]);
  });
}

// Sayıyı 0'dan hedefe doğru kısa bir animasyonla artırır.
function sayaciCalistir(alan, hedef) {
  const sure = 900;
  const baslangic = performance.now();

  function adim(simdi) {
    const ilerleme = Math.min((simdi - baslangic) / sure, 1);
    const yumusak = 1 - Math.pow(1 - ilerleme, 3);
    alan.textContent = ikiHaneli(Math.round(hedef * yumusak));
    if (ilerleme < 1) {
      requestAnimationFrame(adim);
    }
  }
  requestAnimationFrame(adim);
}

/* ---------- Defterden tarifler ---------- */

// X-Ray bölümünde öne çıkmayan yemeklerden altısı fotoğraflı kart olarak gösterilir.
function tarifleriListele(veri, kutu) {
  const kartlar = veri.yemekler
    .filter((yemek) => !yemek.oneCikan)
    .slice(0, 6)
    .map((yemek, sira) => {
      const bolge = veri.bolgeler.find((b) => b.id === yemek.bolge);
      return yemekKartiOlustur(yemek, bolge, sira);
    });
  kutu.replaceChildren(...kartlar);
}

/* ---------- Öne çıkan tabaklar ---------- */

function oneCikanlariKur(veri, sekmeKutusu, xrayKutusu, xrayAltBilgi) {
  const oneCikanlar = veri.yemekler.filter((yemek) => yemek.oneCikan && yemek.tabak.katmanlar.length > 0);
  const sonTabak = localStorage.getItem(SON_TABAK_ANAHTARI);
  const baslangicYemegi = oneCikanlar.find((yemek) => yemek.id === sonTabak) || oneCikanlar[0];

  const sekmeler = oneCikanlar.map((yemek) => {
    const sekme = elemanOlustur("button", "sekme", yemek.ad);
    sekme.type = "button";
    sekme.setAttribute("role", "tab");
    sekme.addEventListener("click", () => tabagiGoster(yemek));
    sekmeKutusu.appendChild(sekme);
    return sekme;
  });

  function tabagiGoster(yemek) {
    sekmeler.forEach((sekme, sira) => {
      sekme.setAttribute("aria-selected", String(oneCikanlar[sira] === yemek));
    });
    xrayKur(xrayKutusu, yemek, veri.katmanTurleri);
    altBilgiyiDoldur(xrayAltBilgi, yemek, veri);
    localStorage.setItem(SON_TABAK_ANAHTARI, yemek.id);
  }

  tabagiGoster(baslangicYemegi);
}

function altBilgiyiDoldur(kutu, yemek, veri) {
  const bolge = veri.bolgeler.find((b) => b.id === yemek.bolge);
  const bilgiler = [
    "Yöre: " + yemek.il + (bolge ? " / " + bolge.ad : ""),
    "Dönem: " + yemek.donem,
    "Süre: " + (yemek.sure.hazirlikDk + yemek.sure.pismeDk) + " dk"
  ];

  kutu.replaceChildren();
  bilgiler.forEach((bilgi) => kutu.appendChild(elemanOlustur("span", "etiket", bilgi)));

  const baglanti = elemanOlustur("a", null, "Hikâyenin tamamı →");
  baglanti.href = "yemek.html?id=" + encodeURIComponent(yemek.id);
  kutu.appendChild(baglanti);
}

/* ---------- Yöre kartları ---------- */

function yoreleriListele(veri, kutu) {
  kutu.replaceChildren();

  veri.bolgeler.forEach((bolge, sira) => {
    const yemekSayisi = veri.yemekler.filter((yemek) => yemek.bolge === bolge.id).length;

    const kart = elemanOlustur("a", "yore-kart yuksel");
    kart.href = "yoreler.html#" + bolge.id;
    kart.style.setProperty("--yore-renk", bolge.renk);
    kart.style.setProperty("--sira", sira);

    kart.appendChild(elemanOlustur("span", "yore-kart__no etiket", ikiHaneli(sira + 1) + " · " + yemekSayisi + " yemek"));
    kart.appendChild(elemanOlustur("h3", null, bolge.ad));
    kart.appendChild(elemanOlustur("p", null, bolge.ozet));
    kutu.appendChild(kart);
  });
}
