# Yöre Defteri

- **Canlı site:** https://yore.selviisik.com
- **GitHub deposu:** https://github.com/selviisk/yore-defteri

**Hazırlayan:** Selvi Işık · 231401048
**Ders:** CEN303 Web Mobil Programlama, Final Projesi

## Sitenin amacı

Yöre Defteri, geleneksel Türk yemeklerini yöreleriyle birlikte tanıtan bir rehberdir. Yedi bölgeden 24 yemeğin tarihçesi, kültürel hikâyesi, malzemeleri ve yapılışı anlatılır. X-Ray özelliğiyle yemeğin fotoğrafı üzerindeki noktalara dokunup tabağı katman katman incelemek mümkündür.

Site yalnızca HTML, CSS ve JavaScript ile yazıldı; çerçeve ya da hazır kütüphane kullanılmadı.

Proje geliştikçe diğer yöresel yemekler de eklenecek ve site daha da genişletilecektir.

## Sayfalar

| Sayfa | Dosya | Açıklama |
|---|---|---|
| Ana sayfa | `index.html` | Tanıtım, öne çıkan tarifler, X-Ray tabak inceleme ve yöre kartları |
| Yemekler | `yemekler.html` | Bütün yemekler; arama, bölge ve kategori filtresi, favoriler, liste görünümü |
| Yemek detayı | `yemek.html?id=...` | Künye, X-Ray, tarihçe, hikâye, porsiyona göre malzeme hesabı ve Vikipedi özeti |
| Yöreler | `yoreler.html` | Yedi bölgenin karo haritası ve seçilen bölgenin yemekleri |
| İletişim | `iletisim.html` | Doğrulamalı yemek önerisi formu |

## Gereksinimlerin karşılandığı yerler

### HTML

| Gereksinim | Yer |
|---|---|
| Ortak gezinme menüsü | Beş HTML dosyasının hepsinde, 26. satır |
| `header`, `nav`, `main`, `section`, `footer` | `index.html`: 18, 26, 65, 66 ve 137. satırlar |
| `article` | `js/ortak.js`, 175. satır (yemek kartı); `js/detay.js`, 193. satır (tarihçe) |
| `meta viewport` | Beş HTML dosyasının hepsinde, 5. satır |
| Doğrulama nitelikleri olan form | `iletisim.html`, 124. satır; `required` ve `minlength` 128, `type="email"` 134. satır |
| Görsellerde alt metni | `js/ortak.js`, 160. satır; metinler `data/yemekler.json` içinde |

### CSS

| Gereksinim | Yer |
|---|---|
| Tek harici stil dosyası | `css/style.css` |
| CSS değişkenleri (`:root`) | `css/style.css`, 23. satır |
| Grid | `css/style.css`, 1502. satır (yemek kartları) ve 2035. satır (bölge haritası) |
| Flexbox | `css/style.css`, 314. satır (menü) |
| Kırılma noktaları | `css/style.css`, 2628. satır (640 piksel) ve 2692. satır (1024 piksel) |
| Mobilde açılıp kapanan menü | `css/style.css`, 490 ve 509. satırlar; `js/ortak.js`, 255. satır |
| Geçiş ve animasyon | `css/style.css`, 235. satır (`transition`) ve 2552. satırdan itibaren (`@keyframes`) |
| `:hover` ve `:focus` durumları | `css/style.css`, 238. satır (`:hover`) ve 157. satır (`:focus-visible`) |

### JavaScript

| Gereksinim | Yer |
|---|---|
| `addEventListener` ile farklı olaylar | `click`: `js/ortak.js` 255; `submit`: `js/form.js` 67; `input`: `js/katalog.js` 76; `change`: `js/katalog.js` 81; `keydown`: `js/xray.js` 100 |
| `createElement` ile dinamik öğeler | `js/ortak.js`, 86. satır (yardımcı fonksiyon) ve 174. satır (yemek kartı) |
| Arama ve filtreleme | `js/katalog.js`, 198. satır |
| `classList` ile görünüm değiştirme | `js/ortak.js`, 24. satır (tema) ve 256. satır (menü) |
| `fetch` ve `async/await` | `js/ortak.js`, 66. satır (yerel JSON); `js/detay.js`, 310. satır (Vikipedi) |
| Yükleniyor ve hata durumları | `js/ortak.js`, 98. satır; kullanımı `js/katalog.js`, 34 ve 40. satırlar |
| `localStorage` | Tema: `js/ortak.js` 42; favoriler: `js/ortak.js` 136; form taslağı: `js/form.js` 197 |
| Gönderimde doğrulama (`preventDefault`) | `js/form.js`, 67-68. satırlar |
| Hata mesajının alanın yanında gösterilmesi | `js/form.js`, 107-111. satırlar |
| Başarılı gönderimde geri bildirim | `js/form.js`, 92. satır |
| Kullanıcı girdisinin `textContent` ile yazılması | `js/ortak.js`, 92. satır; `innerHTML` kullanılmadı |

## Kullanılan API ve veri

- **Vikipedi REST API:** Yemek detay sayfasındaki kısa özet `https://tr.wikipedia.org/api/rest_v1/page/summary/` adresinden alınır. API anahtarı gerektirmez.
- **Yerel veri:** Yemek ve bölge bilgileri `data/yemekler.json` dosyasından okunur.
- **Google Fonts:** Caveat Brush, Jost ve Kaushan Script.
- **Yuvalama fotoğrafı:** [E4024, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Yuvalama_%28half_a_portion%29.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Fotoğraf kırpıldı ve ışığı ayarlandı.
- **Diğer yemek fotoğrafları:** Pinterest'ten alındı.

Form bir sunucuya veri göndermez; öneriler yalnızca kullanıcının tarayıcısında saklanır.

## Yerelde çalıştırma

Zip dosyası bir klasöre çıkarıldıktan sonra `index.html` çift tıklanarak açılabilir. Tarayıcılar bu durumda `fetch` ile yerel dosya okumayı engellediği için veriler `data/yemekler-yedek.js` dosyasından alınır.

Site yerel sunucuyla da açılabilir; veriler o zaman `fetch` ile `data/yemekler.json` dosyasından okunur. VS Code'da Live Server eklentisi kullanılabilir ya da proje klasöründe şu komut çalıştırılabilir:

```
python -m http.server 5500
```

Ardından tarayıcıda `http://localhost:5500` adresi açılır.

## Yapay zekâ kullanımı

Bu projede Anthropic'in Claude Code aracından yararlanıldı.

| Nerede | Nasıl kullanıldı |
|---|---|
| HTML, CSS ve JavaScript | Kodun büyük bölümü isteklerim doğrultusunda Claude Code ile yazıldı ve düzeltildi |
| Tasarım | Sayfa düzeni, renkler, simgeler ve çaydanlık çizimi yapay zekâyla üretildi; "Yöre Defteri" adı yapay zekânın önerisidir |
| İçerik (`data/yemekler.json`) | Yemek açıklamaları, tarihçeler, malzemeler ve X-Ray notları yapay zekâyla hazırlandı |
| Fotoğraflar | Kırpma, boyutlandırma ve X-Ray noktalarının yerleştirilmesi yapay zekâyla yapıldı |
| Test, Git ve README | Kontroller, commit'lerin hazırlanması, ekran görüntüleri ve bu dosyanın taslağı yapay zekâyla yapıldı |

Projenin konusu, X-Ray fikri, tasarım fikri ve fotoğrafların seçimi bana aittir. Tasarımda internette ve Pinterest'te bulduğum örneklerden esinlendim.

## Ekran görüntüleri

### Masaüstü

| Ana sayfa | Yemekler |
|---|---|
| ![Ana sayfanın masaüstü görünümü](img/ekran/ana-sayfa-masaustu.jpg) | ![Yemekler sayfasının masaüstü görünümü](img/ekran/yemekler-masaustu.jpg) |

| Yemek detayı | X-Ray röntgen modu |
|---|---|
| ![İskender detay sayfasının masaüstü görünümü](img/ekran/yemek-detay-masaustu.jpg) | ![Röntgen modunun masaüstü görünümü](img/ekran/rontgen-masaustu.jpg) |

| Yöreler | İletişim |
|---|---|
| ![Yöreler sayfasının masaüstü görünümü](img/ekran/yoreler-masaustu.jpg) | ![İletişim sayfasının masaüstü görünümü](img/ekran/iletisim-masaustu.jpg) |

### Telefon

| Ana sayfa | Yemekler | Yemek detayı |
|---|---|---|
| ![Ana sayfanın telefon görünümü](img/ekran/ana-sayfa-telefon.jpg) | ![Yemekler sayfasının telefon görünümü](img/ekran/yemekler-telefon.jpg) | ![İskender detay sayfasının telefon görünümü](img/ekran/yemek-detay-telefon.jpg) |

| X-Ray röntgen modu | Yöreler | İletişim |
|---|---|---|
| ![Röntgen modunun telefon görünümü](img/ekran/rontgen-telefon.jpg) | ![Yöreler sayfasının telefon görünümü](img/ekran/yoreler-telefon.jpg) | ![İletişim sayfasının telefon görünümü](img/ekran/iletisim-telefon.jpg) |
