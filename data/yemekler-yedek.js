/* yemekler.json dosyasının kopyası. Site sunucu olmadan (file://) açıldığında kullanılır. */
window.YEDEK_VERI = {
  "surum": "1.0",
  "guncelleme": "2026-12-15",
  "bolgeler": [
    {
      "id": "marmara",
      "ad": "Marmara",
      "renk": "#1E4C8F",
      "ozet": "Osmanlı saray mutfağının izleri ile Balkan göçlerinin lezzetleri aynı sofrada buluşur."
    },
    {
      "id": "ege",
      "ad": "Ege",
      "renk": "#5A6B38",
      "ozet": "Zeytinyağı, ot ve sebzenin başrolde olduğu, hafif ve mevsimsel bir mutfak."
    },
    {
      "id": "akdeniz",
      "ad": "Akdeniz",
      "renk": "#E3A03A",
      "ozet": "Közün, sacın ve bol baharatın sokak lezzetleriyle birleştiği sıcak bir mutfak."
    },
    {
      "id": "icanadolu",
      "ad": "İç Anadolu",
      "renk": "#8C5A2B",
      "ozet": "Buğday ve hamur işinin ustalaştığı, uzun kışlara dayanıklı bozkır mutfağı."
    },
    {
      "id": "karadeniz",
      "ad": "Karadeniz",
      "renk": "#2F6B5E",
      "ozet": "Hamsi, mısır unu ve tereyağının etrafında şekillenen, denizle dağ arasında bir mutfak."
    },
    {
      "id": "doguanadolu",
      "ad": "Doğu Anadolu",
      "renk": "#5B2C4A",
      "ozet": "Sert iklime karşı doyurucu etler ve şerbetli tatlılarla bilinen yayla mutfağı."
    },
    {
      "id": "guneydogu",
      "ad": "Güneydoğu Anadolu",
      "renk": "#C2302A",
      "ozet": "Antep fıstığı, isot ve bulgurla Türkiye'nin en baharatlı ve en zengin mutfaklarından biri."
    }
  ],
  "kategoriler": [
    "Ana yemek",
    "Hamur işi",
    "Çorba",
    "Tatlı",
    "Zeytinyağlı",
    "Kahvaltılık"
  ],
  "katmanTurleri": {
    "et": {
      "ad": "Et",
      "renk": "#8A3B22"
    },
    "sos": {
      "ad": "Sos",
      "renk": "#C2302A"
    },
    "baharat": {
      "ad": "Baharat",
      "renk": "#E3A03A"
    },
    "hamur": {
      "ad": "Hamur",
      "renk": "#C98B3C"
    },
    "sebze": {
      "ad": "Sebze",
      "renk": "#5A6B38"
    },
    "sut": {
      "ad": "Süt ürünü",
      "renk": "#8FA3B8"
    },
    "tatli": {
      "ad": "Tatlandırıcı",
      "renk": "#B5651D"
    },
    "kuruyemis": {
      "ad": "Kuruyemiş",
      "renk": "#A9744F"
    },
    "ekipman": {
      "ad": "Ekipman",
      "renk": "#5C534A"
    }
  },
  "yemekler": [
    {
      "id": "iskender",
      "ad": "İskender Kebap",
      "digerAdlari": [
        "Bursa kebabı",
        "Yoğurtlu kebap"
      ],
      "kategori": "Ana yemek",
      "bolge": "marmara",
      "il": "Bursa",
      "donem": "19. yüzyıl",
      "cografiIsaret": null,
      "oneCikan": true,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 40,
        "pismeDk": 30
      },
      "porsiyon": 4,
      "etiketler": [
        "kebap",
        "tereyağı",
        "döner",
        "yoğurt"
      ],
      "ozet": "İnce dilimlenmiş döner, tırnak pide, domates sosu ve masada dökülen kızgın tereyağıyla Bursa'nın imza tabağı.",
      "tarihce": [
        {
          "donem": "1860'lar",
          "metin": "Aile anlatısına göre Bursalı İskender Efendi, kuzu etini yatay şişte ve ateşin karşısında pişirmeyi denedi. Dikey ateş karşısında dönen bu yöntem, bugünkü dönerin atası sayılır."
        },
        {
          "donem": "20. yüzyıl",
          "metin": "Dükkânın ününü aile sürdürdü. Yoğurt, pide ve tereyağıyla sunulan tabak, Bursa'nın şehir kimliğiyle özdeşleşti."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Tereyağı sofrada dökülür",
        "metin": "İskender'in en bilinen anı, tabağın önünüze gelmesinden sonra yaşanır. Garson kızgın tereyağını masada, etin üzerinde gezdirerek döker. Cızırtı, yemeğin başladığının işaretidir.",
        "gelenek": "Bursa'da İskender'in yanında genellikle şıra içilir ve tatlı olarak kestane şekeri yenir."
      },
      "malzemeler": [
        {
          "ad": "Kuzu eti (döner)",
          "miktar": 500,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Tırnak pide",
          "miktar": 2,
          "birim": "adet",
          "grup": "hamur"
        },
        {
          "ad": "Domates sosu",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sos"
        },
        {
          "ad": "Tereyağı",
          "miktar": 100,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Süzme yoğurt",
          "miktar": 300,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Közlenmiş biber ve domates",
          "miktar": 4,
          "birim": "adet",
          "grup": "sebze"
        }
      ],
      "yapilisOzu": [
        "Kuzu eti ince yapraklar halinde şişe dizilir ve dikey ateşin karşısında pişirilir.",
        "Tırnak pide küp doğranıp tabağın tabanına serilir.",
        "Döner ince ince kesilip pidelerin üzerine yerleştirilir.",
        "Sıcak domates sosu etin üzerine gezdirilir, yanına yoğurt konur.",
        "Servis anında kızgın tereyağı masada dökülür."
      ],
      "tabak": {
        "gorsel": "img/yemekler/iskender.jpg",
        "alt": "Bakır sahanda domates sosuna bulanmış döner dilimleri, domates ve közlenmiş sivri biberle İskender kebap",
        "katmanlar": [
          {
            "id": "pide",
            "ad": "Tırnak pide",
            "tur": "hamur",
            "konum": {
              "x": 40,
              "y": 68
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Maya",
              "Su",
              "Tuz"
            ],
            "aciklama": "Tabağın tabanında, sosun altında kalır. Küp doğranan pide, sosu ve tereyağını emerek yumuşar.",
            "tarihNotu": "Pidenin tabanda kullanılması, yağı ve sosu boşa harcamayan esnaf mutfağının pratik bir çözümüdür."
          },
          {
            "id": "doner",
            "ad": "Kuzu döner",
            "tur": "et",
            "konum": {
              "x": 58,
              "y": 60
            },
            "etiket": "sag",
            "malzemeler": [
              "Kuzu eti",
              "Kuyruk yağı",
              "Tuz"
            ],
            "aciklama": "Yaprak yaprak dizilen et dikey ateşin karşısında döndürülerek pişirilir ve ince kesilir.",
            "tarihNotu": "Bu pişirme biçimi İskender Efendi'ye atfedilir ve dönerin bugünkü halinin başlangıcı kabul edilir."
          },
          {
            "id": "sos",
            "ad": "Domates sosu",
            "tur": "sos",
            "konum": {
              "x": 30,
              "y": 48
            },
            "etiket": "sag",
            "malzemeler": [
              "Domates",
              "Tereyağı",
              "Tuz"
            ],
            "aciklama": "Sade bir domates sosu. Etin üzerine gezdirilir, pideye kadar iner.",
            "tarihNotu": "Domatesin Anadolu mutfağına girişi 19. yüzyıla dayanır; bu da tabağın görece yeni bir yemek olduğunu gösterir."
          },
          {
            "id": "tereyagi",
            "ad": "Kızgın tereyağı",
            "tur": "sut",
            "konum": {
              "x": 22,
              "y": 56
            },
            "etiket": "sag",
            "malzemeler": [
              "Tereyağı"
            ],
            "aciklama": "Köpürene kadar ısıtılan tereyağı servis anında masada dökülür. Sosun üzerindeki parlaklık ondan gelir.",
            "tarihNotu": "Bursa ve çevresinin hayvancılığı, bol tereyağı kullanımını mümkün kılmıştır."
          },
          {
            "id": "biber",
            "ad": "Közlenmiş biber ve domates",
            "tur": "sebze",
            "konum": {
              "x": 63,
              "y": 38
            },
            "etiket": "sag",
            "malzemeler": [
              "Sivri biber",
              "Domates"
            ],
            "aciklama": "Kebapçı ocağında közlenen biber ve domates, yağlı tabağa tazelik katar.",
            "tarihNotu": "Közleme, kebapçı ocağının ateşinden yararlanmanın en eski yoludur."
          }
        ]
      },
      "eslesme": {
        "icecek": "Şıra",
        "yanina": "Kestane şekeri"
      },
      "vikipedi": "İskender_kebap",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: İskender kebap",
          "url": "https://tr.wikipedia.org/wiki/İskender_kebap"
        }
      ]
    },
    {
      "id": "manti",
      "ad": "Kayseri Mantısı",
      "digerAdlari": [
        "Mantı"
      ],
      "kategori": "Hamur işi",
      "bolge": "icanadolu",
      "il": "Kayseri",
      "donem": "Orta Asya kökenli",
      "cografiIsaret": null,
      "oneCikan": true,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 90,
        "pismeDk": 20
      },
      "porsiyon": 4,
      "etiketler": [
        "hamur",
        "yoğurt",
        "kıyma",
        "el emeği"
      ],
      "ozet": "Nohut tanesinden küçük bohçalar, sarımsaklı yoğurt ve tereyağında kızdırılmış pul biberle sabır isteyen bir tabak.",
      "tarihce": [
        {
          "donem": "Orta Asya",
          "metin": "Hamurun içine et koyup buharda ya da suda pişirme geleneği, Türklerin Orta Asya'dan Anadolu'ya getirdiği en eski yemeklerden biridir."
        },
        {
          "donem": "Anadolu",
          "metin": "Kayseri'de mantı küçüldükçe ustalık arttı. Bugün Kayseri mantısı, minik boyutuyla diğer yörelerin mantısından ayrılır."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Bir kaşığa kırk mantı",
        "metin": "Kayseri'de iyi bir mantının bir kaşığa kırk tane sığacak kadar küçük olması gerektiği söylenir. Eskiden genç kızların el becerisi, açtığı mantının inceliğiyle ölçülürdü.",
        "gelenek": "Mantı genellikle kadınların bir araya gelip birlikte açtığı, imece usulü hazırlanan bir yemektir."
      },
      "malzemeler": [
        {
          "ad": "Un",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Dana kıyma",
          "miktar": 250,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Kuru soğan",
          "miktar": 1,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Sarımsaklı yoğurt",
          "miktar": 400,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Tereyağı",
          "miktar": 60,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Pul biber, sumak, nane",
          "miktar": 1,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Sert bir hamur yoğrulur ve dinlendirilir.",
        "Hamur ince açılıp küçük kareler halinde kesilir.",
        "Her karenin ortasına bir parça kıymalı iç konur ve dört köşe birleştirilerek bohça yapılır.",
        "Mantılar kaynar suda haşlanır ve süzülür.",
        "Üzerine sarımsaklı yoğurt ve tereyağında kızdırılmış pul biber dökülür."
      ],
      "tabak": {
        "gorsel": "img/yemekler/manti.jpg",
        "alt": "Sarımsaklı yoğurt, kızdırılmış biberli tereyağı ve kuru naneyle servis edilmiş bir kase mantı",
        "katmanlar": [
          {
            "id": "bohca",
            "ad": "Hamur bohçası",
            "tur": "hamur",
            "konum": {
              "x": 22,
              "y": 78
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Yumurta",
              "Su",
              "Tuz"
            ],
            "aciklama": "İnce açılan hamur küçük karelere bölünür ve dört köşesi birleştirilerek kapatılır.",
            "tarihNotu": "Bohça biçimi, Orta Asya'daki buharda pişen hamur işlerinin Anadolu'daki küçülmüş halidir."
          },
          {
            "id": "ic",
            "ad": "Kıymalı iç",
            "tur": "et",
            "konum": {
              "x": 75,
              "y": 68
            },
            "etiket": "sol",
            "malzemeler": [
              "Dana kıyma",
              "Rendelenmiş soğan",
              "Tuz",
              "Karabiber"
            ],
            "aciklama": "Soğanla yoğrulmuş kıyma, her bohçaya nohut tanesi kadar konur.",
            "tarihNotu": "Kayseri'de iç ne kadar az ve mantı ne kadar küçükse ustalık o kadar büyük sayılır."
          },
          {
            "id": "yogurt",
            "ad": "Sarımsaklı yoğurt",
            "tur": "sut",
            "konum": {
              "x": 45,
              "y": 55
            },
            "etiket": "sag",
            "malzemeler": [
              "Yoğurt",
              "Sarımsak",
              "Tuz"
            ],
            "aciklama": "Oda sıcaklığındaki yoğurt sıcak mantının üzerine yayılır.",
            "tarihNotu": "Hamur işini yoğurtla birleştirmek, Türk mutfağının en karakteristik eşleşmelerinden biridir."
          },
          {
            "id": "sos",
            "ad": "Biberli tereyağı",
            "tur": "sos",
            "konum": {
              "x": 68,
              "y": 40
            },
            "etiket": "sol",
            "malzemeler": [
              "Tereyağı",
              "Pul biber",
              "Salça"
            ],
            "aciklama": "Tereyağı köpürünce pul biber eklenir ve kızgın halde tabağın üzerine dökülür.",
            "tarihNotu": "Bazı Kayseri evlerinde sosa domates salçası da eklenir."
          },
          {
            "id": "baharat",
            "ad": "Sumak ve nane",
            "tur": "baharat",
            "konum": {
              "x": 30,
              "y": 25
            },
            "etiket": "sag",
            "malzemeler": [
              "Sumak",
              "Kuru nane"
            ],
            "aciklama": "Servisten hemen önce serpilen sumak ekşilik, nane ise ferahlık katar.",
            "tarihNotu": "Sumak, limon yaygınlaşmadan önce Anadolu'nun asıl ekşi tadıydı."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Turşu"
      },
      "vikipedi": "Mantı",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Mantı",
          "url": "https://tr.wikipedia.org/wiki/Mantı"
        }
      ]
    },
    {
      "id": "baklava",
      "ad": "Antep Fıstıklı Baklava",
      "digerAdlari": [
        "Gaziantep baklavası"
      ],
      "kategori": "Tatlı",
      "bolge": "guneydogu",
      "il": "Gaziantep",
      "donem": "Osmanlı saray mutfağı",
      "cografiIsaret": true,
      "oneCikan": true,
      "zorluk": 5,
      "sure": {
        "hazirlikDk": 120,
        "pismeDk": 45
      },
      "porsiyon": 8,
      "etiketler": [
        "şerbetli",
        "antep fıstığı",
        "yufka",
        "bayram"
      ],
      "ozet": "Kırk kata yakın ince yufka, bol Antep fıstığı ve sade yağla pişen, ilk ısırıkta çıtırdayan bir tatlı.",
      "tarihce": [
        {
          "donem": "Osmanlı sarayı",
          "metin": "Topkapı Sarayı'nda Ramazan'ın on beşinde yeniçerilere tepsi tepsi baklava dağıtılırdı. Bu törene Baklava Alayı adı verilirdi."
        },
        {
          "donem": "Gaziantep",
          "metin": "Fıstığın anavatanlarından biri olan Gaziantep, baklavayı kendi ustalık geleneğiyle özdeşleştirdi. Gaziantep baklavası Avrupa Birliği'nde de coğrafi işaretle korunan ilk Türk ürünü oldu."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Bayram sabahının tepsisi",
        "metin": "Baklava, Türkiye'de bayram ziyaretlerinin ve müjdeli haberlerin tatlısıdır. Gaziantep'te ustalar yufkanın ışığı geçirecek kadar ince açılmasıyla övünür.",
        "gelenek": "Gaziantep'te baklava bazen kahvaltıda yenir ve yanında bir bardak soğuk süt içilir."
      },
      "malzemeler": [
        {
          "ad": "Un",
          "miktar": 1,
          "birim": "kg",
          "grup": "hamur"
        },
        {
          "ad": "Antep fıstığı",
          "miktar": 400,
          "birim": "g",
          "grup": "kuruyemis"
        },
        {
          "ad": "Sade yağ",
          "miktar": 500,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Toz şeker",
          "miktar": 800,
          "birim": "g",
          "grup": "tatli"
        },
        {
          "ad": "Su",
          "miktar": 600,
          "birim": "ml",
          "grup": "tatli"
        },
        {
          "ad": "Limon suyu",
          "miktar": 1,
          "birim": "çay kaşığı",
          "grup": "tatli"
        }
      ],
      "yapilisOzu": [
        "Hamur nişastayla, kâğıt inceliğinde yufkalar halinde açılır.",
        "Yufkalar tepsiye kat kat serilir; ortadaki katın üzerine bol fıstık konur.",
        "Baklava baklava dilimlenir ve üzerine kızgın sade yağ dökülür.",
        "Fırında altın rengi olana dek pişirilir.",
        "Sıcak baklavanın üzerine ılık şerbet dökülür ve dinlendirilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/baklava.jpg",
        "alt": "Bakır tabakta, üzeri toz Antep fıstığıyla kaplı dört dilim şerbetli baklava",
        "katmanlar": [
          {
            "id": "yufka",
            "ad": "Kat kat yufka",
            "tur": "hamur",
            "konum": {
              "x": 22,
              "y": 74
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Yumurta",
              "Nişasta"
            ],
            "aciklama": "Bir tepside kırka yakın kat yufka bulunur. Dilimin yanından bu katlar görülebilir.",
            "tarihNotu": "İnce yufka açma tekniği, Orta Asya'dan gelen yufka ekmeği geleneğine dayanır."
          },
          {
            "id": "fistik",
            "ad": "Antep fıstığı",
            "tur": "kuruyemis",
            "konum": {
              "x": 40,
              "y": 52
            },
            "etiket": "sag",
            "malzemeler": [
              "Boz iç fıstık"
            ],
            "aciklama": "Erken hasat edilen boz fıstık, rengini ve aromasını korur. Hem katların arasına hem de üstüne serpilir.",
            "tarihNotu": "Gaziantep, binlerce yıldır fıstık yetiştirilen bir bölgenin merkezidir."
          },
          {
            "id": "yag",
            "ad": "Sade yağ",
            "tur": "sut",
            "konum": {
              "x": 35,
              "y": 33
            },
            "etiket": "sag",
            "malzemeler": [
              "Tereyağından süzülmüş sade yağ"
            ],
            "aciklama": "Dilimlenen baklavanın üzerine kızgın dökülür. Katların çıtır ve ayrık olmasını sağlar.",
            "tarihNotu": "Antep ve Urfa çevresinde sade yağ geleneksel olarak koyun sütünden elde edilir."
          },
          {
            "id": "serbet",
            "ad": "Şerbet",
            "tur": "tatli",
            "konum": {
              "x": 78,
              "y": 42
            },
            "etiket": "sol",
            "malzemeler": [
              "Şeker",
              "Su",
              "Limon suyu"
            ],
            "aciklama": "Sıcak baklavaya ılık şerbet dökülür; tatlı şerbeti çeker ama çıtırlığını kaybetmez. Yüzeydeki parlaklık şerbettendir.",
            "tarihNotu": "Şerbetli tatlılar, şekerin pahalı olduğu dönemlerde saray ve konak sofralarının ayrıcalığıydı."
          }
        ]
      },
      "eslesme": {
        "icecek": "Türk kahvesi",
        "yanina": "Kaymak"
      },
      "vikipedi": "Baklava",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Baklava",
          "url": "https://tr.wikipedia.org/wiki/Baklava"
        }
      ]
    },
    {
      "id": "inegol-kofte",
      "ad": "İnegöl Köftesi",
      "digerAdlari": [],
      "kategori": "Ana yemek",
      "bolge": "marmara",
      "il": "Bursa (İnegöl)",
      "donem": "19. yüzyıl sonu",
      "cografiIsaret": true,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 30,
        "pismeDk": 15
      },
      "porsiyon": 4,
      "etiketler": [
        "köfte",
        "ızgara",
        "Balkan"
      ],
      "ozet": "Yalnızca et, soğan ve tuzla yapılan, baharatsız sadeliğiyle tanınan ızgara köfte.",
      "tarihce": [
        {
          "donem": "1890'lar",
          "metin": "Balkanlardan İnegöl'e göç eden ailelerin getirdiği köfte geleneği, ilçede kurulan köfteci dükkânlarıyla yaygınlaştı."
        },
        {
          "donem": "Günümüz",
          "metin": "İnegöl köftesi coğrafi işaretle tescillenmiştir ve ilçenin adını Türkiye'nin her yerine taşır."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Baharatsız bir iddia",
        "metin": "İnegöl köftecileri iyi etin baharata ihtiyaç duymadığını savunur. Köftenin lezzeti etin kalitesinden ve dinlendirme süresinden gelir.",
        "gelenek": "Köfte, piyaz ve közlenmiş biberle yenir."
      },
      "malzemeler": [
        {
          "ad": "Dana ve kuzu kıyma",
          "miktar": 500,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Kuru soğan",
          "miktar": 1,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Tuz",
          "miktar": 1,
          "birim": "çay kaşığı",
          "grup": "baharat"
        },
        {
          "ad": "Karbonat",
          "miktar": 1,
          "birim": "tutam",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Kıyma soğan ve tuzla uzun süre yoğrulur.",
        "Harç bir gece buzdolabında dinlendirilir.",
        "Parmak biçiminde şekil verilir.",
        "Kömür ateşinde ızgarada pişirilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/inegol-kofte.jpg",
        "alt": "Közlenmiş domates, sivri biber, kırmızı soğan ve pide eşliğinde ızgara İnegöl köfteleri",
        "katmanlar": [
          {
            "id": "kofte",
            "ad": "Izgara köfte",
            "tur": "et",
            "konum": {
              "x": 45,
              "y": 55
            },
            "etiket": "sag",
            "malzemeler": [
              "Dana ve kuzu kıyma",
              "Soğan",
              "Tuz"
            ],
            "aciklama": "Baharatsız harç bir gece dinlendirilir, parmak biçiminde şekillendirilip kömür ateşinde pişirilir.",
            "tarihNotu": "Balkanlardan İnegöl'e göç eden ailelerin getirdiği köfte geleneği, 19. yüzyıl sonunda dükkânlarla yaygınlaştı."
          },
          {
            "id": "domates",
            "ad": "Közlenmiş domates",
            "tur": "sebze",
            "konum": {
              "x": 8,
              "y": 35
            },
            "etiket": "sag",
            "malzemeler": [
              "Domates"
            ],
            "aciklama": "Köfteyle aynı ızgarada közlenir ve tabağa sulu bir tat katar.",
            "tarihNotu": "Kebapçı ve köfteci ocaklarında közlenmiş sebze, tabağın ayrılmaz parçasıdır."
          },
          {
            "id": "biber",
            "ad": "Sivri biber",
            "tur": "sebze",
            "konum": {
              "x": 35,
              "y": 15
            },
            "etiket": "sag",
            "malzemeler": [
              "Sivri biber"
            ],
            "aciklama": "Bütün halde közlenen sivri biber, köftenin yanında acı bir eşlikçidir.",
            "tarihNotu": "Biber, Anadolu mutfağına 16. yüzyıldan sonra Amerika'dan gelen ürünlerdendir."
          },
          {
            "id": "sogan",
            "ad": "Kırmızı soğan",
            "tur": "sebze",
            "konum": {
              "x": 12,
              "y": 62
            },
            "etiket": "sag",
            "malzemeler": [
              "Kırmızı soğan",
              "Maydanoz"
            ],
            "aciklama": "İnce halka doğranan soğan, köftenin yağını dengeler.",
            "tarihNotu": "Köfteci sofralarında soğan çoğu zaman piyazın bir parçası olarak gelir."
          },
          {
            "id": "pide",
            "ad": "Pide",
            "tur": "hamur",
            "konum": {
              "x": 85,
              "y": 25
            },
            "etiket": "sol",
            "malzemeler": [
              "Un",
              "Maya",
              "Su"
            ],
            "aciklama": "Köfte tabağının yanındaki pide, köfte suyunu almak için kullanılır.",
            "tarihNotu": "Ekmeksiz sofra, Anadolu'da eksik sofra sayılır."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Piyaz"
      },
      "vikipedi": "İnegöl_köfte",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: İnegöl köfte",
          "url": "https://tr.wikipedia.org/wiki/İnegöl_köfte"
        }
      ]
    },
    {
      "id": "keskek",
      "ad": "Keşkek",
      "digerAdlari": [
        "Herise",
        "Aşir"
      ],
      "kategori": "Ana yemek",
      "bolge": "ege",
      "il": "Manisa",
      "donem": "Yüzyıllar öncesine uzanan tören yemeği",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 720,
        "pismeDk": 240
      },
      "porsiyon": 20,
      "etiketler": [
        "düğün",
        "buğday",
        "UNESCO",
        "imece"
      ],
      "ozet": "Dövülmüş buğday ile etin saatlerce kazanda pişip tokmakla dövüldüğü, düğün ve bayramların ortak yemeği.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Keşkek, Anadolu'da düğün, sünnet ve hayır yemeklerinde büyük kazanlarda topluca pişirilen bir tören yemeğidir."
        },
        {
          "donem": "2011",
          "metin": "Keşkek geleneği, UNESCO İnsanlığın Somut Olmayan Kültürel Mirası Temsili Listesi'ne alındı."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Kazan başında davul zurna",
        "metin": "Keşkek dövülürken davul zurna çalınır, köyün gençleri sırayla tokmağı ele alır. Yemek kadar onu birlikte yapmak da önemlidir.",
        "gelenek": "Keşkek düğünden bir gün önce hazırlanır ve bütün köye dağıtılır."
      },
      "malzemeler": [
        {
          "ad": "Dövme buğday",
          "miktar": 1,
          "birim": "kg",
          "grup": "hamur"
        },
        {
          "ad": "Kemikli kuzu eti",
          "miktar": 1,
          "birim": "kg",
          "grup": "et"
        },
        {
          "ad": "Tereyağı",
          "miktar": 150,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Pul biber",
          "miktar": 1,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Buğday bir gece önceden ıslatılır.",
        "Et ve buğday kazanda saatlerce pişirilir.",
        "Kemikler ayıklanır ve karışım tokmakla dövülür.",
        "Üzerine biberli tereyağı dökülerek servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/keskek.jpg",
        "alt": "Beyaz tabakta, ortasına biberli tereyağı dökülmüş dövülmüş buğday keşkeği",
        "katmanlar": [
          {
            "id": "bugday",
            "ad": "Dövülmüş buğday",
            "tur": "hamur",
            "konum": {
              "x": 30,
              "y": 60
            },
            "etiket": "sag",
            "malzemeler": [
              "Kabuğu soyulmuş buğday"
            ],
            "aciklama": "Buğday bir gece ıslatılır, etle birlikte saatlerce pişirilir ve tokmakla dövülerek koyulaşır.",
            "tarihNotu": "Keşkek geleneği 2011'de UNESCO İnsanlığın Somut Olmayan Kültürel Mirası Temsili Listesi'ne alındı."
          },
          {
            "id": "et",
            "ad": "Lif lif kuzu eti",
            "tur": "et",
            "konum": {
              "x": 70,
              "y": 72
            },
            "etiket": "sol",
            "malzemeler": [
              "Kemikli kuzu eti"
            ],
            "aciklama": "Kemikten ayrılan et dövülürken buğdayla bütünleşir; liflerini tabakta görmek mümkündür.",
            "tarihNotu": "Kurban ve adak etlerinin topluca pişirildiği hayır yemeklerinde keşkek baş yemektir."
          },
          {
            "id": "yag",
            "ad": "Biberli tereyağı",
            "tur": "sos",
            "konum": {
              "x": 50,
              "y": 40
            },
            "etiket": "sag",
            "malzemeler": [
              "Tereyağı",
              "Pul biber"
            ],
            "aciklama": "Servis sırasında üzerine kızdırılmış biberli tereyağı dökülür.",
            "tarihNotu": "Kazan başında yağ dökme işi çoğu zaman ev sahibine ya da en yaşlı aşçıya bırakılır."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Zerde"
      },
      "vikipedi": "Keşkek",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Keşkek",
          "url": "https://tr.wikipedia.org/wiki/Keşkek"
        }
      ]
    },
    {
      "id": "zeytinyagli-enginar",
      "ad": "Zeytinyağlı Enginar",
      "digerAdlari": [],
      "kategori": "Zeytinyağlı",
      "bolge": "ege",
      "il": "İzmir (Urla)",
      "donem": "Osmanlı zeytinyağlıları geleneği",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 30,
        "pismeDk": 35
      },
      "porsiyon": 6,
      "etiketler": [
        "zeytinyağlı",
        "bahar",
        "vejetaryen"
      ],
      "ozet": "Enginar çanaklarının bezelye, havuç ve dereotuyla zeytinyağında pişip soğuk servis edildiği bir bahar tabağı.",
      "tarihce": [
        {
          "donem": "Osmanlı",
          "metin": "Sebzeyi zeytinyağında pişirip soğuk yeme geleneği, İstanbul ve Ege'nin konak mutfaklarında incelikli bir hal aldı."
        },
        {
          "donem": "Günümüz",
          "metin": "Urla enginarı bölgenin simgesi haline geldi ve her bahar adına festival düzenlenir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Ellerin kararması",
        "metin": "Enginar temizlemek Ege mutfaklarında bir bahar ritüelidir. Kararmasın diye limonlu suya atılan çanaklar, mevsimin geldiğini haber verir.",
        "gelenek": "Zeytinyağlılar sofrada ana yemekten önce, soğuk olarak yenir."
      },
      "malzemeler": [
        {
          "ad": "Enginar çanağı",
          "miktar": 6,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Bezelye ve havuç",
          "miktar": 2,
          "birim": "su bardağı",
          "grup": "sebze"
        },
        {
          "ad": "Zeytinyağı",
          "miktar": 0.5,
          "birim": "su bardağı",
          "grup": "sos"
        },
        {
          "ad": "Dereotu ve limon",
          "miktar": 1,
          "birim": "demet",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Enginarlar temizlenip limonlu suya alınır.",
        "Garnitür zeytinyağında hafifçe kavrulur.",
        "Çanaklar garnitürle doldurulup kısık ateşte pişirilir.",
        "Soğuyunca dereotuyla servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/zeytinyagli-enginar.jpg",
        "alt": "Bezelye, havuç ve dereotuyla doldurulmuş, limon dilimleriyle servis edilmiş zeytinyağlı enginar çanakları",
        "katmanlar": [
          {
            "id": "canak",
            "ad": "Enginar çanağı",
            "tur": "sebze",
            "konum": {
              "x": 13,
              "y": 68
            },
            "etiket": "sag",
            "malzemeler": [
              "Enginar"
            ],
            "aciklama": "Yaprakları ve tüyleri temizlenen enginarın kalbi, kararmasın diye limonlu suda bekletilir.",
            "tarihNotu": "Urla enginarı Ege'nin simgelerinden biridir ve her bahar adına festival düzenlenir."
          },
          {
            "id": "garnitur",
            "ad": "Bezelye ve havuç",
            "tur": "sebze",
            "konum": {
              "x": 62,
              "y": 35
            },
            "etiket": "sag",
            "malzemeler": [
              "Bezelye",
              "Havuç",
              "Patates",
              "Arpacık soğan"
            ],
            "aciklama": "Küp doğranan sebzeler zeytinyağında hafifçe kavrulup çanakların içine doldurulur.",
            "tarihNotu": "Sebzeyi zeytinyağında pişirip soğuk yeme geleneği, İstanbul ve Ege'nin konak mutfaklarında incelikli bir hal aldı."
          },
          {
            "id": "dereotu",
            "ad": "Dereotu",
            "tur": "baharat",
            "konum": {
              "x": 26,
              "y": 20
            },
            "etiket": "sag",
            "malzemeler": [
              "Taze dereotu"
            ],
            "aciklama": "Soğuyan yemeğin üzerine serpilir ve bahar kokusunu verir.",
            "tarihNotu": "Ege mutfağında ot kullanımı, Rum ve Türk mutfaklarının ortak mirasıdır."
          },
          {
            "id": "limon",
            "ad": "Limon",
            "tur": "sos",
            "konum": {
              "x": 42,
              "y": 56
            },
            "etiket": "sag",
            "malzemeler": [
              "Limon",
              "Zeytinyağı"
            ],
            "aciklama": "Pişirme suyuna eklenen limon hem kararmayı önler hem de ferah bir ekşilik verir.",
            "tarihNotu": "Zeytinyağlılar sofraya ana yemekten önce, soğuk olarak gelir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Limonata",
        "yanina": "Taze ekmek"
      },
      "vikipedi": "Zeytinyağlı_yemekler",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Zeytinyağlı yemekler",
          "url": "https://tr.wikipedia.org/wiki/Zeytinyağlı_yemekler"
        }
      ]
    },
    {
      "id": "tantuni",
      "ad": "Mersin Tantunisi",
      "digerAdlari": [
        "Tantuni"
      ],
      "kategori": "Ana yemek",
      "bolge": "akdeniz",
      "il": "Mersin",
      "donem": "20. yüzyıl",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 20,
        "pismeDk": 15
      },
      "porsiyon": 4,
      "etiketler": [
        "sokak lezzeti",
        "sac",
        "dürüm"
      ],
      "ozet": "Küçük doğranmış etin bükük sacda pamuk yağıyla çevrilip lavaşa sarıldığı Mersin sokak klasiği.",
      "tarihce": [
        {
          "donem": "20. yüzyıl",
          "metin": "Tantuni Mersin'de, çalışanların ayaküstü doyduğu bir sokak lezzeti olarak ortaya çıktı."
        },
        {
          "donem": "Günümüz",
          "metin": "Mersin'in simgesi olan tantuni, bugün Türkiye'nin her yanında tantuni dükkânlarıyla bilinir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Sacın sesi",
        "metin": "Tantuncu ustası sacın kenarında eti sürekli çevirir. Spatulanın sacda çıkardığı ritmik ses, dükkânın davetiyesidir.",
        "gelenek": "Tantuni, yanında acılı şalgamla yenir."
      },
      "malzemeler": [
        {
          "ad": "Dana eti",
          "miktar": 500,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Lavaş",
          "miktar": 4,
          "birim": "adet",
          "grup": "hamur"
        },
        {
          "ad": "Domates, maydanoz, soğan",
          "miktar": 1,
          "birim": "kase",
          "grup": "sebze"
        },
        {
          "ad": "İsot ve sumak",
          "miktar": 1,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Et haşlanıp küçük doğranır.",
        "Bükük sacda pamuk yağıyla çevrilir.",
        "Lavaşa domates, soğan ve maydanozla sarılır.",
        "Üzerine sumak serpilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/tantuni.jpg",
        "alt": "Lavaşa sarılmış, domatesli ve maydanozlu iki tantuni dürümü",
        "katmanlar": [
          {
            "id": "lavas",
            "ad": "Lavaş",
            "tur": "hamur",
            "konum": {
              "x": 15,
              "y": 25
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Su",
              "Tuz"
            ],
            "aciklama": "İnce lavaş sacda hafifçe ısıtılır, eti ve garnitürü sarar.",
            "tarihNotu": "Sac ekmeği, göçebe Türk mutfağının en eski ekmek biçimlerindendir."
          },
          {
            "id": "et",
            "ad": "Sacda dana eti",
            "tur": "et",
            "konum": {
              "x": 38,
              "y": 50
            },
            "etiket": "sag",
            "malzemeler": [
              "Dana eti",
              "Pamuk yağı",
              "Tuz"
            ],
            "aciklama": "Önce haşlanan et küçük doğranır, bükük sacda pamuk yağıyla çevrilir.",
            "tarihNotu": "Tantuni 20. yüzyılda Mersin'de ayaküstü doyurucu bir sokak lezzeti olarak doğdu."
          },
          {
            "id": "domates",
            "ad": "Domates ve soğan",
            "tur": "sebze",
            "konum": {
              "x": 72,
              "y": 38
            },
            "etiket": "sol",
            "malzemeler": [
              "Domates",
              "Soğan"
            ],
            "aciklama": "Dürümün içine taze domates ve soğan konur, etin sıcaklığıyla buluşur.",
            "tarihNotu": "Mersin'de tantuni domatesli ya da domatessiz istenebilir; usta sorar."
          },
          {
            "id": "sumak",
            "ad": "Sumak ve maydanoz",
            "tur": "baharat",
            "konum": {
              "x": 55,
              "y": 25
            },
            "etiket": "sag",
            "malzemeler": [
              "Sumak",
              "Maydanoz",
              "İsot"
            ],
            "aciklama": "Sarılmadan önce serpilen sumak ve maydanoz tantuninin karakterini tamamlar.",
            "tarihNotu": "Tantuni geleneksel olarak acılı şalgamla birlikte yenir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Şalgam",
        "yanina": "Turşu"
      },
      "vikipedi": "Tantuni",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Tantuni",
          "url": "https://tr.wikipedia.org/wiki/Tantuni"
        }
      ]
    },
    {
      "id": "adana-kebap",
      "ad": "Adana Kebabı",
      "digerAdlari": [
        "Kıyma kebabı"
      ],
      "kategori": "Ana yemek",
      "bolge": "akdeniz",
      "il": "Adana",
      "donem": "Geleneksel",
      "cografiIsaret": true,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 40,
        "pismeDk": 15
      },
      "porsiyon": 4,
      "etiketler": [
        "kebap",
        "zırh",
        "közde"
      ],
      "ozet": "Zırhla elde çekilen kuzu etinin geniş şişte közde pişirildiği acılı kebap.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Adana kebabının sırrı, etin makinede değil zırh denilen geniş bıçakla elde kıyılmasıdır."
        },
        {
          "donem": "Günümüz",
          "metin": "Adana kebabı coğrafi işaretle tescillidir; tescil, etin türünü ve kıyma yöntemini tanımlar."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Zırhın ritmi",
        "metin": "Kebapçıların tezgâhında zırhın tahtaya vuruşu bir ritim tutturur. Ustalar bu sesi duymadan iyi kebap olmayacağını söyler.",
        "gelenek": "Adana'da kebap sofrasının yanında mutlaka şalgam bulunur."
      },
      "malzemeler": [
        {
          "ad": "Kuzu eti ve kuyruk yağı",
          "miktar": 600,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Kırmızı pul biber",
          "miktar": 1,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        },
        {
          "ad": "Lavaş",
          "miktar": 4,
          "birim": "adet",
          "grup": "hamur"
        },
        {
          "ad": "Sumaklı soğan",
          "miktar": 1,
          "birim": "kase",
          "grup": "sebze"
        }
      ],
      "yapilisOzu": [
        "Et ve kuyruk yağı zırhla elde kıyılır.",
        "Pul biber ve tuzla yoğrulur.",
        "Geniş şişlere elle yayılır.",
        "Közde çevrilerek pişirilir ve lavaşla servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/adana-kebap.jpg",
        "alt": "Lavaş üzerinde iki şiş Adana kebabı, sumaklı kırmızı soğan, közlenmiş domates ve biber, maydanozla",
        "katmanlar": [
          {
            "id": "kebap",
            "ad": "Zırh kıyması kebap",
            "tur": "et",
            "konum": {
              "x": 60,
              "y": 40
            },
            "etiket": "sag",
            "malzemeler": [
              "Kuzu eti",
              "Kuyruk yağı",
              "Pul biber",
              "Tuz"
            ],
            "aciklama": "Et ve kuyruk yağı zırhla elde kıyılır, geniş şişlere elle yayılır ve közde pişirilir.",
            "tarihNotu": "Adana kebabı coğrafi işaretle tescillidir; tescil etin türünü ve kıyma yöntemini tanımlar."
          },
          {
            "id": "lavas",
            "ad": "Lavaş",
            "tur": "hamur",
            "konum": {
              "x": 10,
              "y": 85
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Su",
              "Tuz"
            ],
            "aciklama": "Kebabın altına serilen lavaş, kebabın yağını ve suyunu çeker.",
            "tarihNotu": "Kebapçılarda lavaş, kebabın hem tabağı hem de ekmeğidir."
          },
          {
            "id": "sogan",
            "ad": "Kırmızı soğan",
            "tur": "sebze",
            "konum": {
              "x": 42,
              "y": 74
            },
            "etiket": "sag",
            "malzemeler": [
              "Kırmızı soğan",
              "Sumak",
              "Maydanoz"
            ],
            "aciklama": "Sumakla ovulmuş soğan kebabın yanında gelir.",
            "tarihNotu": "Sumaklı soğan, Çukurova kebap sofrasının değişmez eşlikçisidir."
          },
          {
            "id": "domates",
            "ad": "Közlenmiş domates",
            "tur": "sebze",
            "konum": {
              "x": 20,
              "y": 14
            },
            "etiket": "sag",
            "malzemeler": [
              "Domates",
              "Sivri biber"
            ],
            "aciklama": "Kebapla aynı mangalda közlenen domates ve biber tabağa eklenir.",
            "tarihNotu": "Mangalın kenarı, sebzelerin közlendiği yerdir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Şalgam",
        "yanina": "Sumaklı soğan"
      },
      "vikipedi": "Adana_kebabı",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Adana kebabı",
          "url": "https://tr.wikipedia.org/wiki/Adana_kebabı"
        }
      ]
    },
    {
      "id": "etli-ekmek",
      "ad": "Etli Ekmek",
      "digerAdlari": [
        "Konya etli ekmeği"
      ],
      "kategori": "Hamur işi",
      "bolge": "icanadolu",
      "il": "Konya",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 60,
        "pismeDk": 10
      },
      "porsiyon": 4,
      "etiketler": [
        "taş fırın",
        "hamur",
        "kıyma"
      ],
      "ozet": "Bir metreye varan ince hamurun üzerine kıyma yayılıp taş fırında pişirildiği Konya klasiği.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Konya'da evde hazırlanan iç, mahalle fırınına götürülür ve fırıncı tarafından hamura yayılıp pişirilirdi."
        },
        {
          "donem": "Günümüz",
          "metin": "Etli ekmek hâlâ uzun ve ince haliyle, dilimlenerek servis edilir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Mahalle fırınının buluşması",
        "metin": "Fırın önünde sırasını bekleyen tepsiler, Konya'da mahallenin buluşma yeriydi. Her evin içi, kendi tarifinin imzasını taşırdı.",
        "gelenek": "Etli ekmek ayran ve közlenmiş biberle yenir."
      },
      "malzemeler": [
        {
          "ad": "Un",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Kıyma",
          "miktar": 400,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Domates ve sivri biber",
          "miktar": 3,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Tuz ve karabiber",
          "miktar": 1,
          "birim": "çay kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Hamur yoğrulur ve dinlendirilir.",
        "Kıyma, ince doğranmış domates ve biberle karıştırılır.",
        "Hamur uzun ve ince açılıp iç yayılır.",
        "Taş fırında birkaç dakika pişirilir ve dilimlenir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/etli-ekmek.jpg",
        "alt": "Tahta üzerinde dilimlenmiş, kıymalı iç harcıyla etli ekmek ve közlenmiş sivri biber",
        "katmanlar": [
          {
            "id": "hamur",
            "ad": "İnce hamur",
            "tur": "hamur",
            "konum": {
              "x": 35,
              "y": 60
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Maya",
              "Su",
              "Tuz"
            ],
            "aciklama": "Hamur ince ve uzun açılır; taş fırında birkaç dakikada pişip kenarları çıtırlaşır.",
            "tarihNotu": "Konya'da etli ekmek bir metreye varan uzunluğuyla bilinir."
          },
          {
            "id": "ic",
            "ad": "Kıymalı iç",
            "tur": "et",
            "konum": {
              "x": 55,
              "y": 18
            },
            "etiket": "sag",
            "malzemeler": [
              "Kıyma",
              "Soğan",
              "Tuz",
              "Karabiber"
            ],
            "aciklama": "Kıyma, ince doğranmış sebzelerle karıştırılıp hamura ince bir tabaka halinde yayılır.",
            "tarihNotu": "Eskiden her ev kendi içini hazırlayıp mahalle fırınına götürürdü."
          },
          {
            "id": "biber",
            "ad": "Sivri biber",
            "tur": "sebze",
            "konum": {
              "x": 25,
              "y": 35
            },
            "etiket": "sag",
            "malzemeler": [
              "Sivri biber"
            ],
            "aciklama": "Fırında közlenen sivri biber, etli ekmeğin yanında gelir.",
            "tarihNotu": "Mahalle fırını, Konya'da sosyal hayatın buluşma noktalarından biriydi."
          },
          {
            "id": "domates",
            "ad": "Domates",
            "tur": "sebze",
            "konum": {
              "x": 80,
              "y": 45
            },
            "etiket": "sol",
            "malzemeler": [
              "Domates",
              "Sivri biber"
            ],
            "aciklama": "İnce doğranan domates ve biber, kıymaya karıştırılarak içi sulu tutar.",
            "tarihNotu": "Konya'nın verimli ovası, sebze ve buğdayı aynı sofrada buluşturur."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Közlenmiş biber"
      },
      "vikipedi": "Etli_ekmek",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Etli ekmek",
          "url": "https://tr.wikipedia.org/wiki/Etli_ekmek"
        }
      ]
    },
    {
      "id": "hamsili-pilav",
      "ad": "Hamsili Pilav",
      "digerAdlari": [
        "Hamsi kuşu"
      ],
      "kategori": "Ana yemek",
      "bolge": "karadeniz",
      "il": "Trabzon, Rize",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 40,
        "pismeDk": 35
      },
      "porsiyon": 6,
      "etiketler": [
        "hamsi",
        "fırın",
        "kış"
      ],
      "ozet": "Hamsilerle kaplanmış bir kalıbın içinde fırınlanan, kuş üzümü ve dolmalık fıstıklı iç pilav.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Hamsinin bol olduğu kış aylarında Karadeniz mutfağı onu yüzlerce farklı biçimde sofraya getirdi. Hamsili pilav bunların en gösterişlisidir."
        },
        {
          "donem": "Günümüz",
          "metin": "Kalıptan ters çevrilerek çıkarılan pilav, özel günlerin ve misafir sofralarının yemeği olarak sürer."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Hamsiyle kırk yemek",
        "metin": "Karadeniz'de hamsiden kırk çeşit yemek yapıldığı söylenir. Hamsi tatlısından hamsi böreğine kadar uzanan bu çeşitlilik, balığın bölge kültüründeki yerini gösterir.",
        "gelenek": "Pilav kalıptan çıkarıldığında sofrada kesilir ve herkes ilk dilimi izler."
      },
      "malzemeler": [
        {
          "ad": "Taze hamsi",
          "miktar": 1,
          "birim": "kg",
          "grup": "et"
        },
        {
          "ad": "Pirinç",
          "miktar": 2,
          "birim": "su bardağı",
          "grup": "hamur"
        },
        {
          "ad": "Kuş üzümü ve dolmalık fıstık",
          "miktar": 0.5,
          "birim": "su bardağı",
          "grup": "tatli"
        },
        {
          "ad": "Tereyağı",
          "miktar": 60,
          "birim": "g",
          "grup": "sut"
        }
      ],
      "yapilisOzu": [
        "Hamsiler ayıklanıp kılçıkları çıkarılır.",
        "İç pilav kuş üzümü ve fıstıkla pişirilir.",
        "Kalıp hamsilerle kaplanır ve pilav doldurulur.",
        "Üstü hamsiyle kapatılıp fırınlanır ve ters çevrilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/hamsili-pilav.jpg",
        "alt": "Hamsilerle kaplanıp fırınlanmış, ortası limon gülü ve maydanozla süslenmiş hamsili pilav",
        "katmanlar": [
          {
            "id": "hamsi",
            "ad": "Hamsi zırhı",
            "tur": "et",
            "konum": {
              "x": 20,
              "y": 60
            },
            "etiket": "sag",
            "malzemeler": [
              "Taze hamsi"
            ],
            "aciklama": "Kılçıkları ayıklanan hamsiler kalıbın içine ışınsal olarak dizilir ve pilavı tamamen kaplar.",
            "tarihNotu": "Hamsinin bol olduğu kış aylarında Karadeniz mutfağı onu yüzlerce biçimde sofraya getirdi."
          },
          {
            "id": "pilav",
            "ad": "İç pilav",
            "tur": "hamur",
            "konum": {
              "x": 50,
              "y": 48
            },
            "etiket": "sag",
            "malzemeler": [
              "Pirinç",
              "Kuş üzümü",
              "Dolmalık fıstık",
              "Tarçın"
            ],
            "aciklama": "Hamsi kabuğunun içinde kuş üzümü ve dolmalık fıstıklı iç pilav saklıdır.",
            "tarihNotu": "Kalıp ters çevrilip sofrada kesildiğinde içteki pilav ortaya çıkar."
          },
          {
            "id": "limon",
            "ad": "Limon ve maydanoz",
            "tur": "sebze",
            "konum": {
              "x": 57,
              "y": 22
            },
            "etiket": "sag",
            "malzemeler": [
              "Limon",
              "Maydanoz"
            ],
            "aciklama": "Ortaya konan limon kabuğu gülü ve maydanoz hem süs hem de ferahlıktır.",
            "tarihNotu": "Karadeniz'de hamsinin yanına limon ve roka yakışır."
          },
          {
            "id": "tereyagi",
            "ad": "Tereyağı",
            "tur": "sut",
            "konum": {
              "x": 62,
              "y": 82
            },
            "etiket": "sol",
            "malzemeler": [
              "Tereyağı"
            ],
            "aciklama": "Fırına girmeden önce üzerine gezdirilen tereyağı hamsilerin kızarmasını sağlar.",
            "tarihNotu": "Yayla tereyağı Karadeniz mutfağının temel yağıdır."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Roka salatası"
      },
      "vikipedi": "Hamsili_pilav",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Hamsili pilav",
          "url": "https://tr.wikipedia.org/wiki/Hamsili_pilav"
        }
      ]
    },
    {
      "id": "kuymak",
      "ad": "Kuymak",
      "digerAdlari": [
        "Mıhlama",
        "Muhlama"
      ],
      "kategori": "Kahvaltılık",
      "bolge": "karadeniz",
      "il": "Trabzon, Rize",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 5,
        "pismeDk": 15
      },
      "porsiyon": 2,
      "etiketler": [
        "kahvaltı",
        "mısır unu",
        "peynir"
      ],
      "ozet": "Tereyağında kavrulan mısır ununun eriyen yayla peyniriyle uzayıp gittiği, sahanda yenen kahvaltılık.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Mısırın Karadeniz'in dik yamaçlarında temel ürün olmasıyla mısır unu, bölge mutfağının merkezine yerleşti."
        },
        {
          "donem": "Yayla kültürü",
          "metin": "Yaz aylarında yaylada yapılan tereyağı ve peynir, kuymağın asıl lezzetini verir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Peynir uzadıkça",
        "metin": "İyi bir kuymağın ölçüsü, kaşıkla alındığında peynirin ne kadar uzadığıdır. Sahan sofranın ortasına konur ve herkes aynı tavadan yer.",
        "gelenek": "Kuymak, yanında demli Rize çayıyla yenir."
      },
      "malzemeler": [
        {
          "ad": "Mısır unu",
          "miktar": 3,
          "birim": "yemek kaşığı",
          "grup": "hamur"
        },
        {
          "ad": "Tereyağı",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "sut"
        },
        {
          "ad": "Kolot veya çeçil peyniri",
          "miktar": 200,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Su",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "tatli"
        }
      ],
      "yapilisOzu": [
        "Tereyağı eritilir ve mısır unu kokusu çıkana kadar kavrulur.",
        "Su eklenip karıştırılır.",
        "Peynir eklenir ve kısık ateşte eriyene kadar beklenir.",
        "Yağı üste çıkınca sahanda servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/kuymak.jpg",
        "alt": "Döküm tavada uzayan peynirli kuymak, tahta kaşıkla kaldırılırken",
        "katmanlar": [
          {
            "id": "misir",
            "ad": "Mısır unu",
            "tur": "hamur",
            "konum": {
              "x": 30,
              "y": 75
            },
            "etiket": "sag",
            "malzemeler": [
              "Mısır unu",
              "Su"
            ],
            "aciklama": "Tereyağında kokusu çıkana kadar kavrulan mısır unu, kuymağın gövdesini oluşturur.",
            "tarihNotu": "Mısırın Karadeniz yamaçlarında temel ürün olmasıyla mısır unu, bölge mutfağının merkezine yerleşti."
          },
          {
            "id": "peynir",
            "ad": "Uzayan peynir",
            "tur": "sut",
            "konum": {
              "x": 55,
              "y": 30
            },
            "etiket": "sag",
            "malzemeler": [
              "Kolot ya da çeçil peyniri"
            ],
            "aciklama": "Eriyen yayla peyniri kaşıkla kaldırıldığında uzar; iyi kuymağın ölçüsü budur.",
            "tarihNotu": "Yaz aylarında yaylada yapılan peynir, kuymağın asıl lezzetini verir."
          },
          {
            "id": "tereyagi",
            "ad": "Tereyağı",
            "tur": "sut",
            "konum": {
              "x": 75,
              "y": 65
            },
            "etiket": "sol",
            "malzemeler": [
              "Yayla tereyağı"
            ],
            "aciklama": "Kuymak piştiğinde tereyağı yüzeye çıkar; bu, sahanın ateşten alınma işaretidir.",
            "tarihNotu": "Kuymak sahanı sofranın ortasına konur ve herkes aynı tavadan yer."
          }
        ]
      },
      "eslesme": {
        "icecek": "Rize çayı",
        "yanina": "Mısır ekmeği"
      },
      "vikipedi": "Kuymak",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Kuymak",
          "url": "https://tr.wikipedia.org/wiki/Kuymak"
        }
      ]
    },
    {
      "id": "cag-kebabi",
      "ad": "Cağ Kebabı",
      "digerAdlari": [
        "Erzurum cağ kebabı"
      ],
      "kategori": "Ana yemek",
      "bolge": "doguanadolu",
      "il": "Erzurum",
      "donem": "Geleneksel",
      "cografiIsaret": true,
      "oneCikan": false,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 720,
        "pismeDk": 30
      },
      "porsiyon": 6,
      "etiketler": [
        "kebap",
        "odun ateşi",
        "yatay şiş"
      ],
      "ozet": "Yatay şişte, odun ateşinde pişen ve küçük şişlere alınarak tek tek ikram edilen kuzu kebabı.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Cağ kebabı Erzurum ve çevresinde, Oltu ilçesinde yaygın olan yatay şiş geleneğinden gelir."
        },
        {
          "donem": "Günümüz",
          "metin": "Erzurum cağ kebabı coğrafi işaretle tescillidir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Yetti diyene kadar",
        "metin": "Cağ kebabında porsiyon yoktur. Usta, ince şişlere aldığı eti sofraya getirmeye devam eder; misafir yetti diyene kadar şişler gelir.",
        "gelenek": "Şişler tabakta sayılır ve hesap şiş sayısına göre yapılır."
      },
      "malzemeler": [
        {
          "ad": "Kuzu eti",
          "miktar": 1,
          "birim": "kg",
          "grup": "et"
        },
        {
          "ad": "Soğan suyu",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sebze"
        },
        {
          "ad": "Karabiber ve tuz",
          "miktar": 1,
          "birim": "çay kaşığı",
          "grup": "baharat"
        },
        {
          "ad": "Lavaş",
          "miktar": 4,
          "birim": "adet",
          "grup": "hamur"
        }
      ],
      "yapilisOzu": [
        "Et ince dilimlenip soğan suyu ve karabiberle bir gece marine edilir.",
        "Yaprak yaprak cağ şişine dizilir.",
        "Yatay olarak odun ateşinin karşısında döndürülür.",
        "Pişen kısımlar küçük şişlere alınarak servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/cag-kebabi.jpg",
        "alt": "Ahşap saplı cağ şişlerine dizilmiş, tabakta servis edilen cağ kebabı",
        "katmanlar": [
          {
            "id": "et",
            "ad": "Marine kuzu eti",
            "tur": "et",
            "konum": {
              "x": 45,
              "y": 50
            },
            "etiket": "sag",
            "malzemeler": [
              "Kuzu eti"
            ],
            "aciklama": "İnce dilimlenmiş et yaprak yaprak cağa dizilir ve yatay şişte odun ateşinde pişer.",
            "tarihNotu": "Cağ kebabı Erzurum'un Oltu ilçesiyle özdeşleşmiştir ve coğrafi işaretle tescillidir."
          },
          {
            "id": "sis",
            "ad": "Cağ şişi",
            "tur": "ekipman",
            "konum": {
              "x": 65,
              "y": 8
            },
            "etiket": "sol",
            "malzemeler": [
              "Ahşap saplı metal şiş"
            ],
            "aciklama": "Pişen kısımlar küçük şişlere alınarak sofraya getirilir.",
            "tarihNotu": "Cağ kebabında porsiyon yoktur; misafir yetti diyene kadar şiş gelir ve hesap şiş sayısına göre yapılır."
          },
          {
            "id": "marine",
            "ad": "Soğan suyu ve karabiber",
            "tur": "baharat",
            "konum": {
              "x": 25,
              "y": 30
            },
            "etiket": "sag",
            "malzemeler": [
              "Soğan suyu",
              "Karabiber",
              "Tuz"
            ],
            "aciklama": "Et bir gece soğan suyu ve karabiberle marine edilir; bu, etin yumuşamasını sağlar.",
            "tarihNotu": "Erzurum'un sert ikliminde et, sofranın en önemli enerji kaynağıydı."
          },
          {
            "id": "kenar",
            "ad": "Kızarmış kenarlar",
            "tur": "et",
            "konum": {
              "x": 70,
              "y": 78
            },
            "etiket": "sol",
            "malzemeler": [
              "Kuzu yağı"
            ],
            "aciklama": "Odun ateşine bakan yüz kızarır; usta yalnızca kızaran kısmı keser, şiş dönmeye devam eder.",
            "tarihNotu": "Yatay cağ, dikey dönerden farklı olarak doğrudan odun ateşiyle pişirilir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Ezme salata"
      },
      "vikipedi": "Cağ_kebabı",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Cağ kebabı",
          "url": "https://tr.wikipedia.org/wiki/Cağ_kebabı"
        }
      ]
    },
    {
      "id": "kadayif-dolmasi",
      "ad": "Kadayıf Dolması",
      "digerAdlari": [
        "Erzurum kadayıf dolması"
      ],
      "kategori": "Tatlı",
      "bolge": "doguanadolu",
      "il": "Erzurum",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 40,
        "pismeDk": 35
      },
      "porsiyon": 8,
      "etiketler": [
        "şerbetli",
        "ceviz",
        "kızartma"
      ],
      "ozet": "Tel kadayıfın cevizle sarılıp yağda kızartıldığı ve şerbete yatırıldığı Erzurum tatlısı.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Uzun ve soğuk kışları olan Erzurum'da yüksek enerjili şerbetli tatlılar sofraların vazgeçilmeziydi."
        },
        {
          "donem": "Günümüz",
          "metin": "Kadayıf dolması, cağ kebabından sonra Erzurum sofrasının ikinci imzası sayılır."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Kebabın ardından",
        "metin": "Erzurum'da bir misafir ağırlaması, cağ kebabıyla başlar ve kadayıf dolmasıyla biter. Tatlının ikramı, misafire gösterilen saygının işaretidir.",
        "gelenek": "Kadayıf dolması bayramlarda büyük tepsilerde hazırlanır."
      },
      "malzemeler": [
        {
          "ad": "Tel kadayıf",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Ceviz içi",
          "miktar": 250,
          "birim": "g",
          "grup": "kuruyemis"
        },
        {
          "ad": "Yumurta ve süt",
          "miktar": 1,
          "birim": "kase",
          "grup": "sut"
        },
        {
          "ad": "Şeker şerbeti",
          "miktar": 3,
          "birim": "su bardağı",
          "grup": "tatli"
        }
      ],
      "yapilisOzu": [
        "Kadayıf tutam tutam ayrılır.",
        "Her tutamın ortasına ceviz konup rulo yapılır.",
        "Rulolar yumurtalı sütle bağlanıp yağda kızartılır.",
        "Sıcak tatlı soğuk şerbete yatırılır."
      ],
      "tabak": {
        "gorsel": "img/yemekler/kadayif-dolmasi.jpg",
        "alt": "Mermer tabakta, üzeri fıstıkla süslü, şerbetli tel kadayıf dolmaları",
        "katmanlar": [
          {
            "id": "kadayif",
            "ad": "Tel kadayıf",
            "tur": "hamur",
            "konum": {
              "x": 40,
              "y": 72
            },
            "etiket": "sag",
            "malzemeler": [
              "Tel kadayıf",
              "Tereyağı"
            ],
            "aciklama": "Tutam tutam ayrılan tel kadayıf rulo yapılır ve kızartılarak altın rengi alır.",
            "tarihNotu": "Uzun ve soğuk kışları olan Erzurum'da yüksek enerjili şerbetli tatlılar sofraların vazgeçilmeziydi."
          },
          {
            "id": "ceviz",
            "ad": "Cevizli iç",
            "tur": "kuruyemis",
            "konum": {
              "x": 10,
              "y": 25
            },
            "etiket": "sag",
            "malzemeler": [
              "Ceviz içi"
            ],
            "aciklama": "Her rulonun ortasında iri çekilmiş ceviz bulunur.",
            "tarihNotu": "Erzurum'da kadayıf dolmasının içi geleneksel olarak cevizdir."
          },
          {
            "id": "fistik",
            "ad": "Fıstık süsü",
            "tur": "kuruyemis",
            "konum": {
              "x": 55,
              "y": 40
            },
            "etiket": "sag",
            "malzemeler": [
              "Antep fıstığı"
            ],
            "aciklama": "Servis öncesi üzerine serpilen fıstık renk ve aroma katar.",
            "tarihNotu": "Bayramlarda kadayıf dolması büyük tepsilerde hazırlanır."
          },
          {
            "id": "serbet",
            "ad": "Şerbet",
            "tur": "tatli",
            "konum": {
              "x": 75,
              "y": 58
            },
            "etiket": "sol",
            "malzemeler": [
              "Şeker",
              "Su",
              "Limon suyu"
            ],
            "aciklama": "Sıcak tatlı soğuk şerbete yatırılır; telleri şerbeti çeker ama çıtır kalır.",
            "tarihNotu": "Erzurum'da misafir ağırlaması cağ kebabıyla başlar, kadayıf dolmasıyla biter."
          }
        ]
      },
      "eslesme": {
        "icecek": "Çay",
        "yanina": "Kaymak"
      },
      "vikipedi": "Erzurum_kadayıf_dolması",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Erzurum kadayıf dolması",
          "url": "https://tr.wikipedia.org/wiki/Erzurum_kadayıf_dolması"
        }
      ]
    },
    {
      "id": "yuvalama",
      "ad": "Yuvalama",
      "digerAdlari": [],
      "kategori": "Çorba",
      "bolge": "guneydogu",
      "il": "Gaziantep",
      "donem": "Geleneksel bayram yemeği",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 5,
      "sure": {
        "hazirlikDk": 150,
        "pismeDk": 60
      },
      "porsiyon": 8,
      "etiketler": [
        "bayram",
        "yoğurtlu",
        "köfte",
        "imece"
      ],
      "ozet": "Nohut tanesinden küçük köftelerin kuzu eti ve nohutla yoğurtlu çorbada buluştuğu bayram sofrası yemeği.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Yuvalama, Gaziantep'te Ramazan Bayramı'nın ilk günü sofraya gelen en önemli yemektir."
        },
        {
          "donem": "2015",
          "metin": "Gaziantep, mutfak kültürüyle UNESCO Yaratıcı Şehirler Ağı'na gastronomi alanında katıldı."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Bayramdan önceki gece",
        "metin": "Arife günü evin kadınları bir araya gelir ve binlerce minik köfteyi elde yuvarlar. Bu birliktelik bayramın kendisi kadar önemlidir.",
        "gelenek": "Yuvalamanın yanında pilav servis edilir."
      },
      "malzemeler": [
        {
          "ad": "Pirinç unu ve kıyma (köfte)",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Kuşbaşı kuzu eti",
          "miktar": 400,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Haşlanmış nohut",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sebze"
        },
        {
          "ad": "Yoğurt",
          "miktar": 1,
          "birim": "kg",
          "grup": "sut"
        },
        {
          "ad": "Tereyağı ve kuru nane",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Köfte harcı yoğrulur ve nohut tanesinden küçük yuvarlanır.",
        "Et ve nohut haşlanır.",
        "Köfteler et suyunda pişirilir.",
        "Yoğurt çırpılıp kesilmeden eklenir.",
        "Naneli tereyağı dökülerek servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/yuvalama.jpg",
        "alt": "Metal kâsede minik köfteler, et parçaları ve nohutla yoğurtlu yuvalama, üzerinde naneli yağ",
        "kaynak": {
          "metin": "Fotoğraf: E4024, Wikimedia Commons · CC BY-SA 4.0 (kırpıldı, ışığı ayarlandı)",
          "adres": "https://commons.wikimedia.org/wiki/File:Yuvalama_(half_a_portion).jpg"
        },
        "katmanlar": [
          {
            "id": "yogurt",
            "ad": "Yoğurtlu çorba",
            "tur": "sut",
            "konum": {
              "x": 20,
              "y": 42
            },
            "etiket": "sag",
            "malzemeler": [
              "Yoğurt",
              "Yumurta",
              "Un"
            ],
            "aciklama": "Yoğurt kesilmesin diye yumurta ve unla çırpılıp et suyuna yavaşça eklenir.",
            "tarihNotu": "Yuvalama, Gaziantep'te Ramazan Bayramı'nın ilk günü sofraya gelen en önemli yemektir."
          },
          {
            "id": "kofte",
            "ad": "Minik köfteler",
            "tur": "hamur",
            "konum": {
              "x": 70,
              "y": 73
            },
            "etiket": "sol",
            "malzemeler": [
              "Pirinç unu",
              "Kıyma",
              "Tuz"
            ],
            "aciklama": "Harç nohut tanesinden küçük yuvarlanır; binlerce köfte elde tek tek yapılır.",
            "tarihNotu": "Arife günü evin kadınları bir araya gelip köfteleri birlikte yuvarlar."
          },
          {
            "id": "et",
            "ad": "Kuşbaşı kuzu eti",
            "tur": "et",
            "konum": {
              "x": 61,
              "y": 42
            },
            "etiket": "sag",
            "malzemeler": [
              "Kuşbaşı kuzu eti"
            ],
            "aciklama": "Et haşlanır, suyu çorbanın tabanı olur.",
            "tarihNotu": "Gaziantep 2015'te gastronomi alanında UNESCO Yaratıcı Şehirler Ağı'na katıldı."
          },
          {
            "id": "nohut",
            "ad": "Nohut",
            "tur": "sebze",
            "konum": {
              "x": 24,
              "y": 70
            },
            "etiket": "sag",
            "malzemeler": [
              "Haşlanmış nohut"
            ],
            "aciklama": "Önceden ıslatılıp haşlanan nohut, köftelerle aynı boyda olduğu için tabakta onlarla karışır.",
            "tarihNotu": "Nohut, Güneydoğu mutfağında et yemeklerinin en sık eşlikçisidir."
          },
          {
            "id": "nane",
            "ad": "Naneli tereyağı",
            "tur": "baharat",
            "konum": {
              "x": 46,
              "y": 29
            },
            "etiket": "sag",
            "malzemeler": [
              "Tereyağı",
              "Kuru nane"
            ],
            "aciklama": "Servisten önce tereyağında kızdırılan kuru nane çorbanın üzerine gezdirilir.",
            "tarihNotu": "Naneli yağ, yoğurtlu Anadolu çorbalarının ortak imzasıdır."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Pirinç pilavı"
      },
      "vikipedi": "Yuvalama",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Yuvalama",
          "url": "https://tr.wikipedia.org/wiki/Yuvalama"
        }
      ]
    },
    {
      "id": "cig-kofte",
      "ad": "Çiğ Köfte",
      "digerAdlari": [
        "Urfa çiğ köftesi"
      ],
      "kategori": "Ana yemek",
      "bolge": "guneydogu",
      "il": "Şanlıurfa",
      "donem": "Efsaneler kadar eski",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 60,
        "pismeDk": 0
      },
      "porsiyon": 6,
      "etiketler": [
        "isot",
        "bulgur",
        "yoğurma"
      ],
      "ozet": "İnce bulgurun isot ve baharatla uzun süre yoğrulduğu, ateş görmeden hazırlanan Urfa lezzeti.",
      "tarihce": [
        {
          "donem": "Efsane",
          "metin": "Urfa'da anlatılan bir efsaneye göre çiğ köfte, ateşin yakılmasının yasaklandığı bir günde ateşsiz yemek yapma çaresi olarak ortaya çıktı."
        },
        {
          "donem": "Günümüz",
          "metin": "Geleneksel tarif çiğ et içerir. Bugün satılan çiğ köftenin büyük kısmı ise etsiz olarak hazırlanır."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Sıra gecesinin yoğuranı",
        "metin": "Urfa'nın sıra gecelerinde çiğ köfte, erkeklerin sırayla yoğurduğu bir sohbet yemeğidir. Ne kadar uzun yoğrulursa o kadar iyi olur.",
        "gelenek": "Çiğ köfte, marul yaprağına sarılıp limon sıkılarak yenir."
      },
      "malzemeler": [
        {
          "ad": "İnce bulgur",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "İsot",
          "miktar": 3,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        },
        {
          "ad": "Biber ve domates salçası",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "sos"
        },
        {
          "ad": "Yeşil soğan ve maydanoz",
          "miktar": 1,
          "birim": "demet",
          "grup": "sebze"
        }
      ],
      "yapilisOzu": [
        "Bulgur, isot ve salçayla yoğrulmaya başlanır.",
        "Az az su eklenerek uzun süre yoğrulur.",
        "İnce doğranmış yeşillik eklenir.",
        "Elde sıkılarak şekil verilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/cig-kofte.jpg",
        "alt": "Elde sıkılmış çiğ köfteler, limon dilimleri ve maydanozla servis tabağında",
        "katmanlar": [
          {
            "id": "bulgur",
            "ad": "İnce bulgur",
            "tur": "hamur",
            "konum": {
              "x": 72,
              "y": 62
            },
            "etiket": "sol",
            "malzemeler": [
              "İnce bulgur",
              "Su"
            ],
            "aciklama": "Bulgur az az su eklenerek uzun süre yoğrulur; ne kadar yoğrulursa o kadar iyi olur.",
            "tarihNotu": "Urfa'nın sıra gecelerinde çiğ köfte, erkeklerin sırayla yoğurduğu bir sohbet yemeğidir."
          },
          {
            "id": "isot",
            "ad": "İsot ve salça",
            "tur": "baharat",
            "konum": {
              "x": 35,
              "y": 78
            },
            "etiket": "sag",
            "malzemeler": [
              "İsot",
              "Biber salçası",
              "Domates salçası"
            ],
            "aciklama": "Urfa'nın kurutulmuş kara biberi isot, köfteye rengini ve yanık acısını verir.",
            "tarihNotu": "Efsaneye göre çiğ köfte, ateş yakmanın yasaklandığı bir günde ateşsiz yemek yapma çaresi olarak doğdu."
          },
          {
            "id": "yesillik",
            "ad": "Maydanoz ve yeşil soğan",
            "tur": "sebze",
            "konum": {
              "x": 25,
              "y": 28
            },
            "etiket": "sag",
            "malzemeler": [
              "Maydanoz",
              "Yeşil soğan",
              "Nane"
            ],
            "aciklama": "Yoğurmanın sonunda ince doğranmış yeşillik eklenir.",
            "tarihNotu": "Bugün satılan çiğ köftelerin çoğu etsizdir; geleneksel tarif ise çiğ et içerir."
          },
          {
            "id": "limon",
            "ad": "Limon",
            "tur": "sebze",
            "konum": {
              "x": 62,
              "y": 12
            },
            "etiket": "sol",
            "malzemeler": [
              "Limon"
            ],
            "aciklama": "Köfte marul yaprağına sarılıp üzerine limon sıkılarak yenir.",
            "tarihNotu": "Çiğ köfte sofrasında marul, limon ve ayran eksik edilmez."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Marul ve limon"
      },
      "vikipedi": "Çiğ_köfte",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Çiğ köfte",
          "url": "https://tr.wikipedia.org/wiki/Çiğ_köfte"
        }
      ]
    },
    {
      "id": "perde-pilavi",
      "ad": "Perde Pilavı",
      "digerAdlari": [
        "Siirt perde pilavı"
      ],
      "kategori": "Ana yemek",
      "bolge": "guneydogu",
      "il": "Siirt",
      "donem": "Geleneksel düğün yemeği",
      "cografiIsaret": null,
      "oneCikan": true,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 60,
        "pismeDk": 50
      },
      "porsiyon": 8,
      "etiketler": [
        "düğün",
        "badem",
        "fırın"
      ],
      "ozet": "Tavuklu, bademli ve kuş üzümlü pilavın ince bir hamur perdesiyle kapatılıp fırınlandığı Siirt düğün yemeği.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Perde pilavı Siirt'te düğünlerde, damat evinde pişirilen bir yemektir."
        },
        {
          "donem": "Günümüz",
          "metin": "Bugün özel davetlerin ve bayram sofralarının gösterişli tabağı olarak da hazırlanır."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Bir evin sembolü",
        "metin": "Anlatılara göre hamurdan perde evi, pirinç bereketi, badem çocukları, tavuk ise yuvayı temsil eder. Yemek, yeni evlenen çifte iyi dileklerin bir ifadesidir.",
        "gelenek": "Pilav sofrada ters çevrilip perdesi kesilerek açılır."
      },
      "malzemeler": [
        {
          "ad": "Pirinç",
          "miktar": 2,
          "birim": "su bardağı",
          "grup": "hamur"
        },
        {
          "ad": "Haşlanmış tavuk",
          "miktar": 500,
          "birim": "g",
          "grup": "et"
        },
        {
          "ad": "Badem ve kuş üzümü",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "tatli"
        },
        {
          "ad": "Un, yoğurt ve tereyağı (perde)",
          "miktar": 1,
          "birim": "kase",
          "grup": "hamur"
        }
      ],
      "yapilisOzu": [
        "Tavuk haşlanıp didiklenir.",
        "Pirinç tavuk suyunda badem ve kuş üzümüyle pişirilir.",
        "Kalıp bademle döşenir ve hamur perdeyle kaplanır.",
        "Pilav doldurulup kapatılır, fırınlanır ve ters çevrilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/perde-pilavi.jpg",
        "alt": "Bademle süslenmiş hamur perdesi açılmış, içinden tavuklu ve kuş üzümlü pilav dökülen perde pilavı",
        "katmanlar": [
          {
            "id": "perde",
            "ad": "Hamur perde",
            "tur": "hamur",
            "konum": {
              "x": 18,
              "y": 40
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Yoğurt",
              "Tereyağı",
              "Yumurta"
            ],
            "aciklama": "Kalıbın iç yüzü ince bir hamurla kaplanır; fırında altın rengi bir kubbeye dönüşür.",
            "tarihNotu": "Anlatılara göre hamur perde, yeni kurulan evi temsil eder."
          },
          {
            "id": "badem",
            "ad": "Badem",
            "tur": "kuruyemis",
            "konum": {
              "x": 53,
              "y": 12
            },
            "etiket": "sag",
            "malzemeler": [
              "Badem"
            ],
            "aciklama": "Kalıbın tabanına dizilen bademler, pilav ters çevrilince kubbenin üstünde süs olur.",
            "tarihNotu": "Anlatılara göre bademler evde doğacak çocukları simgeler."
          },
          {
            "id": "uzum",
            "ad": "Kuş üzümü",
            "tur": "tatli",
            "konum": {
              "x": 56,
              "y": 52
            },
            "etiket": "sag",
            "malzemeler": [
              "Kuş üzümü",
              "Karabiber",
              "Tarçın"
            ],
            "aciklama": "Pilavın içindeki koyu taneler kuş üzümüdür; tatlı bir denge kurar.",
            "tarihNotu": "Perde pilavı Siirt'te düğünlerde, damat evinde pişirilir."
          },
          {
            "id": "pirinc",
            "ad": "Pirinç pilavı",
            "tur": "hamur",
            "konum": {
              "x": 40,
              "y": 70
            },
            "etiket": "sag",
            "malzemeler": [
              "Pirinç",
              "Tavuk suyu",
              "Tereyağı"
            ],
            "aciklama": "Pirinç tavuk suyunda pişirilir ve perdenin içine doldurulur.",
            "tarihNotu": "Anlatılara göre pirinç bereketi temsil eder."
          },
          {
            "id": "tavuk",
            "ad": "Didiklenmiş tavuk",
            "tur": "et",
            "konum": {
              "x": 30,
              "y": 88
            },
            "etiket": "sag",
            "malzemeler": [
              "Haşlanmış tavuk"
            ],
            "aciklama": "Haşlanan tavuk didiklenip pilavın içine karıştırılır.",
            "tarihNotu": "Sofrada perde kesilip pilav açıldığında herkes ilk dilimi izler."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Cacık"
      },
      "vikipedi": "Perde_pilavı",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Perde pilavı",
          "url": "https://tr.wikipedia.org/wiki/Perde_pilavı"
        }
      ]
    },
    {
      "id": "ayran-asi",
      "ad": "Ayran Aşı Çorbası",
      "digerAdlari": [
        "Ayran aşı",
        "Soğuk yayla çorbası"
      ],
      "kategori": "Çorba",
      "bolge": "doguanadolu",
      "il": "Erzurum",
      "donem": "Geleneksel yayla yemeği",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 20,
        "pismeDk": 40
      },
      "porsiyon": 6,
      "etiketler": [
        "yoğurt",
        "dövme",
        "yayla"
      ],
      "ozet": "Dövme buğday ve nohudun yoğurtla buluştuğu, yazın soğuk, kışın ılık içilen serinletici yayla çorbası.",
      "tarihce": [
        {
          "donem": "Yayla",
          "metin": "Hayvancılığın yaygın olduğu Doğu Anadolu yaylalarında bol bulunan yoğurt, buğdayla birleşerek hem doyurucu hem serinletici bir öğüne dönüştü."
        },
        {
          "donem": "Günümüz",
          "metin": "Ayran aşı bugün de yaz sofralarında soğuk olarak, ayran yerine içilen bir çorba gibi sunulur."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Yaz sıcağında bir kase serinlik",
        "metin": "Tarladan ya da yayladan dönenlere ikram edilen ayran aşı, susuzluğu da açlığı da aynı kasede giderir.",
        "gelenek": "Pişen buğday ve nohut iyice soğutulduktan sonra yoğurda karıştırılır; sıcakken karıştırılırsa yoğurt kesilir."
      },
      "malzemeler": [
        {
          "ad": "Dövme buğday",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "hamur"
        },
        {
          "ad": "Haşlanmış nohut",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sebze"
        },
        {
          "ad": "Süzme yoğurt",
          "miktar": 750,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Taze nane ve dereotu",
          "miktar": 1,
          "birim": "demet",
          "grup": "sebze"
        },
        {
          "ad": "Kuru nane",
          "miktar": 1,
          "birim": "yemek kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Dövme buğday bir gece önceden ıslatılıp yumuşayana kadar haşlanır.",
        "Nohut ayrıca haşlanır ve buğdaya eklenir.",
        "Karışım tamamen soğumaya bırakılır.",
        "Yoğurt suyla açılıp çırpılır, buğday ve nohut eklenir.",
        "Doğranmış nane ve dereotuyla soğuk servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/ayran-asi.jpg",
        "alt": "Tahta kaşıkla servis edilen, nohutlu ve taze otlu soğuk ayran aşı çorbası kasesi",
        "katmanlar": [
          {
            "id": "yogurt",
            "ad": "Yoğurt",
            "tur": "sut",
            "konum": {
              "x": 22,
              "y": 62
            },
            "etiket": "sag",
            "malzemeler": [
              "Süzme yoğurt",
              "Su",
              "Tuz"
            ],
            "aciklama": "Çorbanın gövdesi suyla açılmış yoğurttur; kıvamı ayrandan koyu, yoğurttan açıktır.",
            "tarihNotu": "Yoğurt, yayla hayvancılığının sofraya en çok taşıdığı üründür."
          },
          {
            "id": "bugday-nohut",
            "ad": "Dövme ve nohut",
            "tur": "hamur",
            "konum": {
              "x": 32,
              "y": 15
            },
            "etiket": "sag",
            "malzemeler": [
              "Dövme buğday",
              "Nohut"
            ],
            "aciklama": "Haşlanıp soğutulan buğday ve nohut çorbaya tok tutan dokusunu verir.",
            "tarihNotu": "Dövme, buğdayın taş dibekte kabuğundan ayrılmasıyla elde edilir."
          },
          {
            "id": "otlar",
            "ad": "Taze otlar",
            "tur": "sebze",
            "konum": {
              "x": 56,
              "y": 42
            },
            "etiket": "sol",
            "malzemeler": [
              "Taze nane",
              "Dereotu",
              "Reyhan"
            ],
            "aciklama": "Servisten hemen önce eklenen otlar çorbaya ferahlık katar.",
            "tarihNotu": "Yaylada toplanan yabani otlar da aynı amaçla kullanılır."
          }
        ]
      },
      "eslesme": {
        "icecek": "Soğuk su",
        "yanina": "Lavaş ve yeşil biber"
      },
      "vikipedi": "Ayran_çorbası",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Ayran çorbası",
          "url": "https://tr.wikipedia.org/wiki/Ayran_çorbası"
        }
      ]
    },
    {
      "id": "ankara-tava",
      "ad": "Ankara Tava",
      "digerAdlari": [
        "Tava",
        "Ankara usulü kuzu tava"
      ],
      "kategori": "Ana yemek",
      "bolge": "icanadolu",
      "il": "Ankara",
      "donem": "Geleneksel düğün yemeği",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 30,
        "pismeDk": 150
      },
      "porsiyon": 6,
      "etiketler": [
        "kuzu",
        "fırın",
        "arpa şehriye"
      ],
      "ozet": "Kuzu inciklerinin arpa şehriye pilavının üzerinde fırında ağır ağır piştiği, Ankara'nın düğün ve bayram tepsisi.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Ankara ve çevresinde düğün, nişan ve bayram sofralarının baş yemeği olarak mahalle fırınlarında pişirildi."
        },
        {
          "donem": "Günümüz",
          "metin": "Ev fırınlarına taşınan tava, bugün de kalabalık sofraların ve özel günlerin yemeği olmayı sürdürüyor."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Fırına giden tepsi",
        "metin": "Evlerde hazırlanan tepsiler sabah erkenden mahalle fırınına götürülür, öğle yemeğine kadar odun ateşinde pişmeye bırakılırdı.",
        "gelenek": "Tepsinin ortasına konan en büyük incik, sofranın büyüğüne ikram edilir."
      },
      "malzemeler": [
        {
          "ad": "Kuzu incik",
          "miktar": 6,
          "birim": "adet",
          "grup": "et"
        },
        {
          "ad": "Arpa şehriye",
          "miktar": 2,
          "birim": "su bardağı",
          "grup": "hamur"
        },
        {
          "ad": "Domates salçası",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "sos"
        },
        {
          "ad": "Tereyağı",
          "miktar": 50,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Sıcak et suyu",
          "miktar": 4,
          "birim": "su bardağı",
          "grup": "sos"
        }
      ],
      "yapilisOzu": [
        "İncikler tuzlanıp tepside fırında ön pişirmeye alınır.",
        "Arpa şehriye tereyağında kavrulur, salça eklenir.",
        "Şehriye tepsiye yayılır, incikler üzerine dizilir.",
        "Sıcak et suyu eklenip tepsi folyoyla kapatılır.",
        "Et kemikten ayrılana kadar kısık fırında pişirilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/ankara-tava.jpg",
        "alt": "Salçalı arpa şehriye pilavı üzerinde fırında pişmiş kemikli kuzu incikleri",
        "katmanlar": [
          {
            "id": "incik",
            "ad": "Kuzu incik",
            "tur": "et",
            "konum": {
              "x": 57,
              "y": 44
            },
            "etiket": "sol",
            "malzemeler": [
              "Kuzu incik",
              "Tuz",
              "Karabiber"
            ],
            "aciklama": "Kemikli incik uzun pişince yumuşar ve suyunu altındaki pilava bırakır.",
            "tarihNotu": "Ankara'nın bozkır kuzusu, yemeğin ününün kaynağı sayılır."
          },
          {
            "id": "kemik",
            "ad": "Kemik",
            "tur": "et",
            "konum": {
              "x": 14,
              "y": 66
            },
            "etiket": "sag",
            "malzemeler": [
              "İncik kemiği"
            ],
            "aciklama": "Kemik pişme boyunca pilava derin bir et lezzeti verir.",
            "tarihNotu": "Tavada et, kemiğinden kolayca ayrılıyorsa yemek hazır demektir."
          },
          {
            "id": "pilav",
            "ad": "Arpa şehriye pilavı",
            "tur": "hamur",
            "konum": {
              "x": 66,
              "y": 82
            },
            "etiket": "sol",
            "malzemeler": [
              "Arpa şehriye",
              "Tereyağı",
              "Et suyu"
            ],
            "aciklama": "Kavrulan şehriye, etin suyunu emerek fırında pilava dönüşür.",
            "tarihNotu": "Bazı evlerde şehriye yerine pirinç pilavı kullanılır."
          },
          {
            "id": "salca",
            "ad": "Salça ve tereyağı",
            "tur": "sos",
            "konum": {
              "x": 30,
              "y": 80
            },
            "etiket": "sag",
            "malzemeler": [
              "Domates salçası",
              "Tereyağı"
            ],
            "aciklama": "Salça pilava rengini, tereyağı da parlaklığını verir.",
            "tarihNotu": "Tepsinin kenarında kızaran pilav en çok kapışılan kısımdır."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Cacık ve turşu"
      },
      "vikipedi": "Ankara",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Ankara",
          "url": "https://tr.wikipedia.org/wiki/Ankara"
        }
      ]
    },
    {
      "id": "kunefe",
      "ad": "Hatay Künefesi",
      "digerAdlari": [
        "Künefe",
        "Antakya künefesi"
      ],
      "kategori": "Tatlı",
      "bolge": "akdeniz",
      "il": "Hatay",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 3,
      "sure": {
        "hazirlikDk": 20,
        "pismeDk": 15
      },
      "porsiyon": 4,
      "etiketler": [
        "tel kadayıf",
        "peynir",
        "şerbet"
      ],
      "ozet": "İki kat tel kadayıfın arasında eriyen tuzsuz peynir, üstünde sıcak şerbet ve fıstık: Hatay'ın sıcak yenen tatlısı.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Künefe, Doğu Akdeniz ve Arap mutfaklarıyla ortak bir tatlıdır. Hatay'da tel kadayıf ve yöreye özgü tuzsuz peynirle bugünkü biçimini aldı."
        },
        {
          "donem": "Günümüz",
          "metin": "Hatay künefesi bugün Türkiye'nin her yerinde bilinir; yine de en iyisinin Antakya'da yendiği söylenir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Sıcak sıcak, tepsiden",
        "metin": "Künefe bekletilmez. Küçük bakır tepsilerde ocakta pişer ve peyniri uzarken masaya gelir.",
        "gelenek": "Hatay'da künefe çoğu zaman yemekten sonra değil, ayrıca künefeci dükkânlarında yenir."
      },
      "malzemeler": [
        {
          "ad": "Tel kadayıf",
          "miktar": 250,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Tuzsuz künefe peyniri",
          "miktar": 200,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Tereyağı",
          "miktar": 100,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Şeker",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "tatli"
        },
        {
          "ad": "Toz Antep fıstığı",
          "miktar": 3,
          "birim": "yemek kaşığı",
          "grup": "kuruyemis"
        }
      ],
      "yapilisOzu": [
        "Şeker ve su kaynatılıp limonla şerbet yapılır ve soğutulur.",
        "Tel kadayıf eritilmiş tereyağıyla harmanlanır.",
        "Kadayıfın yarısı tepsiye bastırılır, üzerine peynir serilir.",
        "Kalan kadayıf üste kapatılır, iki yüzü ocakta kızartılır.",
        "Sıcak künefeye soğuk şerbet dökülür, fıstık serpilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/kunefe.jpg",
        "alt": "Tepsiden kaldırılan dilimden peyniri uzayan, üzeri toz fıstıklı Hatay künefesi",
        "katmanlar": [
          {
            "id": "kadayif",
            "ad": "Tel kadayıf",
            "tur": "hamur",
            "konum": {
              "x": 18,
              "y": 74
            },
            "etiket": "sag",
            "malzemeler": [
              "Tel kadayıf",
              "Tereyağı"
            ],
            "aciklama": "Tereyağıyla harmanlanan kadayıf ocakta kızarıp çıtır bir kabuk olur.",
            "tarihNotu": "Tel kadayıf, ince akıtılan hamurun sıcak sac üzerinde pişirilmesiyle yapılır."
          },
          {
            "id": "peynir",
            "ad": "Künefe peyniri",
            "tur": "sut",
            "konum": {
              "x": 66,
              "y": 74
            },
            "etiket": "sol",
            "malzemeler": [
              "Tuzsuz künefe peyniri"
            ],
            "aciklama": "Tuzsuz peynir ısınınca erir ve dilim kaldırılınca uzar.",
            "tarihNotu": "Hatay'ın tuzsuz peyniri künefenin olmazsa olmazıdır."
          },
          {
            "id": "fistik",
            "ad": "Antep fıstığı",
            "tur": "kuruyemis",
            "konum": {
              "x": 30,
              "y": 63
            },
            "etiket": "sag",
            "malzemeler": [
              "Toz Antep fıstığı"
            ],
            "aciklama": "Üste serpilen fıstık renk ve hafif bir tuzluluk katar.",
            "tarihNotu": "Fıstık komşu Gaziantep'ten gelir."
          },
          {
            "id": "serbet",
            "ad": "Şerbet",
            "tur": "tatli",
            "konum": {
              "x": 52,
              "y": 10
            },
            "etiket": "sol",
            "malzemeler": [
              "Şeker",
              "Su",
              "Limon"
            ],
            "aciklama": "Soğuk şerbet sıcak künefeye dökülür; böylece kadayıf hamurlaşmaz.",
            "tarihNotu": "Kuralı basittir: tatlı sıcaksa şerbet soğuk olur."
          }
        ]
      },
      "eslesme": {
        "icecek": "Türk kahvesi",
        "yanina": "Sade dondurma"
      },
      "vikipedi": "Künefe",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Künefe",
          "url": "https://tr.wikipedia.org/wiki/Künefe"
        }
      ]
    },
    {
      "id": "yaprak-sarma",
      "ad": "Zeytinyağlı Yaprak Sarma",
      "digerAdlari": [
        "Yalancı dolma",
        "Asma yaprağı sarması"
      ],
      "kategori": "Zeytinyağlı",
      "bolge": "ege",
      "il": "Ege geneli",
      "donem": "Osmanlı mutfağı",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 60,
        "pismeDk": 45
      },
      "porsiyon": 8,
      "etiketler": [
        "asma yaprağı",
        "zeytinyağı",
        "pirinç"
      ],
      "ozet": "Asma yaprağına parmak inceliğinde sarılan baharatlı pirincin zeytinyağında pişip soğuk sunulduğu Ege klasiği.",
      "tarihce": [
        {
          "donem": "Osmanlı",
          "metin": "Sarma ve dolmalar Osmanlı saray mutfağında geniş bir aile oluşturdu. Etsiz olanlara, gerçek dolmanın eti olmadığı için 'yalancı' dendi."
        },
        {
          "donem": "Günümüz",
          "metin": "Bağcılığın yaygın olduğu Ege'de taze asma yaprağı bahar aylarında toplanıp salamura edilir, yıl boyu kullanılır."
        }
      ],
      "kulturelHikaye": {
        "baslik": "İnce sarmak bir ustalık işi",
        "metin": "Ege'de bir evin sarmasının ne kadar ince olduğu, o evin mutfağının ölçüsü sayılır.",
        "gelenek": "Sarma tencereye sıkıca dizilir, üzerine ters bir tabak kapatılarak pişerken açılması önlenir."
      },
      "malzemeler": [
        {
          "ad": "Asma yaprağı",
          "miktar": 50,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Pirinç",
          "miktar": 2,
          "birim": "su bardağı",
          "grup": "hamur"
        },
        {
          "ad": "Kuru soğan",
          "miktar": 3,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Zeytinyağı",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sos"
        },
        {
          "ad": "Kuş üzümü ve dolmalık fıstık",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "kuruyemis"
        },
        {
          "ad": "Limon",
          "miktar": 1,
          "birim": "adet",
          "grup": "sebze"
        }
      ],
      "yapilisOzu": [
        "Soğan zeytinyağında kavrulur, fıstık ve pirinç eklenir.",
        "Kuş üzümü, nane ve baharatlar katılıp iç hazırlanır.",
        "Yapraklara az iç konup parmak inceliğinde sarılır.",
        "Sarmalar tencereye sıkıca dizilir, su ve limon eklenir.",
        "Kısık ateşte pişirilip tencerede soğutulur."
      ],
      "tabak": {
        "gorsel": "img/yemekler/yaprak-sarma.jpg",
        "alt": "Beyaz tabakta limon dilimleri ve maydanozla sunulmuş zeytinyağlı yaprak sarmalar",
        "katmanlar": [
          {
            "id": "yaprak",
            "ad": "Asma yaprağı",
            "tur": "sebze",
            "konum": {
              "x": 18,
              "y": 47
            },
            "etiket": "sag",
            "malzemeler": [
              "Salamura asma yaprağı"
            ],
            "aciklama": "İnce ve tüysüz yapraklar sarmayı yumuşak ve düzgün yapar.",
            "tarihNotu": "Ege'de yapraklar bahar aylarında genç asmalardan toplanır."
          },
          {
            "id": "ic",
            "ad": "Baharatlı iç",
            "tur": "hamur",
            "konum": {
              "x": 58,
              "y": 72
            },
            "etiket": "sol",
            "malzemeler": [
              "Pirinç",
              "Soğan",
              "Kuş üzümü",
              "Dolmalık fıstık",
              "Nane"
            ],
            "aciklama": "Pirinç pişerken şişer; bu yüzden yaprağa az iç konur.",
            "tarihNotu": "Kuş üzümü ve fıstık, Osmanlı mutfağından kalan bir alışkanlıktır."
          },
          {
            "id": "limon",
            "ad": "Limon",
            "tur": "sebze",
            "konum": {
              "x": 78,
              "y": 57
            },
            "etiket": "sol",
            "malzemeler": [
              "Limon"
            ],
            "aciklama": "Pişirme suyuna ve servise eklenen limon yağı dengeler.",
            "tarihNotu": "Sarma her zaman soğuk ve limonla yenir."
          },
          {
            "id": "maydanoz",
            "ad": "Maydanoz",
            "tur": "sebze",
            "konum": {
              "x": 70,
              "y": 37
            },
            "etiket": "sol",
            "malzemeler": [
              "Maydanoz"
            ],
            "aciklama": "Servis tabağına konan maydanoz renk katar.",
            "tarihNotu": "Ege mutfağında ot ve yeşillik neredeyse her tabağa eşlik eder."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Sarımsaklı yoğurt"
      },
      "vikipedi": "Yaprak_sarma",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Yaprak sarma",
          "url": "https://tr.wikipedia.org/wiki/Yaprak_sarma"
        }
      ]
    },
    {
      "id": "boyoz",
      "ad": "İzmir Boyozu",
      "digerAdlari": [
        "Boyoz"
      ],
      "kategori": "Kahvaltılık",
      "bolge": "ege",
      "il": "İzmir",
      "donem": "15. yüzyıl sonu",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 180,
        "pismeDk": 25
      },
      "porsiyon": 10,
      "etiketler": [
        "hamur",
        "tahin",
        "sokak lezzeti"
      ],
      "ozet": "Tahin ve yağla katlanan hamurun fırında kat kat kabardığı, haşlanmış yumurtayla yenen İzmir kahvaltısı.",
      "tarihce": [
        {
          "donem": "15. yüzyıl sonu",
          "metin": "İspanya'dan sürülüp Osmanlı topraklarına yerleşen Sefarad Yahudileri, boyozu İzmir'e getirdi."
        },
        {
          "donem": "Günümüz",
          "metin": "Boyoz bugün İzmir'in simgesi sayılır; şehrin dışında aynı lezzeti bulmanın zor olduğu söylenir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Boyoz, yumurta, çay",
        "metin": "İzmir'de sabahın klasiği; fırından yeni çıkmış boyoz, haşlanmış yumurta ve bir bardak çaydır.",
        "gelenek": "Hamur, yağda saatlerce dinlendirilir; boyozun katmanları bu sabırdan gelir."
      },
      "malzemeler": [
        {
          "ad": "Un",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Ayçiçek yağı",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sos"
        },
        {
          "ad": "Tahin",
          "miktar": 3,
          "birim": "yemek kaşığı",
          "grup": "sos"
        },
        {
          "ad": "Tuz",
          "miktar": 1,
          "birim": "çay kaşığı",
          "grup": "baharat"
        },
        {
          "ad": "Haşlanmış yumurta",
          "miktar": 5,
          "birim": "adet",
          "grup": "sut"
        }
      ],
      "yapilisOzu": [
        "Un, su ve tuzla yumuşak bir hamur yoğrulur.",
        "Hamur bezelere ayrılıp yağın içinde saatlerce dinlendirilir.",
        "Her beze incecik açılır, tahin sürülüp rulo yapılır.",
        "Rulolar yuvarlanarak top şekli verilir.",
        "Yüksek ısıda kızarıp kabarana kadar pişirilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/boyoz.jpg",
        "alt": "Üst üste dizilmiş, kat kat kabarmış altın renkli üç İzmir boyozu",
        "katmanlar": [
          {
            "id": "kabuk",
            "ad": "Kızarık kabuk",
            "tur": "hamur",
            "konum": {
              "x": 60,
              "y": 15
            },
            "etiket": "sol",
            "malzemeler": [
              "Hamur",
              "Yağ"
            ],
            "aciklama": "Yüksek ısıda pişen hamurun dışı çıtır, içi yumuşak kalır.",
            "tarihNotu": "Boyozcular fırını sabahın erken saatlerinde yakar."
          },
          {
            "id": "katlar",
            "ad": "İnce katlar",
            "tur": "hamur",
            "konum": {
              "x": 30,
              "y": 58
            },
            "etiket": "sag",
            "malzemeler": [
              "Un",
              "Su",
              "Ayçiçek yağı"
            ],
            "aciklama": "Yağda dinlenen hamur kağıt inceliğinde açılır ve kat kat kabarır.",
            "tarihNotu": "Bu teknik Sefarad mutfağından kalan bir mirastır."
          },
          {
            "id": "tahin",
            "ad": "Tahin",
            "tur": "sos",
            "konum": {
              "x": 72,
              "y": 84
            },
            "etiket": "sol",
            "malzemeler": [
              "Tahin"
            ],
            "aciklama": "Katların arasına sürülen tahin, boyoza kendine has kokusunu verir.",
            "tarihNotu": "Tahin, katların birbirine yapışmasını da engeller."
          }
        ]
      },
      "eslesme": {
        "icecek": "Çay",
        "yanina": "Haşlanmış yumurta"
      },
      "vikipedi": "Boyoz",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Boyoz",
          "url": "https://tr.wikipedia.org/wiki/Boyoz"
        }
      ]
    },
    {
      "id": "karalahana-corbasi",
      "ad": "Karalahana Çorbası",
      "digerAdlari": [
        "Pancar çorbası"
      ],
      "kategori": "Çorba",
      "bolge": "karadeniz",
      "il": "Trabzon ve Rize",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 20,
        "pismeDk": 60
      },
      "porsiyon": 6,
      "etiketler": [
        "karalahana",
        "barbunya",
        "mısır"
      ],
      "ozet": "Karalahana, barbunya ve mısırın ağır ateşte birlikte piştiği, Karadeniz kışlarının sıcak ve doyurucu çorbası.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Karadeniz'in nemli ikliminde kolayca yetişen karalahana, kış boyunca bahçeden eksik olmadı ve mutfağın temel sebzesi oldu."
        },
        {
          "donem": "Günümüz",
          "metin": "Yörede 'pancar' diye anılan karalahana, çorbadan sarmaya pek çok yemekte kullanılmaya devam ediyor."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Pancar ve mısır",
        "metin": "Karadeniz'de karalahanaya pancar denir. Çorbaya giren mısır, yörenin mısır ekmeği kültürünün bir parçasıdır.",
        "gelenek": "Çorba ilk günden çok ertesi gün, ısıtılınca daha lezzetli bulunur."
      },
      "malzemeler": [
        {
          "ad": "Karalahana",
          "miktar": 1,
          "birim": "demet",
          "grup": "sebze"
        },
        {
          "ad": "Haşlanmış barbunya",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "sebze"
        },
        {
          "ad": "Mısır tanesi ya da yarması",
          "miktar": 1,
          "birim": "su bardağı",
          "grup": "hamur"
        },
        {
          "ad": "Kuru soğan",
          "miktar": 1,
          "birim": "adet",
          "grup": "sebze"
        },
        {
          "ad": "Tereyağı",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "sut"
        },
        {
          "ad": "Pul biber",
          "miktar": 1,
          "birim": "çay kaşığı",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Karalahana yıkanıp kalın sapları ayıklanır ve doğranır.",
        "Soğan tereyağında kavrulur, pul biber eklenir.",
        "Karalahana ve mısır eklenip su ile kaynatılır.",
        "Haşlanmış barbunya eklenir.",
        "Sebzeler yumuşayana kadar kısık ateşte pişirilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/karalahana-corbasi.jpg",
        "alt": "Beyaz kasede barbunya ve mısır taneli, bol karalahanalı Karadeniz çorbası",
        "katmanlar": [
          {
            "id": "karalahana",
            "ad": "Karalahana",
            "tur": "sebze",
            "konum": {
              "x": 24,
              "y": 64
            },
            "etiket": "sag",
            "malzemeler": [
              "Karalahana"
            ],
            "aciklama": "Uzun pişen karalahana yumuşar ama rengini ve dokusunu korur.",
            "tarihNotu": "Karadeniz'de karalahana hemen her bahçede yetiştirilir."
          },
          {
            "id": "barbunya",
            "ad": "Barbunya",
            "tur": "sebze",
            "konum": {
              "x": 42,
              "y": 50
            },
            "etiket": "sag",
            "malzemeler": [
              "Barbunya"
            ],
            "aciklama": "Barbunya çorbayı doyurucu yapar ve suyunu koyulaştırır.",
            "tarihNotu": "Kuru fasulye çeşitleri kış için kurutulup saklanırdı."
          },
          {
            "id": "misir",
            "ad": "Mısır",
            "tur": "hamur",
            "konum": {
              "x": 57,
              "y": 60
            },
            "etiket": "sol",
            "malzemeler": [
              "Mısır tanesi"
            ],
            "aciklama": "Mısır çorbaya hafif bir tatlılık katar.",
            "tarihNotu": "Mısır, Karadeniz'in buğdayı sayılır."
          },
          {
            "id": "pul-biber",
            "ad": "Pul biber ve tereyağı",
            "tur": "baharat",
            "konum": {
              "x": 55,
              "y": 32
            },
            "etiket": "sol",
            "malzemeler": [
              "Pul biber",
              "Tereyağı"
            ],
            "aciklama": "Tereyağında kızdırılan pul biber suya rengini verir.",
            "tarihNotu": "Bazı evlerde çorbaya pişmiş et ya da kemik suyu da eklenir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Ayran",
        "yanina": "Mısır ekmeği"
      },
      "vikipedi": "Karalahana_çorbası",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Karalahana çorbası",
          "url": "https://tr.wikipedia.org/wiki/Karalahana_çorbası"
        }
      ]
    },
    {
      "id": "laz-boregi",
      "ad": "Laz Böreği",
      "digerAdlari": [
        "Rize Laz böreği",
        "Muhallebili börek"
      ],
      "kategori": "Tatlı",
      "bolge": "karadeniz",
      "il": "Rize",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 4,
      "sure": {
        "hazirlikDk": 40,
        "pismeDk": 45
      },
      "porsiyon": 8,
      "etiketler": [
        "yufka",
        "muhallebi",
        "şerbet"
      ],
      "ozet": "İnce yufka katlarının arasına muhallebi serilip fırınlanan, üzerine hafif şerbet dökülen Rize'nin tatlı böreği.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Karadeniz'de bol bulunan süt ve tereyağı, ince açılan yufkayla birleşerek börek ile tatlı arasında bir lezzete dönüştü."
        },
        {
          "donem": "Günümüz",
          "metin": "Rize'de pastanelerin ve bayram sofralarının vazgeçilmezi olan Laz böreği, bugün Türkiye'nin her yerinde bilinir."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Hem börek hem tatlı",
        "metin": "Adında börek geçse de Laz böreği tatlıdır. Yufkanın çıtırlığı ile muhallebinin yumuşaklığı aynı dilimde buluşur.",
        "gelenek": "Rize'de Laz böreği çoğunlukla demli bir Rize çayıyla birlikte ikram edilir."
      },
      "malzemeler": [
        {
          "ad": "Baklavalık yufka",
          "miktar": 500,
          "birim": "g",
          "grup": "hamur"
        },
        {
          "ad": "Süt",
          "miktar": 1,
          "birim": "litre",
          "grup": "sut"
        },
        {
          "ad": "İrmik ve un",
          "miktar": 4,
          "birim": "yemek kaşığı",
          "grup": "hamur"
        },
        {
          "ad": "Tereyağı",
          "miktar": 150,
          "birim": "g",
          "grup": "sut"
        },
        {
          "ad": "Şeker",
          "miktar": 2,
          "birim": "su bardağı",
          "grup": "tatli"
        },
        {
          "ad": "Fındık içi",
          "miktar": 2,
          "birim": "yemek kaşığı",
          "grup": "kuruyemis"
        }
      ],
      "yapilisOzu": [
        "Süt, şeker, irmik ve unla koyu bir muhallebi pişirilir.",
        "Yufkaların yarısı tereyağı sürülerek tepsiye serilir.",
        "Ilık muhallebi yufkaların üzerine yayılır.",
        "Kalan yufkalar yağlanarak üste kapatılır ve dilimlenir.",
        "Kızarana kadar pişirilip ılık şerbet dökülür."
      ],
      "tabak": {
        "gorsel": "img/yemekler/laz-boregi.jpg",
        "alt": "Mavi desenli tabakta kat kat çıtır yufkalı ve kalın muhallebili bir dilim Laz böreği",
        "katmanlar": [
          {
            "id": "ust-yufka",
            "ad": "Çıtır yufka",
            "tur": "hamur",
            "konum": {
              "x": 75,
              "y": 34
            },
            "etiket": "sol",
            "malzemeler": [
              "Baklavalık yufka",
              "Tereyağı"
            ],
            "aciklama": "Tereyağı sürülen ince yufkalar fırında altın rengini alır ve çıtırlaşır.",
            "tarihNotu": "Karadeniz'de yufkayı ince açmak bir ustalık göstergesidir."
          },
          {
            "id": "muhallebi",
            "ad": "Muhallebi",
            "tur": "sut",
            "konum": {
              "x": 28,
              "y": 55
            },
            "etiket": "sag",
            "malzemeler": [
              "Süt",
              "İrmik",
              "Un",
              "Şeker"
            ],
            "aciklama": "Koyu kıvamlı muhallebi, böreğin yumuşak ve serin iç katmanıdır.",
            "tarihNotu": "Yörenin bol sütü bu tatlının çıkış noktasıdır."
          },
          {
            "id": "findik",
            "ad": "Fındık",
            "tur": "kuruyemis",
            "konum": {
              "x": 48,
              "y": 16
            },
            "etiket": "sag",
            "malzemeler": [
              "Fındık içi"
            ],
            "aciklama": "Üste serpilen fındık hafif bir çıtırlık katar.",
            "tarihNotu": "Fındık, Rize ve çevresinin en önemli ürünlerinden biridir."
          },
          {
            "id": "serbet",
            "ad": "Şerbet",
            "tur": "tatli",
            "konum": {
              "x": 62,
              "y": 64
            },
            "etiket": "sol",
            "malzemeler": [
              "Şeker",
              "Su"
            ],
            "aciklama": "Hafif şerbet alt katlara iner ve böreği nemli tutar.",
            "tarihNotu": "Laz böreğinin şerbeti baklavanınkinden daha hafiftir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Rize çayı",
        "yanina": "Sade"
      },
      "vikipedi": "Laz_böreği",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Laz böreği",
          "url": "https://tr.wikipedia.org/wiki/Laz_böreği"
        }
      ]
    },
    {
      "id": "murtuga",
      "ad": "Murtuğa",
      "digerAdlari": [
        "Van murtuğası"
      ],
      "kategori": "Kahvaltılık",
      "bolge": "doguanadolu",
      "il": "Van",
      "donem": "Geleneksel",
      "cografiIsaret": null,
      "oneCikan": false,
      "zorluk": 2,
      "sure": {
        "hazirlikDk": 5,
        "pismeDk": 15
      },
      "porsiyon": 2,
      "etiketler": [
        "tereyağı",
        "un",
        "yumurta"
      ],
      "ozet": "Tereyağında kavrulan unun yumurtayla buluştuğu, Van kahvaltı sofralarının sıcak ve doyurucu tavası.",
      "tarihce": [
        {
          "donem": "Geleneksel",
          "metin": "Uzun ve sert kışların yaşandığı Van'da, evde her zaman bulunan un, yağ ve yumurtayla sabahları hızla hazırlanan bir yemek olarak ortaya çıktı."
        },
        {
          "donem": "Günümüz",
          "metin": "Zengin Van kahvaltısının sıcak tabaklarından biri olarak kahvaltı salonlarında da sunuluyor."
        }
      ],
      "kulturelHikaye": {
        "baslik": "Kış sabahının yakıtı",
        "metin": "Murtuğa, soğuk sabahlarda güne enerjik başlamak için yenir; azıcık malzemeyle kalabalık bir sofrayı doyurur.",
        "gelenek": "Bakır sahanda, sahandan doğrudan ekmekle yenir."
      },
      "malzemeler": [
        {
          "ad": "Tereyağı",
          "miktar": 3,
          "birim": "yemek kaşığı",
          "grup": "sut"
        },
        {
          "ad": "Un",
          "miktar": 4,
          "birim": "yemek kaşığı",
          "grup": "hamur"
        },
        {
          "ad": "Yumurta",
          "miktar": 3,
          "birim": "adet",
          "grup": "sut"
        },
        {
          "ad": "Tuz",
          "miktar": 1,
          "birim": "tutam",
          "grup": "baharat"
        }
      ],
      "yapilisOzu": [
        "Tereyağı bakır sahanda eritilir.",
        "Un eklenip kokusu çıkana ve rengi dönene kadar kavrulur.",
        "Yumurtalar kırılıp hızla karıştırılır.",
        "Yumurta pişip un topaklanınca ocaktan alınır.",
        "Sıcak olarak sahanda servis edilir."
      ],
      "tabak": {
        "gorsel": "img/yemekler/murtuga.jpg",
        "alt": "Bakır sahanda tereyağında kavrulmuş un ve yumurtayla hazırlanmış murtuğa",
        "katmanlar": [
          {
            "id": "un-yumurta",
            "ad": "Kavrulmuş un ve yumurta",
            "tur": "hamur",
            "konum": {
              "x": 55,
              "y": 56
            },
            "etiket": "sol",
            "malzemeler": [
              "Un",
              "Yumurta"
            ],
            "aciklama": "Tereyağında kavrulan un yumurtayla topaklanarak murtuğanın dokusunu oluşturur.",
            "tarihNotu": "Unun iyi kavrulması murtuğanın kokusunu belirler."
          },
          {
            "id": "tereyagi",
            "ad": "Tereyağı",
            "tur": "sut",
            "konum": {
              "x": 26,
              "y": 44
            },
            "etiket": "sag",
            "malzemeler": [
              "Tereyağı"
            ],
            "aciklama": "Murtuğanın bütün lezzeti tereyağından gelir.",
            "tarihNotu": "Van'ın yayla tereyağı bu tabağın asıl yıldızıdır."
          },
          {
            "id": "sahan",
            "ad": "Bakır sahan",
            "tur": "ekipman",
            "konum": {
              "x": 90,
              "y": 33
            },
            "etiket": "sol",
            "malzemeler": [
              "Bakır sahan"
            ],
            "aciklama": "Bakır sahan ısıyı eşit dağıtır ve yemeği sıcak tutar.",
            "tarihNotu": "Van kahvaltısında sıcak yemekler sahanında masaya gelir."
          }
        ]
      },
      "eslesme": {
        "icecek": "Çay",
        "yanina": "Otlu peynir ve bal-kaymak"
      },
      "vikipedi": "Murtuğa",
      "kaynaklar": [
        {
          "baslik": "Vikipedi: Murtuğa",
          "url": "https://tr.wikipedia.org/wiki/Murtuğa"
        }
      ]
    }
  ]
};
