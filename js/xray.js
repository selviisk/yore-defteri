/* =========================================================
   xray.js — tabak inceleme (X-Ray) motoru
   Ana sayfa ve yemek detay sayfası bu dosyayı ortak kullanır.

   Kullanım: xrayKur(kapsayici, yemek, katmanTurleri)
   - Tabak görselinin üzerine her katman için bir nokta (button) koyar.
   - Noktaya tıklanınca yan panel katmanın bilgileriyle dolar.
   - "Röntgen" düğmesi sahneyi tarama moduna geçirir.
   - Sol / sağ ok tuşlarıyla katmanlar arasında gezilir.
   ========================================================= */

// Röntgen modu, tabak değişse de açık kalsın diye dışarıda tutulur.
let rontgenAcik = false;

function xrayKur(kapsayici, yemek, katmanTurleri) {
  const katmanlar = yemek.tabak.katmanlar;
  let seciliSira = -1;

  /* --- İskelet --- */
  const xray = elemanOlustur("div", "xray");
  xray.classList.toggle("xray--rontgen", rontgenAcik);

  const sahne = elemanOlustur("div", "xray__sahne");
  const tabak = elemanOlustur("div", "xray__tabak");
  const gorsel = document.createElement("img");
  gorsel.src = yemek.tabak.gorsel;
  gorsel.alt = yemek.tabak.alt;
  gorsel.width = 400;
  gorsel.height = 400;
  tabak.appendChild(gorsel);
  sahne.appendChild(tabak);
  sahne.appendChild(elemanOlustur("div", "xray__tarama"));
  sahne.appendChild(elemanOlustur("span", "xray__olcu etiket-mono", "Fotoğraf · " + katmanlar.length + " katman"));

  /* --- Noktalar --- */
  const noktalar = katmanlar.map((katman, sira) => {
    const nokta = elemanOlustur("button", "nokta");
    nokta.type = "button";
    nokta.setAttribute("aria-label", katman.ad + " katmanını incele");
    nokta.style.setProperty("--x", katman.konum.x);
    nokta.style.setProperty("--y", katman.konum.y);
    nokta.style.setProperty("--sira", sira);

    const tur = katmanTurleri[katman.tur];
    if (tur) {
      nokta.style.setProperty("--tur-renk", tur.renk);
    }
    // Etiket yönü veride belirtilmişse ona uyulur; yoksa sağ kenara yakın
    // noktaların etiketi sola açılır.
    const solaAcilsin = katman.etiket ? katman.etiket === "sol" : katman.konum.x > 58;
    nokta.classList.toggle("nokta--sol", solaAcilsin);

    const etiket = elemanOlustur("span", "nokta__etiket");
    etiket.setAttribute("aria-hidden", "true");
    etiket.appendChild(elemanOlustur("span", "nokta__no", ikiHaneli(sira + 1)));
    etiket.appendChild(elemanOlustur("span", "nokta__ad", katman.ad));
    nokta.appendChild(etiket);

    nokta.addEventListener("click", () => katmaniSec(sira));
    nokta.addEventListener("pointerenter", () => etiketiSigdir(nokta));
    sahne.appendChild(nokta);
    return nokta;
  });

  /* --- Panel --- */
  const panel = elemanOlustur("aside", "xray__panel");
  panel.setAttribute("aria-label", yemek.ad + " katman bilgisi");

  const panelUst = elemanOlustur("div", "panel__ust");
  panelUst.appendChild(elemanOlustur("span", "etiket-mono", yemek.il + " · " + yemek.kategori));

  const rontgenDugmesi = elemanOlustur("button", "rontgen-dugme", "Röntgen");
  rontgenDugmesi.type = "button";
  rontgenDugmesi.setAttribute("aria-pressed", String(rontgenAcik));
  rontgenDugmesi.addEventListener("click", () => {
    rontgenAcik = xray.classList.toggle("xray--rontgen");
    rontgenDugmesi.setAttribute("aria-pressed", String(rontgenAcik));
  });
  panelUst.appendChild(rontgenDugmesi);

  const panelGovde = elemanOlustur("div", "panel__govde");
  panelGovde.setAttribute("aria-live", "polite");

  const panelAlt = elemanOlustur("div", "panel__alt");
  const oncekiDugme = elemanOlustur("button", "dugme", "← Önceki");
  const sonrakiDugme = elemanOlustur("button", "dugme", "Sonraki →");
  oncekiDugme.type = "button";
  sonrakiDugme.type = "button";
  oncekiDugme.addEventListener("click", () => katmaniKaydir(-1));
  sonrakiDugme.addEventListener("click", () => katmaniKaydir(1));
  panelAlt.append(oncekiDugme, sonrakiDugme);

  panel.append(panelUst, panelGovde, panelAlt);
  xray.append(sahne, panel);
  kapsayici.replaceChildren(xray);

  bosPaneliGoster();

  /* --- Klavye ile gezinme --- */
  xray.addEventListener("keydown", (olay) => {
    if (olay.key === "ArrowRight") {
      olay.preventDefault();
      katmaniKaydir(1);
    } else if (olay.key === "ArrowLeft") {
      olay.preventDefault();
      katmaniKaydir(-1);
    }
  });

  /* --- İç fonksiyonlar --- */

  // Etiket sahnenin dışına taşıyorsa noktanın öbür tarafına açılır (dar ekranlar için).
  function etiketiSigdir(nokta) {
    const etiket = nokta.querySelector(".nokta__etiket");
    const sahneKutusu = sahne.getBoundingClientRect();
    const noktaKutusu = nokta.getBoundingClientRect();
    const genislik = etiket.offsetWidth + 20;
    const sagdaYerVar = noktaKutusu.right + genislik <= sahneKutusu.right;
    const soldaYerVar = noktaKutusu.left - genislik >= sahneKutusu.left;

    if (nokta.classList.contains("nokta--sol") && !soldaYerVar && sagdaYerVar) {
      nokta.classList.remove("nokta--sol");
    } else if (!nokta.classList.contains("nokta--sol") && !sagdaYerVar && soldaYerVar) {
      nokta.classList.add("nokta--sol");
    }
  }
  function bosPaneliGoster() {
    const bos = elemanOlustur("div", "panel__icerik panel__bos");
    bos.appendChild(elemanOlustur("p", "etiket-mono panel__sayac", katmanlar.length + " katman bulundu"));
    bos.appendChild(elemanOlustur("h3", null, yemek.ad));
    bos.appendChild(elemanOlustur("p", "panel__aciklama", yemek.ozet));

    const ipucu = elemanOlustur("p", "panel__ipucu");
    ipucu.append(
      "Tabaktaki noktalara dokun ya da ",
      elemanOlustur("span", "kbd", "←"),
      " ",
      elemanOlustur("span", "kbd", "→"),
      " tuşlarıyla katmanlar arasında gez."
    );
    bos.appendChild(ipucu);
    panelGovde.replaceChildren(bos);
  }

  function katmaniKaydir(yon) {
    if (katmanlar.length === 0) {
      return;
    }
    // İlk basışta ilk (ya da son) katmandan başla, sonra döngüsel ilerle.
    const yeniSira = seciliSira === -1
      ? (yon > 0 ? 0 : katmanlar.length - 1)
      : (seciliSira + yon + katmanlar.length) % katmanlar.length;
    katmaniSec(yeniSira);
    noktalar[yeniSira].focus();
  }

  function katmaniSec(sira) {
    seciliSira = sira;
    const katman = katmanlar[sira];
    const tur = katmanTurleri[katman.tur];

    noktalar.forEach((nokta, i) => nokta.classList.toggle("aktif", i === sira));
    etiketiSigdir(noktalar[sira]);

    const icerik = elemanOlustur("div", "panel__icerik");
    const turAdi = tur ? tur.ad : katman.tur;
    icerik.appendChild(elemanOlustur(
      "p",
      "etiket-mono panel__sayac",
      "Katman " + ikiHaneli(sira + 1) + " / " + ikiHaneli(katmanlar.length) + " · " + turAdi
    ));
    icerik.appendChild(elemanOlustur("h3", null, katman.ad));
    icerik.appendChild(elemanOlustur("p", "panel__aciklama", katman.aciklama));

    const liste = elemanOlustur("ul", "cipler");
    liste.setAttribute("aria-label", "Malzemeler");
    katman.malzemeler.forEach((malzeme) => {
      liste.appendChild(elemanOlustur("li", "cip", malzeme));
    });
    icerik.appendChild(liste);

    const not = elemanOlustur("div", "panel__not");
    not.appendChild(elemanOlustur("span", "etiket-mono", "Tarih notu"));
    not.appendChild(elemanOlustur("p", null, katman.tarihNotu));
    icerik.appendChild(not);

    panelGovde.replaceChildren(icerik);
  }
}
