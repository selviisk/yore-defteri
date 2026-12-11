/* =========================================================
   form.js — iletişim / öneri formu
   - submit olayında preventDefault ile JavaScript doğrulaması
   - Hata mesajları ilgili alanın hemen altında
   - Başarılı gönderimde geri bildirim ve öneri listesi (localStorage)
   - Yarım kalan form taslak olarak saklanır (localStorage)
   - Çaydanlık maskotu imleci ve yazılan metni izler
   ========================================================= */

const TASLAK_ANAHTARI = "sofra-form-taslak";
const ONERI_ANAHTARI = "sofra-oneriler";

document.addEventListener("DOMContentLoaded", formuBaslat);

function formuBaslat() {
  const form = document.getElementById("oneri-formu");
  const alanlar = {
    ad: document.getElementById("ad"),
    eposta: document.getElementById("eposta"),
    yemekAdi: document.getElementById("yemek-adi"),
    bolge: document.getElementById("bolge"),
    mesaj: document.getElementById("mesaj"),
    onay: document.getElementById("onay"),
  };
  const konuSecimleri = form.querySelectorAll('input[name="konu"]');
  const sayac = document.getElementById("mesaj-sayac");
  const taslakNotu = document.getElementById("taslak-notu");
  const basariKutusu = document.getElementById("basari");
  const maskot = maskotKur(document.getElementById("maskot"));

  // Kullanıcı bir alandan çıkana kadar hata gösterilmez.
  const dokunulanlar = new Set();

  bolgeleriDoldur(alanlar.bolge);
  taslagiGeriYukle();
  sayaciGuncelle();
  yemekAdiZorunluMu();
  onerileriListele();

  /* --- Olaylar --- */

  form.addEventListener("input", (olay) => {
    if (olay.target === alanlar.mesaj) {
      sayaciGuncelle();
    }
    if (olay.target.name === "konu") {
      yemekAdiZorunluMu();
    }
    if (dokunulanlar.has(olay.target.name)) {
      alaniDogrula(olay.target.name);
    }
    taslagiKaydet();
    maskot.yaziyor(olay.target);
  });

  // focusout, blur'dan farklı olarak form üzerinde yakalanabilir (olay kabarcıklanır).
  form.addEventListener("focusout", (olay) => {
    const ad = olay.target.name;
    if (!ad || olay.target.type === "submit") {
      return;
    }
    dokunulanlar.add(ad);
    alaniDogrula(ad);
    maskot.yazmayiBirakti();
  });

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();

    const adlar = ["ad", "eposta", "konu", "yemekAdi", "mesaj", "onay"];
    const hataliAlanlar = adlar.filter((ad) => {
      dokunulanlar.add(ad);
      return !alaniDogrula(ad);
    });

    if (hataliAlanlar.length > 0) {
      maskot.uzgun();
      odaklanilacakAlan(hataliAlanlar[0]).focus();
      return;
    }

    const oneri = {
      ad: alanlar.ad.value.trim(),
      konu: seciliKonu(),
      yemekAdi: alanlar.yemekAdi.value.trim(),
      bolge: alanlar.bolge.value ? alanlar.bolge.selectedOptions[0].textContent : "",
      mesaj: alanlar.mesaj.value.trim(),
      tarih: new Date().toISOString(),
    };
    oneriyiKaydet(oneri);

    basariGoster(oneri);
    maskot.mutlu();

    form.reset();
    dokunulanlar.clear();
    localStorage.removeItem(TASLAK_ANAHTARI);
    taslakNotu.textContent = "";
    sayaciGuncelle();
    yemekAdiZorunluMu();
    onerileriListele();
  });

  /* --- Doğrulama --- */

  // Hata yoksa true döner; hata varsa mesajı alanın altına yazar.
  function alaniDogrula(ad) {
    const mesaj = hataMesajiBul(ad);
    const hataKutusu = document.getElementById(hataKutusuKimligi(ad));
    if (hataKutusu) {
      hataKutusu.textContent = mesaj;
    }

    if (ad === "konu") {
      konuSecimleri.forEach((secim) => secim.setAttribute("aria-invalid", String(mesaj !== "")));
    } else if (alanlar[ad]) {
      alanlar[ad].setAttribute("aria-invalid", String(mesaj !== ""));
    }
    return mesaj === "";
  }

  function hataMesajiBul(ad) {
    if (ad === "ad") {
      const deger = alanlar.ad.value.trim();
      if (deger === "") return "Adınızı yazın.";
      if (deger.length < 2) return "Ad en az 2 harf olmalı.";
      if (!/^[\p{L} .'-]+$/u.test(deger)) return "Ad yalnızca harf içerebilir.";
      return "";
    }
    if (ad === "eposta") {
      const deger = alanlar.eposta.value.trim();
      if (deger === "") return "E-posta adresinizi yazın.";
      // Tarayıcının kendi e-posta kontrolüne ek olarak alan adında nokta da aranır.
      if (alanlar.eposta.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(deger)) {
        return "Geçerli bir e-posta yazın (örn. ad@posta.com).";
      }
      return "";
    }
    if (ad === "konu") {
      return seciliKonu() ? "" : "Bir konu seçin.";
    }
    if (ad === "yemekAdi") {
      const deger = alanlar.yemekAdi.value.trim();
      if (seciliKonu() === "Yemek önerisi" && deger.length < 2) {
        return "Önerdiğiniz yemeğin adını yazın.";
      }
      return "";
    }
    if (ad === "mesaj") {
      const uzunluk = alanlar.mesaj.value.trim().length;
      if (uzunluk === 0) return "Kısa da olsa bir mesaj yazın.";
      if (uzunluk < 20) return "Mesaj en az 20 karakter olmalı (" + (20 - uzunluk) + " karakter daha).";
      return "";
    }
    if (ad === "onay") {
      return alanlar.onay.checked ? "" : "Devam etmek için onay kutusunu işaretleyin.";
    }
    return "";
  }

  function hataKutusuKimligi(ad) {
    return ad === "yemekAdi" ? "yemek-adi-hata" : ad + "-hata";
  }

  function odaklanilacakAlan(ad) {
    return ad === "konu" ? konuSecimleri[0] : alanlar[ad];
  }

  function seciliKonu() {
    const secili = form.querySelector('input[name="konu"]:checked');
    return secili ? secili.value : "";
  }

  // "Yemek önerisi" seçiliyse yemek adı da zorunlu olur.
  function yemekAdiZorunluMu() {
    const zorunlu = seciliKonu() === "Yemek önerisi";
    alanlar.yemekAdi.required = zorunlu;
    document.getElementById("yemek-zorunlu").hidden = !zorunlu;
  }

  function sayaciGuncelle() {
    const uzunluk = alanlar.mesaj.value.length;
    sayac.textContent = uzunluk + " / " + alanlar.mesaj.maxLength;
  }

  /* --- Taslak (localStorage) --- */

  function taslagiKaydet() {
    const taslak = {
      ad: alanlar.ad.value,
      eposta: alanlar.eposta.value,
      konu: seciliKonu(),
      yemekAdi: alanlar.yemekAdi.value,
      bolge: alanlar.bolge.value,
      mesaj: alanlar.mesaj.value,
    };
    localStorage.setItem(TASLAK_ANAHTARI, JSON.stringify(taslak));
    taslakNotu.textContent = "Taslak kaydedildi · " + new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  }

  function taslagiGeriYukle() {
    let taslak;
    try {
      taslak = JSON.parse(localStorage.getItem(TASLAK_ANAHTARI));
    } catch (hata) {
      taslak = null;
    }
    if (!taslak) {
      return;
    }
    alanlar.ad.value = taslak.ad || "";
    alanlar.eposta.value = taslak.eposta || "";
    alanlar.yemekAdi.value = taslak.yemekAdi || "";
    alanlar.mesaj.value = taslak.mesaj || "";
    alanlar.bolge.dataset.bekleyen = taslak.bolge || "";
    konuSecimleri.forEach((secim) => {
      secim.checked = secim.value === taslak.konu;
    });
    taslakNotu.textContent = "Yarım kalan taslağınız geri yüklendi.";
  }

  /* --- Başarı ve öneri listesi --- */

  function basariGoster(oneri) {
    basariKutusu.replaceChildren(
      elemanOlustur("h3", null, "Teşekkürler, " + oneri.ad + "!"),
      elemanOlustur("p", null, "“" + (oneri.yemekAdi || oneri.konu) + "” başlıklı öneriniz alındı ve bu tarayıcıya kaydedildi.")
    );
    basariKutusu.hidden = false;
    basariKutusu.focus();
  }

  function onerileriListele() {
    const oneriler = onerileriGetir();
    const bolum = document.getElementById("oneriler");
    const liste = document.getElementById("oneri-listesi");
    bolum.hidden = oneriler.length === 0;

    const maddeler = oneriler.slice().reverse().slice(0, 5).map((oneri) => {
      const madde = elemanOlustur("li", "oneri");
      const ust = elemanOlustur("div", "oneri__ust etiket-mono");
      ust.appendChild(elemanOlustur("span", null, oneri.konu + (oneri.bolge ? " · " + oneri.bolge : "")));
      ust.appendChild(elemanOlustur("time", null, new Date(oneri.tarih).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })));
      ust.lastChild.dateTime = oneri.tarih;
      madde.appendChild(ust);
      madde.appendChild(elemanOlustur("strong", null, oneri.yemekAdi || oneri.ad));
      madde.appendChild(elemanOlustur("p", null, oneri.mesaj));
      return madde;
    });
    liste.replaceChildren(...maddeler);
  }
}

function onerileriGetir() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ONERI_ANAHTARI));
    return Array.isArray(kayit) ? kayit : [];
  } catch (hata) {
    return [];
  }
}

function oneriyiKaydet(oneri) {
  const oneriler = onerileriGetir();
  oneriler.push(oneri);
  localStorage.setItem(ONERI_ANAHTARI, JSON.stringify(oneriler));
}

// Bölge seçenekleri JSON'dan gelir; yüklenemezse alan isteğe bağlı olduğu için form yine çalışır.
async function bolgeleriDoldur(secim) {
  try {
    const veri = await veriyiYukle();
    veri.bolgeler.forEach((bolge) => {
      const secenek = elemanOlustur("option", null, bolge.ad);
      secenek.value = bolge.id;
      secim.appendChild(secenek);
    });
    secim.value = secim.dataset.bekleyen || "";
  } catch (hata) {
    const secenek = elemanOlustur("option", null, "Bölge listesi yüklenemedi");
    secenek.disabled = true;
    secim.appendChild(secenek);
  }
}

/* ---------- Maskot ---------- */

function maskotKur(kok) {
  const agiz = document.getElementById("maskot-agiz");
  const AGIZLAR = {
    normal: "M96 138q14 8 28 0",
    mutlu: "M92 134q18 18 36 0",
    uzgun: "M98 144q12 -9 24 0",
    saskin: "M104 138a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
  };
  let zamanlayici = null;

  function bak(x, y) {
    kok.style.setProperty("--bak-x", x.toFixed(1) + "px");
    kok.style.setProperty("--bak-y", y.toFixed(1) + "px");
  }

  function durum(sinif, agizBicimi) {
    kok.classList.remove("maskot--hata", "maskot--mutlu", "maskot--yaziyor");
    // Animasyonun yeniden başlaması için sınıf bir sonraki karede eklenir.
    requestAnimationFrame(() => {
      if (sinif) {
        kok.classList.add(sinif);
      }
    });
    agiz.setAttribute("d", AGIZLAR[agizBicimi]);
  }

  // Göz bebekleri imlecin bulunduğu yöne kayar (en fazla 5 piksel).
  document.addEventListener("pointermove", (olay) => {
    if (kok.classList.contains("maskot--yaziyor")) {
      return;
    }
    const kutu = kok.getBoundingClientRect();
    const dx = olay.clientX - (kutu.left + kutu.width / 2);
    const dy = olay.clientY - (kutu.top + kutu.height / 2);
    const aci = Math.atan2(dy, dx);
    const uzaklik = Math.min(5, Math.hypot(dx, dy) / 40);
    bak(Math.cos(aci) * uzaklik, Math.sin(aci) * uzaklik);
  });

  return {
    // Yazılan metin uzadıkça bakış soldan sağa kayar, sanki satırı okuyormuş gibi.
    yaziyor(alan) {
      if (!alan.value || alan.type === "radio" || alan.type === "checkbox" || alan.tagName === "SELECT") {
        return;
      }
      const sinir = alan.maxLength > 0 ? Math.min(alan.maxLength, 60) : 60;
      const oran = Math.min(1, (alan.value.length % sinir) / sinir);
      kok.classList.remove("maskot--hata", "maskot--mutlu");
      kok.classList.add("maskot--yaziyor");
      agiz.setAttribute("d", AGIZLAR.saskin);
      bak(-5 + oran * 10, 4);
      clearTimeout(zamanlayici);
      zamanlayici = setTimeout(() => agiz.setAttribute("d", AGIZLAR.normal), 600);
    },
    yazmayiBirakti() {
      kok.classList.remove("maskot--yaziyor");
    },
    uzgun() {
      durum("maskot--hata", "uzgun");
    },
    mutlu() {
      durum("maskot--mutlu", "mutlu");
    },
  };
}
