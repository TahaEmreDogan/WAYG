const ADMIN_EMAIL = "admin@dgnlabs.app";

function isDesignatedAdminEmail(email) {
    return String(email || "").trim().toLowerCase() === ADMIN_EMAIL;
}

const rates = {
    TRY: {
        name: "Türk Lirası",
        rate: 1,
        usage: "Toplam maliyet"
    },
    EUR: {
        name: "Euro",
        rate: 43.2,
        usage: "Avrupa destinasyonları"
    },
    USD: {
        name: "Amerikan Doları",
        rate: 40.1,
        usage: "Dubai ve global harcamalar"
    },
    GBP: {
        name: "İngiliz Sterlini",
        rate: 50.4,
        usage: "Alternatif karşılaştırma"
    },
    JPY: {
        name: "Japon Yeni",
        rate: .27,
        usage: "Tokyo harcamaları"
    }
};

const AIRPORT_MAP = {
    "İstanbul": "IST",
    Ankara: "ESB",
    "İzmir": "ADB",
    Antalya: "AYT",
    Adiyaman: "ADF",
    Bursa: "YEI",
    Adana: "ADA",
    Trabzon: "TZX",
    Gaziantep: "GZT",
    Konya: "KYA",
    Kayseri: "ASR",
    Diyarbakir: "DIY",
    Mardin: "MQM",
    Van: "VAN",
    Samsun: "SZF",
    Mersin: "COV",
    Denizli: "DNZ",
    Canakkale: "CKZ",
    Eskisehir: "AOE",
    Bodrum: "BJV",
    Fethiye: "DLM",
    "Bakü": "GYD",
    Londra: "LHR",
    Paris: "CDG",
    Berlin: "BER",
    Amsterdam: "AMS",
    Roma: "FCO",
    Madrid: "MAD",
    Barselona: "BCN",
    Viyana: "VIE",
    Atina: "ATH",
    Dubai: "DXB",
    Doha: "DOH",
    "New York": "JFK",
    "Los Angeles": "LAX",
    Toronto: "YYZ",
    Tokyo: "HND",
    Seul: "ICN",
    Singapur: "SIN"
};

const originCities = [ "İstanbul", "Ankara", "İzmir", "Antalya", "Bursa", "Adana", "Trabzon", "Gaziantep", "Konya", "Kayseri", "Diyarbakir", "Mardin", "Van", "Samsun", "Mersin", "Denizli", "Canakkale", "Eskisehir", "Bodrum", "Fethiye", "Bakü", "Londra", "Paris", "Berlin", "Amsterdam", "Roma", "Madrid", "Barselona", "Viyana", "Atina", "Dubai", "Doha", "New York", "Los Angeles", "Toronto", "Tokyo", "Seul", "Singapur" ];

const FALLBACK_ROUTE_TRANSPORT_PRICES = {
    "istanbul|adiyaman-turkiye|bus": 2400
};

function getRouteTransportPrice(originCity, destinationId, transportKey) {
    const origin = normalizeText(originCity || "istanbul");
    const key = `${origin}|${destinationId}|${transportKey}`;
    return state?.routePrices?.[key]?.price || FALLBACK_ROUTE_TRANSPORT_PRICES[key] || null;
}

const styleConfig = {
    economy: {
        label: "Ekonomik",
        transportMultiplier: .86,
        foodMultiplier: .85,
        localMultiplier: .9,
        extraMultiplier: .72
    },
    standard: {
        label: "Orta seviye",
        transportMultiplier: 1,
        foodMultiplier: 1,
        localMultiplier: 1,
        extraMultiplier: 1
    },
    luxury: {
        label: "Lüks",
        transportMultiplier: 1.42,
        foodMultiplier: 1.85,
        localMultiplier: 1.45,
        extraMultiplier: 2.1
    }
};

const cityDataMap = {
    Paris: {
        events: [ {
            title: "Paris Moda Haftası",
            date: {
                when: "Sonbahar/İlkbahar"
            }
        }, {
            title: "Fête de la Musique",
            date: {
                when: "21 Haziran"
            }
        }, {
            title: "Fransa Bisiklet Turu Bitişi",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "Eyfel Kulesi",
            rating: 4.8
        }, {
            title: "Louvre Müzesi",
            rating: 4.7
        }, {
            title: "Notre Dame Katedrali",
            rating: 4.6
        } ],
        tips: "Müzeler için 'Paris Museum Pass' alarak tasarruf edebilirsiniz. Metro ağı çok geniştir, taksi yerine metroyu tercih edin."
    },
    Tokyo: {
        events: [ {
            title: "Kiraz Çiçeği (Sakura) Festivali",
            date: {
                when: "Mart-Nisan"
            }
        }, {
            title: "Sumida Nehri Havai Fişek Festivali",
            date: {
                when: "Temmuz"
            }
        }, {
            title: "Tokyo Uluslararası Film Festivali",
            date: {
                when: "Ekim"
            }
        } ],
        attractions: [ {
            title: "Senso-ji Tapınağı",
            rating: 4.7
        }, {
            title: "Tokyo Kulesi",
            rating: 4.5
        }, {
            title: "Shibuya Kavşağı",
            rating: 4.6
        } ],
        tips: "Ulaşım için 'Suica' veya 'Pasmo' kartı alın. Çoğu küçük restoranda nakit geçerlidir, yanınızda nakit bulundurun."
    },
    Roma: {
        events: [ {
            title: "Roma Film Festivali",
            date: {
                when: "Ekim"
            }
        }, {
            title: "Cumhuriyet Bayramı Geçidi",
            date: {
                when: "2 Haziran"
            }
        } ],
        attractions: [ {
            title: "Kolezyum",
            rating: 4.8
        }, {
            title: "Trevi Çeşmesi",
            rating: 4.7
        }, {
            title: "Vatikan Müzeleri",
            rating: 4.6
        } ],
        tips: "Çeşmelerden su içebilirsiniz, yanınızda boş bir şişe bulundurun. Restoranlarda 'coperto' (masa örtüsü ücreti) alınabilir."
    },
    Dubai: {
        events: [ {
            title: "Dubai Alışveriş Festivali",
            date: {
                when: "Ocak-Şubat"
            }
        }, {
            title: "Dubai Gıda Festivali",
            date: {
                when: "Şubat-Mart"
            }
        } ],
        attractions: [ {
            title: "Burç Halife",
            rating: 4.8
        }, {
            title: "Dubai Mall",
            rating: 4.7
        }, {
            title: "Palm Jumeirah",
            rating: 4.6
        } ],
        tips: "Yaz aylarında hava aşırı sıcaktır, seyahatinizi Kasım-Mart arasına planlayın. Kapalı alanlarda klima çok güçlüdür."
    },
    Kapadokya: {
        events: [ {
            title: "Kapadokya Balon Festivali",
            date: {
                when: "Ağustos"
            }
        }, {
            title: "Cappadox",
            date: {
                when: "Haziran"
            }
        } ],
        attractions: [ {
            title: "Göreme Açık Hava Müzesi",
            rating: 4.8
        }, {
            title: "Uçhisar Kalesi",
            rating: 4.7
        }, {
            title: "Ihlara Vadisi",
            rating: 4.8
        } ],
        tips: "Balon turları hava durumuna bağlı iptal olabilir, planınızı esnek tutun. Yeraltı şehirleri için rahat ayakkabılar tercih edin."
    },
    Amsterdam: {
        events: [ {
            title: "Kral Günü (Koningsdag)",
            date: {
                when: "27 Nisan"
            }
        }, {
            title: "Amsterdam Işık Festivali",
            date: {
                when: "Aralık-Ocak"
            }
        } ],
        attractions: [ {
            title: "Rijksmuseum",
            rating: 4.7
        }, {
            title: "Van Gogh Müzesi",
            rating: 4.6
        }, {
            title: "Anne Frank'ın Evi",
            rating: 4.6
        } ],
        tips: "Bisiklet kiralayarak şehri yerliler gibi keşfedin ancak bisiklet yollarına çok dikkat edin. Müzeler için online bilet şarttır."
    },
    Londra: {
        events: [ {
            title: "Notting Hill Karnavalı",
            date: {
                when: "Ağustos Sonu"
            }
        }, {
            title: "Wimbledon Tenis Turnuvası",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "British Museum",
            rating: 4.8
        }, {
            title: "Tower of London",
            rating: 4.6
        }, {
            title: "London Eye",
            rating: 4.5
        } ],
        tips: "Devlet müzelerinin çoğu ücretsizdir. Ulaşım için 'Oyster Card' kullanın. Hava her an değişebilir, yanınıza şemsiye alın."
    },
    Berlin: {
        events: [ {
            title: "Berlin Uluslararası Film Festivali (Berlinale)",
            date: {
                when: "Şubat"
            }
        }, {
            title: "Işık Festivali",
            date: {
                when: "Ekim"
            }
        } ],
        attractions: [ {
            title: "Brandenburg Kapısı",
            rating: 4.7
        }, {
            title: "Berlin Duvarı Anıtı",
            rating: 4.7
        }, {
            title: "Müzeler Adası",
            rating: 4.8
        } ],
        tips: "Toplu taşıma çok etkilidir, günlük bilet almak avantajlıdır. Sokak lezzeti 'Currywurst' denemeyi unutmayın."
    },
    Barselona: {
        events: [ {
            title: "La Mercè Festivali",
            date: {
                when: "Eylül"
            }
        }, {
            title: "Primavera Sound",
            date: {
                when: "Haziran"
            }
        } ],
        attractions: [ {
            title: "La Sagrada Familia",
            rating: 4.8
        }, {
            title: "Park Güell",
            rating: 4.6
        }, {
            title: "Casa Batlló",
            rating: 4.6
        } ],
        tips: "Sagrada Familia ve Park Güell biletleri günler öncesinden tükenir, erken alın. Las Ramblas'ta yankesicilere dikkat edin."
    },
    Prag: {
        events: [ {
            title: "Prag Bahar Uluslararası Müzik Festivali",
            date: {
                when: "Mayıs-Haziran"
            }
        }, {
            title: "Noel Pazarları",
            date: {
                when: "Aralık"
            }
        } ],
        attractions: [ {
            title: "Prag Kalesi",
            rating: 4.7
        }, {
            title: "Karl Köprüsü",
            rating: 4.8
        }, {
            title: "Eski Kent Meydanı ve Astronomik Saat",
            rating: 4.7
        } ],
        tips: "Şehir merkezi yürüyerek keşfetmek için idealdir, arnavut kaldırımları için rahat ayakkabı seçin. Trdelník tatlısını mutlaka deneyin."
    },
    Atina: {
        events: [ {
            title: "Atina ve Epidaurus Festivali",
            date: {
                when: "Yaz Boyu"
            }
        }, {
            title: "Atina Maratonu",
            date: {
                when: "Kasım"
            }
        } ],
        attractions: [ {
            title: "Akropolis",
            rating: 4.8
        }, {
            title: "Akropolis Müzesi",
            rating: 4.8
        }, {
            title: "Partenon",
            rating: 4.8
        } ],
        tips: "Yazın Akropolis'i ziyaret için en iyi saatler sabahın erken saatleri veya öğleden sonradır. Plaka bölgesinde yürüyüş harikadır."
    },
    Viyana: {
        events: [ {
            title: "Viyana Opera Balosu",
            date: {
                when: "Şubat"
            }
        }, {
            title: "Noel Pazarları",
            date: {
                when: "Kasım-Aralık"
            }
        } ],
        attractions: [ {
            title: "Schönbrunn Sarayı",
            rating: 4.8
        }, {
            title: "Hofburg Sarayı",
            rating: 4.7
        }, {
            title: "Belvedere Sarayı",
            rating: 4.7
        } ],
        tips: "Geleneksel Viyana kahvehanelerinde Melange kahvesi ve Apfelstrudel deneyin. Müzeler çeyreği (MuseumsQuartier) çok keyiflidir."
    },
    "New York": {
        events: [ {
            title: "Times Meydanı Yılbaşı Kutlaması",
            date: {
                when: "31 Aralık"
            }
        }, {
            title: "Macy's Şükran Günü Geçidi",
            date: {
                when: "Kasım"
            }
        } ],
        attractions: [ {
            title: "Central Park",
            rating: 4.8
        }, {
            title: "Özgürlük Heykeli",
            rating: 4.7
        }, {
            title: "Times Meydanı",
            rating: 4.6
        } ],
        tips: "Metroyu yoğun saatlerde kullanmak zaman kazandırır. Şehir ızgara planındadır, yön bulmak kolaydır."
    },
    Lizbon: {
        events: [ {
            title: "Santo António Festivali",
            date: {
                when: "Haziran"
            }
        }, {
            title: "Web Summit",
            date: {
                when: "Kasım"
            }
        } ],
        attractions: [ {
            title: "Belém Kulesi",
            rating: 4.6
        }, {
            title: "Jerónimos Manastırı",
            rating: 4.7
        }, {
            title: "Alfama Bölgesi",
            rating: 4.7
        } ],
        tips: "Tarihi 28 numaralı tramvayı sabah erken saatlerde kullanın. Meşhur Pasteis de Nata tatlısını Belém'de yiyin."
    },
    Bangkok: {
        events: [ {
            title: "Songkran (Su Festivali)",
            date: {
                when: "Nisan"
            }
        }, {
            title: "Loi Krathong",
            date: {
                when: "Kasım"
            }
        } ],
        attractions: [ {
            title: "Büyük Saray",
            rating: 4.6
        }, {
            title: "Wat Arun",
            rating: 4.7
        }, {
            title: "Chatuchak Hafta Sonu Pazarı",
            rating: 4.5
        } ],
        tips: "Trafik yoğun olabilir, BTS (Skytrain) veya MRT kullanmak daha iyidir. Tapınaklara giderken omuz ve dizlerinizi kapatacak kıyafetler giyin."
    },
    Seul: {
        events: [ {
            title: "Seul Fener Festivali",
            date: {
                when: "Kasım"
            }
        }, {
            title: "Yeouido Kiraz Çiçeği Festivali",
            date: {
                when: "Nisan"
            }
        } ],
        attractions: [ {
            title: "Gyeongbokgung Sarayı",
            rating: 4.6
        }, {
            title: "N Seul Kulesi",
            rating: 4.5
        }, {
            title: "Bukchon Hanok Köyü",
            rating: 4.6
        } ],
        tips: "T-Money kartı ile ulaşım çok rahattır. Myeongdong sokak yemekleri ve alışveriş için idealdir."
    },
    Milano: {
        events: [ {
            title: "Milano Moda Haftası",
            date: {
                when: "İlkbahar/Sonbahar"
            }
        }, {
            title: "Milano Tasarım Haftası",
            date: {
                when: "Nisan"
            }
        } ],
        attractions: [ {
            title: "Milano Katedrali (Duomo)",
            rating: 4.8
        }, {
            title: "Galleria Vittorio Emanuele II",
            rating: 4.7
        }, {
            title: "Santa Maria delle Grazie (Son Akşam Yemeği)",
            rating: 4.6
        } ],
        tips: "Son Akşam Yemeği freskini görmek için aylar öncesinden bilet almalısınız. Aperitivo kültürü akşamüstü için harikadır."
    },
    "Münih": {
        events: [ {
            title: "Oktoberfest",
            date: {
                when: "Eylül-Ekim"
            }
        }, {
            title: "Tollwood Kış Festivali",
            date: {
                when: "Aralık"
            }
        } ],
        attractions: [ {
            title: "Marienplatz",
            rating: 4.7
        }, {
            title: "İngiliz Bahçesi (Englischer Garten)",
            rating: 4.8
        }, {
            title: "Nymphenburg Sarayı",
            rating: 4.6
        } ],
        tips: "Pazar günleri çoğu dükkan kapalıdır. Bira bahçelerine (Biergarten) dışarıdan kendi yemeğinizi getirebilirsiniz."
    },
    "Zürih": {
        events: [ {
            title: "Zürih Film Festivali",
            date: {
                when: "Eylül-Ekim"
            }
        }, {
            title: "Sechseläuten",
            date: {
                when: "Nisan"
            }
        } ],
        attractions: [ {
            title: "Zürih Gölü",
            rating: 4.8
        }, {
            title: "Fraumünster",
            rating: 4.6
        }, {
            title: "Eski Kent (Altstadt)",
            rating: 4.7
        } ],
        tips: "Çeşmelerden akan su içilebilir kalitededir. Şehir oldukça pahalıdır, Zürih Card almak ulaşım ve müzelerde tasarruf sağlar."
    },
    "Brüksel": {
        events: [ {
            title: "Çiçek Halısı (Flower Carpet)",
            date: {
                when: "Ağustos (2 yılda bir)"
            }
        }, {
            title: "Winter Wonders",
            date: {
                when: "Aralık"
            }
        } ],
        attractions: [ {
            title: "Grand Place",
            rating: 4.8
        }, {
            title: "Atomium",
            rating: 4.4
        }, {
            title: "Manneken Pis",
            rating: 4
        } ],
        tips: "Çikolata ve midye-patates (Moules-frites) denemeden dönmeyin. AB kurumları bölgesi hafta sonları çok sessizdir."
    },
    Kopenhag: {
        events: [ {
            title: "Kopenhag Caz Festivali",
            date: {
                when: "Temmuz"
            }
        }, {
            title: "Distortion (Sokak Festivali)",
            date: {
                when: "Haziran"
            }
        } ],
        attractions: [ {
            title: "Tivoli Bahçeleri",
            rating: 4.6
        }, {
            title: "Nyhavn",
            rating: 4.7
        }, {
            title: "Küçük Deniz Kızı Heykeli",
            rating: 4
        } ],
        tips: "Bisiklet kiralamak şehri gezmenin en iyi yoludur. Yemekler pahalıdır, sokak sosislileri (Pølsevogn) iyi bir alternatiftir."
    },
    Stokholm: {
        events: [ {
            title: "Midsommar (Yaz Dönümü)",
            date: {
                when: "Haziran"
            }
        }, {
            title: "Nobel Ödül Töreni",
            date: {
                when: "10 Aralık"
            }
        } ],
        attractions: [ {
            title: "Gamla Stan (Eski Kent)",
            rating: 4.7
        }, {
            title: "Vasa Müzesi",
            rating: 4.8
        }, {
            title: "Skansen Açıkhava Müzesi",
            rating: 4.6
        } ],
        tips: "Nakit para kullanımı çok düşüktür, her yerde kart geçer. Adalar arası ulaşım için feribotları kullanabilirsiniz."
    },
    "Varşova": {
        events: [ {
            title: "Chopin Yaz Konserleri",
            date: {
                when: "Mayıs-Eylül (Pazar günleri)"
            }
        }, {
            title: "Varşova Film Festivali",
            date: {
                when: "Ekim"
            }
        } ],
        attractions: [ {
            title: "Eski Şehir (Stare Miasto)",
            rating: 4.8
        }, {
            title: "Kültür ve Bilim Sarayı",
            rating: 4.5
        }, {
            title: "Warsaw Uprising Müzesi",
            rating: 4.8
        } ],
        tips: "Łazienki Parkı'nda Pazar günleri ücretsiz piyano resitallerine katılabilirsiniz. Pierogi ve Zapiekanka yemeyi unutmayın."
    },
    "Budapeşte": {
        events: [ {
            title: "Sziget Festivali",
            date: {
                when: "Ağustos"
            }
        }, {
            title: "Budapeşte Bahar Festivali",
            date: {
                when: "Nisan"
            }
        } ],
        attractions: [ {
            title: "Parlamento Binası",
            rating: 4.8
        }, {
            title: "Balıkçı Tabyası",
            rating: 4.8
        }, {
            title: "Széchenyi Termal Hamamı",
            rating: 4.6
        } ],
        tips: "Tuna nehri kıyısında akşam yürüyüşü çok güzeldir. Harabe barlarda (Ruin Pubs) bir akşam geçirmelisiniz."
    },
    "Bükreş": {
        events: [ {
            title: "George Enescu Festivali",
            date: {
                when: "Eylül (2 yılda bir)"
            }
        }, {
            title: "Bükreş Işık Festivali",
            date: {
                when: "Nisan"
            }
        } ],
        attractions: [ {
            title: "Parlamento Sarayı",
            rating: 4.5
        }, {
            title: "Lipscani (Eski Kent)",
            rating: 4.5
        }, {
            title: "Köy Müzesi (Muzeul Satului)",
            rating: 4.7
        } ],
        tips: "Parlamento binası turu için pasaportunuz gereklidir. Taksilerde fiyatlara dikkat edin, Uber/Bolt kullanmak daha güvenlidir."
    },
    Sofya: {
        events: [ {
            title: "Sofya Uluslararası Film Festivali",
            date: {
                when: "Mart"
            }
        }, {
            title: "Gül Festivali (Kazanlık-Yakın)",
            date: {
                when: "Haziran başı"
            }
        } ],
        attractions: [ {
            title: "Aleksandr Nevski Katedrali",
            rating: 4.8
        }, {
            title: "Vitoşa Dağı",
            rating: 4.6
        }, {
            title: "Aziz Sofya Kilisesi",
            rating: 4.6
        } ],
        tips: "Avrupa'nın en ucuz başkentlerinden biridir. Vitoşa dağına teleferikle çıkıp şehri yukarıdan izleyebilirsiniz."
    },
    Belgrad: {
        events: [ {
            title: "Belgrad Bira Festivali",
            date: {
                when: "Ağustos"
            }
        }, {
            title: "EXIT Festivali (Novi Sad-Yakın)",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "Kalemegdan (Belgrad Kalesi)",
            rating: 4.8
        }, {
            title: "Knez Mihailova Caddesi",
            rating: 4.7
        }, {
            title: "Aziz Sava Katedrali",
            rating: 4.8
        } ],
        tips: "Türk vatandaşları için vizesizdir. Skadarlija bölgesinde geleneksel Sırp müziği eşliğinde akşam yemeği yiyin."
    },
    Saraybosna: {
        events: [ {
            title: "Saraybosna Film Festivali",
            date: {
                when: "Ağustos"
            }
        }, {
            title: "Baščaršija Geceleri",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "Başçarşı",
            rating: 4.8
        }, {
            title: "Latin Köprüsü",
            rating: 4.6
        }, {
            title: "Umut Tüneli (Tunnel of Hope)",
            rating: 4.7
        } ],
        tips: "Vizesiz seyahat edilebilir. Cevapi (Cevapcici) yemeden ve Boşnak kahvesi içmeden dönmeyin. Doğu ve batı kültürünün birleştiği çizgiyi bulun."
    },
    Zagreb: {
        events: [ {
            title: "Zagreb Advent (Noel Pazarı)",
            date: {
                when: "Aralık"
            }
        }, {
            title: "INmusic Festivali",
            date: {
                when: "Haziran"
            }
        } ],
        attractions: [ {
            title: "Kırık Kalpler Müzesi",
            rating: 4.6
        }, {
            title: "Zagreb Katedrali",
            rating: 4.7
        }, {
            title: "St. Mark Kilisesi",
            rating: 4.7
        } ],
        tips: "Tkalčićeva Caddesi kafelerle doludur ve çok canlıdır. Şehir oldukça kompakttır, yürüyerek rahatça gezilebilir."
    },
    Dubrovnik: {
        events: [ {
            title: "Dubrovnik Yaz Festivali",
            date: {
                when: "Temmuz-Ağustos"
            }
        }, {
            title: "Aziz Blaise Festivali",
            date: {
                when: "Şubat"
            }
        } ],
        attractions: [ {
            title: "Dubrovnik Şehir Surları",
            rating: 4.8
        }, {
            title: "Eski Kent (Old Town)",
            rating: 4.9
        }, {
            title: "Lovrijenac Kalesi",
            rating: 4.7
        } ],
        tips: "Game of Thrones çekim yerleriyle ünlüdür. Surlarda yürüyüşü aşırı sıcaklardan kaçınmak için sabah erken saatlerde yapın."
    },
    Venedik: {
        events: [ {
            title: "Venedik Karnavalı",
            date: {
                when: "Şubat"
            }
        }, {
            title: "Venedik Film Festivali",
            date: {
                when: "Eylül"
            }
        }, {
            title: "Venedik Bienali",
            date: {
                when: "Mayıs-Kasım"
            }
        } ],
        attractions: [ {
            title: "Büyük Kanal (Canal Grande)",
            rating: 4.8
        }, {
            title: "San Marco Meydanı ve Bazilikası",
            rating: 4.7
        }, {
            title: "Rialto Köprüsü",
            rating: 4.7
        } ],
        tips: "Ana yollardan çıkıp dar sokaklarda kaybolun. Gondol yerine vaporetto (su otobüsü) kullanarak kanalları daha ucuza gezebilirsiniz."
    },
    Floransa: {
        events: [ {
            title: "Calcio Storico",
            date: {
                when: "Haziran"
            }
        }, {
            title: "Pitti Immagine Moda Fuarı",
            date: {
                when: "Ocak/Haziran"
            }
        } ],
        attractions: [ {
            title: "Floransa Katedrali (Duomo)",
            rating: 4.8
        }, {
            title: "Uffizi Galerisi",
            rating: 4.8
        }, {
            title: "Ponte Vecchio",
            rating: 4.7
        } ],
        tips: "Uffizi ve Accademia (Davut Heykeli) galerileri için biletlerinizi aylar öncesinden ayırtın. Floransa bifteği (Bistecca alla Fiorentina) çok ünlüdür."
    },
    Nice: {
        events: [ {
            title: "Nice Karnavalı",
            date: {
                when: "Şubat"
            }
        }, {
            title: "Nice Caz Festivali",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "Promenade des Anglais",
            rating: 4.8
        }, {
            title: "Colline du Château (Kale Tepesi)",
            rating: 4.7
        }, {
            title: "Vieux Nice (Eski Kent)",
            rating: 4.7
        } ],
        tips: "Plajları kumluk değil taşlıdır, deniz ayakkabısı getirmeyi unutmayın. Çevredeki Cannes ve Monaco'ya trenle çok rahat geçebilirsiniz."
    },
    Lyon: {
        events: [ {
            title: "Işık Festivali (Fête des Lumières)",
            date: {
                when: "Aralık"
            }
        }, {
            title: "Nuits de Fourvière",
            date: {
                when: "Haziran-Temmuz"
            }
        } ],
        attractions: [ {
            title: "Notre-Dame de Fourvière Bazilikası",
            rating: 4.8
        }, {
            title: "Vieux Lyon (Eski Lyon)",
            rating: 4.8
        }, {
            title: "Parc de la Tête d'Or",
            rating: 4.7
        } ],
        tips: "Fransa'nın gastronomi başkentidir; geleneksel 'Bouchon' restoranlarında yemek yiyin. Gizli geçitleri (Traboules) keşfedin."
    },
    Madrid: {
        events: [ {
            title: "San Isidro Festivali",
            date: {
                when: "Mayıs"
            }
        }, {
            title: "Mad Cool Festival",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "Prado Müzesi",
            rating: 4.8
        }, {
            title: "Retiro Parkı",
            rating: 4.8
        }, {
            title: "Kraliyet Sarayı (Palacio Real)",
            rating: 4.7
        } ],
        tips: "Akşam yemeği İspanya'da geç yenir (21:00 sonrası). Mercado de San Miguel'de tapas denemeden dönmeyin."
    },
    Porto: {
        events: [ {
            title: "São João Festivali",
            date: {
                when: "Haziran"
            }
        }, {
            title: "Fantasporto Film Festivali",
            date: {
                when: "Şubat-Mart"
            }
        } ],
        attractions: [ {
            title: "Ribeira Bölgesi",
            rating: 4.8
        }, {
            title: "Dom Luís I Köprüsü",
            rating: 4.8
        }, {
            title: "Livraria Lello (Lello Kitabevi)",
            rating: 4.5
        } ],
        tips: "Şehir çok yokuşludur, rahat ayakkabı şart. Francesinha adlı yerel sandviçi mutlaka açken deneyin, porsiyonu büyüktür."
    },
    "İstanbul": {
        events: [ {
            title: "İstanbul Film Festivali",
            date: {
                when: "Nisan"
            }
        }, {
            title: "İstanbul Bienali",
            date: {
                when: "Eylül-Kasım"
            }
        }, {
            title: "İstanbul Caz Festivali",
            date: {
                when: "Temmuz"
            }
        } ],
        attractions: [ {
            title: "Ayasofya",
            rating: 4.8
        }, {
            title: "Topkapı Sarayı",
            rating: 4.7
        }, {
            title: "Kapalıçarşı",
            rating: 4.5
        } ],
        tips: "Boğaz turu yapmak en güzel aktivitelerdendir. Trafik yoğun olabileceğinden ulaşımda metro, marmaray ve vapurları tercih edin."
    },
    Sivas: {
        events: [ {
            title: "Sivas Kültür ve Sanat Festivali",
            date: {
                when: "Eylül"
            }
        }, {
            title: "Divriği Festivali",
            date: {
                when: "Ağustos"
            }
        } ],
        attractions: [ {
            title: "Divriği Ulu Camii ve Darüşşifası (UNESCO)",
            rating: 4.9
        }, {
            title: "Sivas Kongresi Müzesi",
            rating: 4.7
        }, {
            title: "Buruciye Medresesi",
            rating: 4.6
        } ],
        tips: "Divriği'ye gitmek için araç kiralamak tavsiye edilir. Sivas tava ve madımak pidesi mutlaka deneyin. Kıyıkışlak termal tesisleri dinlenmek için idealdir."
    }
};

const defaultDestinations = [ {
    id: "paris-fransa",
    city: "Paris",
    country: "Fransa",
    currency: "EUR",
    airportCode: "CDG",
    image: "assets/img-paris-fransa.jpg",
    summary: "Müzeler, kafeler ve şehir yürüyüşleri için yoğun ama kolay planlanan bir Avrupa rotası.",
    tags: [ "müze", "romantik", "şehir" ],
    transport: {
        plane: 8200,
        bus: 4300,
        train: 5900
    },
    stay: {
        economy: 58,
        standard: 108,
        luxury: 225
    },
    foodBase: 38,
    local: 16,
    extra: 34
}, {
    id: "tokyo-japonya",
    city: "Tokyo",
    country: "Japonya",
    currency: "JPY",
    airportCode: "HND",
    image: "assets/img-tokyo-japonya.jpg",
    summary: "Teknoloji, tapınaklar ve hızlı şehir yaşamı için yüksek tempolu bir uzak rota.",
    tags: [ "teknoloji", "kültür", "uzak rota" ],
    transport: {
        plane: 25800,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 9200,
        standard: 15400,
        luxury: 33e3
    },
    foodBase: 4200,
    local: 850,
    extra: 2800
}, {
    id: "roma-italya",
    city: "Roma",
    country: "İtalya",
    currency: "EUR",
    airportCode: "FCO",
    image: "assets/img-roma-italya.jpg",
    summary: "Tarihi alanlar, meydanlar ve yürüyerek keşif için dengeli maliyetli bir rota.",
    tags: [ "tarih", "yemek", "şehir" ],
    transport: {
        plane: 7200,
        bus: 3900,
        train: 5200
    },
    stay: {
        economy: 52,
        standard: 96,
        luxury: 190
    },
    foodBase: 34,
    local: 13,
    extra: 28
}, {
    id: "dubai-birlesik-arap-emirlikleri",
    city: "Dubai",
    country: "Birleşik Arap Emirlikleri",
    currency: "USD",
    airportCode: "DXB",
    image: "assets/img-dubai-birlesik-arap-emirlikleri.jpg",
    summary: "Modern şehir deneyimi, alışveriş ve kısa tatil planları için net maliyet çıkaran bir seçenek.",
    tags: [ "modern", "alışveriş", "kısa tatil" ],
    transport: {
        plane: 14600,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 72,
        standard: 128,
        luxury: 310
    },
    foodBase: 36,
    local: 18,
    extra: 48
}, {
    id: "kapadokya-turkiye",
    city: "Kapadokya",
    country: "Türkiye",
    currency: "TRY",
    airportCode: "NAV",
    image: "assets/img-kapadokya-turkiye.jpg",
    summary: "Balon manzarası, vadiler ve yerel konaklama seçenekleriyle bütçe dostu iç rota.",
    tags: [ "doğa", "iç rota", "fotoğraf" ],
    transport: {
        plane: 3100,
        bus: 1400,
        train: 2100
    },
    stay: {
        economy: 1250,
        standard: 2300,
        luxury: 5200
    },
    foodBase: 760,
    local: 260,
    extra: 420
}, {
    id: "adiyaman-turkiye",
    city: "Adiyaman",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "ADF",
    image: "assets/img-adiyaman-turkiye.jpg",
    summary: "Nemrut Dagi, Kommagene mirasi ve Guneydogu lezzetleriyle kulturel kesif icin guclu bir ic rota.",
    tags: [ "tarih", "kultur", "ic rota" ],
    transport: {
        plane: 3600,
        bus: 2400,
        train: 0
    },
    stay: {
        economy: 950,
        standard: 1750,
        luxury: 3600
    },
    foodBase: 620,
    local: 180,
    extra: 350
}, {
    id: "mardin-turkiye",
    city: "Mardin",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "MQM",
    image: "assets/img-mardin-turkiye.jpg",
    summary: "Tas evleri, dar sokaklari ve Mezopotamya manzarasiyla kultur odakli guclu bir ic rota.",
    tags: [ "tarih", "kultur", "fotograf" ],
    transport: {
        plane: 4200,
        bus: 2100,
        train: 0
    },
    stay: {
        economy: 1100,
        standard: 2100,
        luxury: 4300
    },
    foodBase: 690,
    local: 190,
    extra: 420
}, {
    id: "diyarbakir-turkiye",
    city: "Diyarbakir",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "DIY",
    image: "assets/img-diyarbakir-turkiye.jpg",
    summary: "Surlari, Hevsel bahceleri ve zengin mutfagiyla tarih ve gastronomi rotasi.",
    tags: [ "tarih", "gastronomi", "ic rota" ],
    transport: {
        plane: 3900,
        bus: 1900,
        train: 0
    },
    stay: {
        economy: 900,
        standard: 1700,
        luxury: 3400
    },
    foodBase: 620,
    local: 170,
    extra: 360
}, {
    id: "trabzon-turkiye",
    city: "Trabzon",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "TZX",
    image: "assets/img-trabzon-turkiye.jpg",
    summary: "Uzungol, Sumela ve Karadeniz yaylalariyla doga agirlikli bir rota.",
    tags: [ "doga", "yayla", "karadeniz" ],
    transport: {
        plane: 3600,
        bus: 1700,
        train: 0
    },
    stay: {
        economy: 1200,
        standard: 2400,
        luxury: 5200
    },
    foodBase: 720,
    local: 240,
    extra: 520
}, {
    id: "gaziantep-turkiye",
    city: "Gaziantep",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "GZT",
    image: "assets/img-gaziantep-turkiye.jpg",
    summary: "Baklava, kebap ve Zeugma odakli gastronomi ve kultur seyahati icin ideal rota.",
    tags: [ "gastronomi", "muze", "kultur" ],
    transport: {
        plane: 3500,
        bus: 1800,
        train: 0
    },
    stay: {
        economy: 950,
        standard: 1850,
        luxury: 3900
    },
    foodBase: 780,
    local: 180,
    extra: 420
}, {
    id: "van-turkiye",
    city: "Van",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "VAN",
    image: "assets/img-van-turkiye.jpg",
    summary: "Van Golu, Akdamar Adasi ve kahvalti kulturuyla uzak ama ozel bir Dogu Anadolu rotasi.",
    tags: [ "gol", "doga", "kultur" ],
    transport: {
        plane: 4500,
        bus: 2300,
        train: 0
    },
    stay: {
        economy: 900,
        standard: 1700,
        luxury: 3400
    },
    foodBase: 600,
    local: 180,
    extra: 380
}, {
    id: "konya-turkiye",
    city: "Konya",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "KYA",
    image: "assets/img-konya-turkiye.jpg",
    summary: "Mevlana, Selcuklu mirasi ve sakin sehir deneyimiyle ekonomik ic rota.",
    tags: [ "tarih", "kultur", "ekonomik" ],
    transport: {
        plane: 2400,
        bus: 950,
        train: 850
    },
    stay: {
        economy: 850,
        standard: 1550,
        luxury: 3100
    },
    foodBase: 560,
    local: 150,
    extra: 300
}, {
    id: "kayseri-turkiye",
    city: "Kayseri",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "ASR",
    image: "assets/img-kayseri-turkiye.jpg",
    summary: "Erciyes, pastirma ve Kapadokya baglantilariyla kis ve kultur rotasi.",
    tags: [ "kayak", "kultur", "ic rota" ],
    transport: {
        plane: 2800,
        bus: 1100,
        train: 1200
    },
    stay: {
        economy: 900,
        standard: 1750,
        luxury: 4200
    },
    foodBase: 620,
    local: 180,
    extra: 450
}, {
    id: "bodrum-turkiye",
    city: "Bodrum",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "BJV",
    image: "assets/img-bodrum-turkiye.jpg",
    summary: "Koylar, gece hayati ve Ege tatili icin populer yaz rotasi.",
    tags: [ "deniz", "ege", "yaz" ],
    transport: {
        plane: 4200,
        bus: 1700,
        train: 0
    },
    stay: {
        economy: 1800,
        standard: 4200,
        luxury: 9500
    },
    foodBase: 950,
    local: 320,
    extra: 850
}, {
    id: "fethiye-turkiye",
    city: "Fethiye",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "DLM",
    image: "assets/img-fethiye-turkiye.jpg",
    summary: "Oludeniz, tekne turlari ve Likya yolu ile doga ve deniz tatili rotasi.",
    tags: [ "deniz", "doga", "macera" ],
    transport: {
        plane: 3900,
        bus: 1600,
        train: 0
    },
    stay: {
        economy: 1600,
        standard: 3500,
        luxury: 7800
    },
    foodBase: 880,
    local: 280,
    extra: 720
}, {
    id: "canakkale-turkiye",
    city: "Canakkale",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "CKZ",
    image: "assets/img-canakkale-turkiye.jpg",
    summary: "Gelibolu, Troya ve Bozcaada baglantilariyla tarih ve Ege kesfi icin guzel rota.",
    tags: [ "tarih", "ege", "ada" ],
    transport: {
        plane: 2600,
        bus: 900,
        train: 0
    },
    stay: {
        economy: 1100,
        standard: 2300,
        luxury: 5200
    },
    foodBase: 760,
    local: 220,
    extra: 520
}, {
    id: "amsterdam-hollanda",
    city: "Amsterdam",
    country: "Hollanda",
    currency: "EUR",
    airportCode: "AMS",
    image: "assets/img-amsterdam-hollanda.jpg",
    summary: "Kanallar, müzeler ve bisikletli şehir gezisi için orta-üst bütçeli bir Avrupa rotası.",
    tags: [ "kanal", "müze", "bisiklet" ],
    transport: {
        plane: 7900,
        bus: 4500,
        train: 6100
    },
    stay: {
        economy: 64,
        standard: 118,
        luxury: 245
    },
    foodBase: 41,
    local: 15,
    extra: 32
}, {
    id: "londra-ingiltere",
    city: "Londra",
    country: "İngiltere",
    currency: "GBP",
    airportCode: "LHR",
    image: "assets/img-londra-ingiltere.jpg",
    summary: "Kültür, tarih ve ikonik simgeleriyle dolu, yüksek bütçeli ama unutulmaz bir deneyim.",
    tags: [ "kültür", "tarih", "metropol" ],
    transport: {
        plane: 9500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 75,
        standard: 145,
        luxury: 320
    },
    foodBase: 45,
    local: 20,
    extra: 40
}, {
    id: "berlin-almanya",
    city: "Berlin",
    country: "Almanya",
    currency: "EUR",
    airportCode: "BER",
    image: "assets/img-berlin-almanya.jpg",
    summary: "Modern sanat, tarih ve gece hayatının kalbi; dinamik bir Avrupa başkenti.",
    tags: [ "sanat", "gece hayatı", "tarih" ],
    transport: {
        plane: 6800,
        bus: 3500,
        train: 4800
    },
    stay: {
        economy: 48,
        standard: 88,
        luxury: 185
    },
    foodBase: 32,
    local: 12,
    extra: 25
}, {
    id: "barselona-ispanya",
    city: "Barselona",
    country: "İspanya",
    currency: "EUR",
    airportCode: "BCN",
    image: "assets/img-barselona-ispanya.jpg",
    summary: "Mimari şaheserler, plajlar ve eşsiz mutfağıyla Akdeniz'in en renkli şehri.",
    tags: [ "mimari", "deniz", "yemek" ],
    transport: {
        plane: 8500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 55,
        standard: 105,
        luxury: 230
    },
    foodBase: 35,
    local: 14,
    extra: 30
}, {
    id: "prag-cek-cumhuriyeti",
    city: "Prag",
    country: "Çek Cumhuriyeti",
    currency: "EUR",
    airportCode: "PRG",
    image: "assets/img-prag-cek-cumhuriyeti.jpg",
    summary: "Ortaçağ atmosferi ve masalsı sokaklarıyla Avrupa'nın en romantik rotalarından biri.",
    tags: [ "ortaçağ", "romantik", "mimari" ],
    transport: {
        plane: 6200,
        bus: 2800,
        train: 3900
    },
    stay: {
        economy: 38,
        standard: 72,
        luxury: 155
    },
    foodBase: 28,
    local: 10,
    extra: 20
}, {
    id: "atina-yunanistan",
    city: "Atina",
    country: "Yunanistan",
    currency: "EUR",
    airportCode: "ATH",
    image: "assets/img-atina-yunanistan.jpg",
    summary: "Antik tarih, lezzetli yemekler ve canlı sokak yaşamıyla komşu bir destinasyon.",
    tags: [ "antik", "yakın rota", "yemek" ],
    transport: {
        plane: 3500,
        bus: 1800,
        train: 0
    },
    stay: {
        economy: 35,
        standard: 68,
        luxury: 145
    },
    foodBase: 30,
    local: 12,
    extra: 22
}, {
    id: "viyana-avusturya",
    city: "Viyana",
    country: "Avusturya",
    currency: "EUR",
    airportCode: "VIE",
    image: "assets/img-viyana-avusturya.jpg",
    summary: "Klasik müzik, saraylar ve kahve kültürüyle aristokratik bir Avrupa deneyimi.",
    tags: [ "kültür", "sanat", "saray" ],
    transport: {
        plane: 6500,
        bus: 3200,
        train: 4500
    },
    stay: {
        economy: 50,
        standard: 95,
        luxury: 210
    },
    foodBase: 36,
    local: 14,
    extra: 28
}, {
    id: "new-york-abd",
    city: "New York",
    country: "ABD",
    currency: "USD",
    airportCode: "JFK",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Empire_State_Building_from_Rockefeller_Center%2C_New_York_City_2016.jpg/960px-Empire_State_Building_from_Rockefeller_Center%2C_New_York_City_2016.jpg",
    summary: "Hiç uyumayan şehir; gökdelenler, müzeler ve sınırsız etkinlik imkanı sunan bir dünya devi.",
    tags: [ "metropol", "eğlence", "uzak rota" ],
    transport: {
        plane: 32e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 120,
        standard: 220,
        luxury: 550
    },
    foodBase: 65,
    local: 25,
    extra: 80
}, {
    id: "lizbon-portekiz",
    city: "Lizbon",
    country: "Portekiz",
    currency: "EUR",
    airportCode: "LIS",
    image: "assets/img-lizbon-portekiz.jpg",
    summary: "Yedi tepe üzerine kurulu, nostaljik tramvayları ve fado müziğiyle büyüleyici bir sahil şehri.",
    tags: [ "nostalji", "deniz", "manzara" ],
    transport: {
        plane: 9200,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 45,
        standard: 85,
        luxury: 195
    },
    foodBase: 32,
    local: 12,
    extra: 25
}, {
    id: "bangkok-tayland",
    city: "Bangkok",
    country: "Tayland",
    currency: "USD",
    airportCode: "BKK",
    image: "assets/img-bangkok-tayland.jpg",
    summary: "Görkemli tapınaklar, egzotik sokak yemekleri ve canlı gece pazarlarıyla Uzak Doğu'nun incisi.",
    tags: [ "tapınak", "yemek", "uzak rota" ],
    transport: {
        plane: 22e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 30,
        standard: 65,
        luxury: 180
    },
    foodBase: 25,
    local: 10,
    extra: 30
}, {
    id: "seul-guney-kore",
    city: "Seul",
    country: "Güney Kore",
    currency: "USD",
    airportCode: "ICN",
    image: "assets/img-seul-guney-kore.jpg",
    summary: "Geleneksel saraylar ile fütüristik teknolojinin mükemmel uyumu; dinamik bir Asya metropolü.",
    tags: [ "teknoloji", "gelenek", "yemek" ],
    transport: {
        plane: 28e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 55,
        standard: 110,
        luxury: 260
    },
    foodBase: 38,
    local: 15,
    extra: 35
}, {
    id: "milano-italya",
    city: "Milano",
    country: "İtalya",
    currency: "EUR",
    airportCode: "MXP",
    image: "assets/img-milano-italya.jpg",
    summary: "Moda, tasarım ve ticaretin başkenti; kuzey İtalya'nın en şık şehri.",
    tags: [ "moda", "tasarım", "şehir" ],
    transport: {
        plane: 6200,
        bus: 3200,
        train: 4500
    },
    stay: {
        economy: 55,
        standard: 105,
        luxury: 240
    },
    foodBase: 36,
    local: 14,
    extra: 30
}, {
    id: "munih-almanya",
    city: "Münih",
    country: "Almanya",
    currency: "EUR",
    airportCode: "MUC",
    image: "assets/img-munih-almanya.jpg",
    summary: "Bavyera kültürü, bira bahçeleri ve teknoloji müzeleriyle zengin bir Alman şehri.",
    tags: [ "kültür", "teknoloji", "bira" ],
    transport: {
        plane: 5800,
        bus: 3e3,
        train: 4200
    },
    stay: {
        economy: 52,
        standard: 98,
        luxury: 215
    },
    foodBase: 34,
    local: 13,
    extra: 28
}, {
    id: "zurih-isvicre",
    city: "Zürih",
    country: "İsviçre",
    currency: "EUR",
    airportCode: "ZRH",
    image: "assets/img-zurih-isvicre.jpg",
    summary: "Alp manzaraları, göl kıyısı ve yüksek yaşam standartlarıyla lüks bir durak.",
    tags: [ "doğa", "lüks", "göl" ],
    transport: {
        plane: 7500,
        bus: 0,
        train: 5500
    },
    stay: {
        economy: 85,
        standard: 165,
        luxury: 380
    },
    foodBase: 55,
    local: 22,
    extra: 50
}, {
    id: "bruksel-belcika",
    city: "Brüksel",
    country: "Belçika",
    currency: "EUR",
    airportCode: "BRU",
    image: "assets/img-bruksel-belcika.jpg",
    summary: "Çikolata, waffle ve Avrupa Birliği'nin kalbi; tarihi meydanlarıyla ünlü.",
    tags: [ "çikolata", "tarih", "siyaset" ],
    transport: {
        plane: 6400,
        bus: 3400,
        train: 4600
    },
    stay: {
        economy: 48,
        standard: 92,
        luxury: 200
    },
    foodBase: 32,
    local: 12,
    extra: 25
}, {
    id: "kopenhag-danimarka",
    city: "Kopenhag",
    country: "Danimarka",
    currency: "EUR",
    airportCode: "CPH",
    image: "assets/img-kopenhag-danimarka.jpg",
    summary: "Renkli limanı, bisiklet kültürü ve tasarım odaklı yaşamıyla İskandinavya'nın incisi.",
    tags: [ "tasarım", "bisiklet", "liman" ],
    transport: {
        plane: 7200,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 70,
        standard: 135,
        luxury: 310
    },
    foodBase: 48,
    local: 18,
    extra: 35
}, {
    id: "stokholm-isvec",
    city: "Stokholm",
    country: "İsveç",
    currency: "EUR",
    airportCode: "ARN",
    image: "assets/img-stokholm-isvec.jpg",
    summary: "Adalar üzerine kurulu, modern ve tarihi dokunun birleştiği bir kuzey başkenti.",
    tags: [ "ada", "modern", "tarih" ],
    transport: {
        plane: 7800,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 65,
        standard: 125,
        luxury: 290
    },
    foodBase: 45,
    local: 16,
    extra: 32
}, {
    id: "varsova-polonya",
    city: "Varşova",
    country: "Polonya",
    currency: "EUR",
    airportCode: "WAW",
    image: "assets/img-varsova-polonya.jpg",
    summary: "Tarihinden doğan küllerinden yeniden yapılan, dinamik ve ekonomik bir Avrupa şehri.",
    tags: [ "tarih", "ekonomik", "şehir" ],
    transport: {
        plane: 4800,
        bus: 2500,
        train: 3500
    },
    stay: {
        economy: 32,
        standard: 62,
        luxury: 135
    },
    foodBase: 24,
    local: 8,
    extra: 18
}, {
    id: "budapeste-macaristan",
    city: "Budapeşte",
    country: "Macaristan",
    currency: "EUR",
    airportCode: "BUD",
    image: "assets/img-budapeste-macaristan.jpg",
    summary: "Tuna nehri kıyısındaki görkemli binaları ve hamamlarıyla ünlü tarihi başkent.",
    tags: [ "tuna", "tarih", "hamam" ],
    transport: {
        plane: 4200,
        bus: 2200,
        train: 3200
    },
    stay: {
        economy: 30,
        standard: 58,
        luxury: 125
    },
    foodBase: 22,
    local: 7,
    extra: 15
}, {
    id: "bukres-romanya",
    city: "Bükreş",
    country: "Romanya",
    currency: "EUR",
    airportCode: "OTP",
    image: "assets/img-bukres-romanya.jpg",
    summary: "Geniş bulvarları ve devasa mimarisiyle 'Doğu'nun Paris'i' olarak anılan şehir.",
    tags: [ "mimari", "yakın rota", "ekonomik" ],
    transport: {
        plane: 2800,
        bus: 1200,
        train: 1800
    },
    stay: {
        economy: 28,
        standard: 52,
        luxury: 110
    },
    foodBase: 20,
    local: 6,
    extra: 12
}, {
    id: "sofya-bulgaristan",
    city: "Sofya",
    country: "Bulgaristan",
    currency: "EUR",
    airportCode: "SOF",
    image: "assets/img-sofya-bulgaristan.jpg",
    summary: "Komşu ülkenin başkenti; tarihi kiliseleri ve dağ manzaralarıyla bütçe dostu.",
    tags: [ "komşu", "tarih", "ekonomik" ],
    transport: {
        plane: 2500,
        bus: 950,
        train: 1200
    },
    stay: {
        economy: 25,
        standard: 48,
        luxury: 100
    },
    foodBase: 18,
    local: 5,
    extra: 10
}, {
    id: "belgrad-sirbistan",
    city: "Belgrad",
    country: "Sırbistan",
    currency: "EUR",
    airportCode: "BEG",
    image: "assets/img-belgrad-sirbistan.jpg",
    summary: "Gece hayatı ve tarihi kalesiyle ünlü, vizesiz seyahat imkanı sunan bir rota.",
    tags: [ "vizesiz", "gece hayatı", "nehir" ],
    transport: {
        plane: 4500,
        bus: 2e3,
        train: 0
    },
    stay: {
        economy: 28,
        standard: 55,
        luxury: 120
    },
    foodBase: 22,
    local: 7,
    extra: 15
}, {
    id: "saraybosna-bosna-hersek",
    city: "Saraybosna",
    country: "Bosna Hersek",
    currency: "EUR",
    airportCode: "SJJ",
    image: "assets/img-saraybosna-bosna-hersek.jpg",
    summary: "Osmanlı izleri, vizesiz giriş ve hüzünlü tarihiyle çok etkileyici bir Balkan durağı.",
    tags: [ "vizesiz", "tarih", "kültür" ],
    transport: {
        plane: 4800,
        bus: 2200,
        train: 0
    },
    stay: {
        economy: 26,
        standard: 50,
        luxury: 105
    },
    foodBase: 18,
    local: 5,
    extra: 12
}, {
    id: "zagreb-hirvatistan",
    city: "Zagreb",
    country: "Hırvatistan",
    currency: "EUR",
    airportCode: "ZAG",
    image: "assets/img-zagreb-hirvatistan.jpg",
    summary: "Müzeleri ve tarihi sokaklarıyla sakin bir Avrupa başkenti deneyimi.",
    tags: [ "müze", "tarih", "şehir" ],
    transport: {
        plane: 5500,
        bus: 2800,
        train: 0
    },
    stay: {
        economy: 40,
        standard: 75,
        luxury: 160
    },
    foodBase: 28,
    local: 10,
    extra: 20
}, {
    id: "dubrovnik-hirvatistan",
    city: "Dubrovnik",
    country: "Hırvatistan",
    currency: "EUR",
    airportCode: "DBV",
    image: "assets/img-dubrovnik-hirvatistan.jpg",
    summary: "Adriyatik'in incisi; surlarla çevrili eski şehri ve deniziyle büyüleyici.",
    tags: [ "deniz", "tarih", "manzara" ],
    transport: {
        plane: 7500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 65,
        standard: 120,
        luxury: 280
    },
    foodBase: 42,
    local: 15,
    extra: 30
}, {
    id: "venedik-italya",
    city: "Venedik",
    country: "İtalya",
    currency: "EUR",
    airportCode: "VCE",
    image: "assets/img-venedik-italya.jpg",
    summary: "Kanalları, gondolları ve eşsiz atmosferiyle dünyanın en romantik şehri.",
    tags: [ "kanal", "romantik", "sanat" ],
    transport: {
        plane: 6800,
        bus: 0,
        train: 5200
    },
    stay: {
        economy: 75,
        standard: 140,
        luxury: 320
    },
    foodBase: 45,
    local: 25,
    extra: 40
}, {
    id: "floransa-italya",
    city: "Floransa",
    country: "İtalya",
    currency: "EUR",
    airportCode: "FLR",
    image: "assets/img-floransa-italya.jpg",
    summary: "Rönesans'ın doğduğu yer; sanat galerileri ve tarihi mimarisiyle bir açık hava müzesi.",
    tags: [ "sanat", "rönesans", "tarih" ],
    transport: {
        plane: 6500,
        bus: 0,
        train: 4800
    },
    stay: {
        economy: 58,
        standard: 110,
        luxury: 230
    },
    foodBase: 38,
    local: 14,
    extra: 32
}, {
    id: "nice-fransa",
    city: "Nice",
    country: "Fransa",
    currency: "EUR",
    airportCode: "NCE",
    image: "assets/img-nice-fransa.jpg",
    summary: "Fransız Rivierası'nın kalbi; masmavi denizi ve lüks yaşamıyla ünlü.",
    tags: [ "deniz", "lüks", "riviera" ],
    transport: {
        plane: 7800,
        bus: 0,
        train: 5800
    },
    stay: {
        economy: 65,
        standard: 125,
        luxury: 290
    },
    foodBase: 42,
    local: 16,
    extra: 35
}, {
    id: "lyon-fransa",
    city: "Lyon",
    country: "Fransa",
    currency: "EUR",
    airportCode: "LYS",
    image: "assets/img-lyon-fransa.jpg",
    summary: "Fransız mutfağının başkenti; tarihi dokusu ve gastronomik turlarıyla bilinir.",
    tags: [ "gastronomi", "tarih", "nehir" ],
    transport: {
        plane: 7200,
        bus: 3800,
        train: 5500
    },
    stay: {
        economy: 52,
        standard: 98,
        luxury: 220
    },
    foodBase: 38,
    local: 14,
    extra: 28
}, {
    id: "madrid-ispanya",
    city: "Madrid",
    country: "İspanya",
    currency: "EUR",
    airportCode: "MAD",
    image: "assets/img-madrid-ispanya.jpg",
    summary: "Geniş parkları, müzeleri ve canlı sokak kültürüyle İspanya'nın kalbi.",
    tags: [ "kültür", "sanat", "şehir" ],
    transport: {
        plane: 7500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 55,
        standard: 105,
        luxury: 240
    },
    foodBase: 36,
    local: 14,
    extra: 30
}, {
    id: "porto-portekiz",
    city: "Porto",
    country: "Portekiz",
    currency: "EUR",
    airportCode: "OPO",
    image: "assets/img-porto-portekiz.jpg",
    summary: "Nehir kıyısındaki tarihi evleri ve şarabıyla ünlü, nostaljik bir sahil şehri.",
    tags: [ "nostalji", "nehir", "gastronomi" ],
    transport: {
        plane: 9500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 42,
        standard: 82,
        luxury: 185
    },
    foodBase: 30,
    local: 12,
    extra: 22
}, {
    id: "singapur-singapur",
    city: "Singapur",
    country: "Singapur",
    currency: "USD",
    airportCode: "SIN",
    image: "assets/img-amsterdam-hollanda.jpg",
    summary: "Modern mimari, sokak lezzetleri ve tropik şehir düzeniyle konforlu bir Asya rotası.",
    tags: [ "modern", "yemek", "asya" ],
    transport: {
        plane: 24500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 70,
        standard: 140,
        luxury: 320
    },
    foodBase: 42,
    local: 14,
    extra: 38
}, {
    id: "doha-katar",
    city: "Doha",
    country: "Katar",
    currency: "USD",
    airportCode: "DOH",
    image: "assets/img-doha-katar.jpg",
    summary: "Müzeler, modern sahil hattı ve çöl deneyimleriyle kısa tatiller için rahat bir Körfez şehri.",
    tags: [ "modern", "müze", "çöl" ],
    transport: {
        plane: 11800,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 65,
        standard: 125,
        luxury: 300
    },
    foodBase: 38,
    local: 12,
    extra: 45
}, {
    id: "marakes-fas",
    city: "Marakeş",
    country: "Fas",
    currency: "USD",
    airportCode: "RAK",
    image: "assets/img-marakes-fas.jpg",
    summary: "Pazarları, riad konaklamaları ve çöl kapısı atmosferiyle renkli bir Kuzey Afrika rotası.",
    tags: [ "pazar", "kültür", "afrika" ],
    transport: {
        plane: 12800,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 28,
        standard: 62,
        luxury: 160
    },
    foodBase: 22,
    local: 7,
    extra: 24
}, {
    id: "kahire-misir",
    city: "Kahire",
    country: "Mısır",
    currency: "USD",
    airportCode: "CAI",
    image: "assets/img-kahire-misir-optimized.jpg",
    summary: "Piramitler, Nil kıyısı ve yoğun şehir dokusuyla tarih odaklı güçlü bir rota.",
    tags: [ "tarih", "piramit", "kültür" ],
    transport: {
        plane: 9200,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 24,
        standard: 58,
        luxury: 145
    },
    foodBase: 18,
    local: 6,
    extra: 22
}, {
    id: "cape-town-guney-afrika",
    city: "Cape Town",
    country: "Güney Afrika",
    currency: "USD",
    airportCode: "CPT",
    image: "assets/img-cape-town-guney-afrika.jpg",
    summary: "Masa Dağı, sahiller ve bağ rotalarıyla doğa ve şehir deneyimini birleştiren uzak rota.",
    tags: [ "doğa", "sahil", "uzak rota" ],
    transport: {
        plane: 27500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 42,
        standard: 82,
        luxury: 190
    },
    foodBase: 28,
    local: 10,
    extra: 35
}, {
    id: "sydney-avustralya",
    city: "Sydney",
    country: "Avustralya",
    currency: "USD",
    airportCode: "SYD",
    image: "assets/img-sydney-avustralya.jpg",
    summary: "Opera binası, plajlar ve liman manzaralarıyla yüksek bütçeli ama ikonik bir Okyanusya rotası.",
    tags: [ "plaj", "liman", "uzak rota" ],
    transport: {
        plane: 36500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 78,
        standard: 155,
        luxury: 360
    },
    foodBase: 48,
    local: 18,
    extra: 55
}, {
    id: "melbourne-avustralya",
    city: "Melbourne",
    country: "Avustralya",
    currency: "USD",
    airportCode: "MEL",
    image: "assets/img-melbourne-avustralya.jpg",
    summary: "Kahve kültürü, sokak sanatı ve sahil kaçamaklarıyla sakin ama zengin bir şehir deneyimi.",
    tags: [ "kahve", "sanat", "şehir" ],
    transport: {
        plane: 36e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 72,
        standard: 145,
        luxury: 330
    },
    foodBase: 45,
    local: 17,
    extra: 48
}, {
    id: "toronto-kanada",
    city: "Toronto",
    country: "Kanada",
    currency: "USD",
    airportCode: "YYZ",
    image: "assets/img-toronto-kanada.jpg",
    summary: "Çok kültürlü mahalleler, göl kıyısı ve Niagara bağlantısıyla pratik bir Kuzey Amerika rotası.",
    tags: [ "metropol", "kültür", "göl" ],
    transport: {
        plane: 29500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 85,
        standard: 165,
        luxury: 360
    },
    foodBase: 50,
    local: 18,
    extra: 52
}, {
    id: "vancouver-kanada",
    city: "Vancouver",
    country: "Kanada",
    currency: "USD",
    airportCode: "YVR",
    image: "assets/img-vancouver-kanada.jpg",
    summary: "Dağ, okyanus ve şehir yaşamını bir arada sunan doğa odaklı Kanada rotası.",
    tags: [ "doğa", "okyanus", "şehir" ],
    transport: {
        plane: 33e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 88,
        standard: 170,
        luxury: 380
    },
    foodBase: 52,
    local: 18,
    extra: 55
}, {
    id: "los-angeles-abd",
    city: "Los Angeles",
    country: "ABD",
    currency: "USD",
    airportCode: "LAX",
    image: "assets/img-los-angeles-abd.jpg",
    summary: "Hollywood, sahiller ve geniş şehir rotalarıyla araba planı gerektiren popüler ABD durağı.",
    tags: [ "sahil", "eğlence", "metropol" ],
    transport: {
        plane: 33500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 110,
        standard: 210,
        luxury: 500
    },
    foodBase: 62,
    local: 30,
    extra: 75
}, {
    id: "san-francisco-abd",
    city: "San Francisco",
    country: "ABD",
    currency: "USD",
    airportCode: "SFO",
    image: "assets/img-san-francisco-abd.jpg",
    summary: "Golden Gate, yokuşlu sokaklar ve teknoloji kültürüyle pahalı ama güçlü bir şehir deneyimi.",
    tags: [ "teknoloji", "manzara", "metropol" ],
    transport: {
        plane: 34e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 120,
        standard: 230,
        luxury: 540
    },
    foodBase: 68,
    local: 26,
    extra: 78
}, {
    id: "meksiko-meksika",
    city: "Meksiko",
    country: "Meksika",
    currency: "USD",
    airportCode: "MEX",
    image: "assets/img-meksiko-meksika.jpg",
    summary: "Müzeler, sokak yemekleri ve tarihi meydanlarıyla büyük ve ekonomik bir Amerika rotası.",
    tags: [ "yemek", "tarih", "metropol" ],
    transport: {
        plane: 28e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 35,
        standard: 75,
        luxury: 180
    },
    foodBase: 24,
    local: 8,
    extra: 28
}, {
    id: "rio-de-janeiro-brezilya",
    city: "Rio de Janeiro",
    country: "Brezilya",
    currency: "USD",
    airportCode: "GIG",
    image: "assets/img-rio-de-janeiro-brezilya.jpg",
    summary: "Plajlar, tepeler ve canlı kültürüyle enerjik bir Güney Amerika rotası.",
    tags: [ "plaj", "doğa", "kültür" ],
    transport: {
        plane: 31500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 45,
        standard: 90,
        luxury: 230
    },
    foodBase: 30,
    local: 10,
    extra: 35
}, {
    id: "buenos-aires-arjantin",
    city: "Buenos Aires",
    country: "Arjantin",
    currency: "USD",
    airportCode: "EZE",
    image: "assets/img-buenos-aires-arjantin.jpg",
    summary: "Tango, kafeler ve geniş bulvarlarıyla kültür ve yemek odaklı Güney Amerika şehri.",
    tags: [ "kültür", "tango", "yemek" ],
    transport: {
        plane: 33e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 38,
        standard: 80,
        luxury: 200
    },
    foodBase: 28,
    local: 9,
    extra: 32
}, {
    id: "hong-kong-hong-kong",
    city: "Hong Kong",
    country: "Hong Kong",
    currency: "USD",
    airportCode: "HKG",
    image: "assets/img-hong-kong-hong-kong.jpg",
    summary: "Gökdelenler, liman manzaraları ve sokak lezzetleriyle yoğun tempolu Asya metropolü.",
    tags: [ "metropol", "yemek", "manzara" ],
    transport: {
        plane: 26500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 78,
        standard: 150,
        luxury: 350
    },
    foodBase: 42,
    local: 14,
    extra: 44
}, {
    id: "kuala-lumpur-malezya",
    city: "Kuala Lumpur",
    country: "Malezya",
    currency: "USD",
    airportCode: "KUL",
    image: "assets/img-kuala-lumpur-malezya.jpg",
    summary: "Petronas kuleleri, uygun fiyatlı yemekler ve kolay şehir içi ulaşımıyla erişilebilir Asya rotası.",
    tags: [ "ekonomik", "yemek", "asya" ],
    transport: {
        plane: 23500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 30,
        standard: 65,
        luxury: 160
    },
    foodBase: 22,
    local: 8,
    extra: 25
}, {
    id: "hanoi-vietnam",
    city: "Hanoi",
    country: "Vietnam",
    currency: "USD",
    airportCode: "HAN",
    image: "assets/img-hanoi-vietnam.jpg",
    summary: "Eski şehir, sokak yemekleri ve uygun bütçeli keşiflerle Güneydoğu Asya için güçlü başlangıç.",
    tags: [ "ekonomik", "yemek", "kültür" ],
    transport: {
        plane: 24e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 22,
        standard: 48,
        luxury: 125
    },
    foodBase: 16,
    local: 6,
    extra: 20
}, {
    id: "bali-endonezya",
    city: "Bali",
    country: "Endonezya",
    currency: "USD",
    airportCode: "DPS",
    image: "assets/img-bali-endonezya.jpg",
    summary: "Pirinç terasları, plajlar ve wellness deneyimleriyle uzun tatiller için popüler ada rotası.",
    tags: [ "ada", "plaj", "wellness" ],
    transport: {
        plane: 27500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 32,
        standard: 75,
        luxury: 220
    },
    foodBase: 22,
    local: 8,
    extra: 35
}, {
    id: "delhi-hindistan",
    city: "Delhi",
    country: "Hindistan",
    currency: "USD",
    airportCode: "DEL",
    image: "assets/img-delhi-hindistan.jpg",
    summary: "Tarihi yapılar, yoğun pazarlar ve uygun maliyetlerle kültür odaklı bir Güney Asya rotası.",
    tags: [ "tarih", "pazar", "ekonomik" ],
    transport: {
        plane: 18e3,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 20,
        standard: 45,
        luxury: 140
    },
    foodBase: 14,
    local: 5,
    extra: 20
}, {
    id: "reykjavik-izlanda",
    city: "Reykjavik",
    country: "İzlanda",
    currency: "EUR",
    airportCode: "KEF",
    image: "assets/img-reykjavik-izlanda.jpg",
    summary: "Kuzey ışıkları, termal havuzlar ve doğa turlarıyla yüksek bütçeli ama benzersiz rota.",
    tags: [ "doğa", "kuzey", "macera" ],
    transport: {
        plane: 15500,
        bus: 0,
        train: 0
    },
    stay: {
        economy: 90,
        standard: 175,
        luxury: 400
    },
    foodBase: 58,
    local: 22,
    extra: 70
}, {
    id: "sivas-turkiye",
    city: "Sivas",
    country: "Turkiye",
    currency: "TRY",
    airportCode: "VAS",
    image: "assets/img-sivas-turkiye.jpg",
    summary: "UNESCO listesindeki Divriği Ulu Camii, Sivas Kongresi mirası ve termal kaynaklarıyla tarihin derinliklerine yolculuk.",
    tags: [ "tarih", "kültür", "termal" ],
    transport: {
        plane: 3200,
        bus: 1500,
        train: 1800
    },
    stay: {
        economy: 800,
        standard: 1500,
        luxury: 3200
    },
    foodBase: 580,
    local: 150,
    extra: 300
} ];

const state = {
    destinations: defaultDestinations.map(normalizeDestination),
    currentUser: null,
    currentUserProfile: null,
    currentResult: null,
    favorites: [],
    likedDestinationIds: [],
    compareList: [],
    ratingCache: {},
    routePrices: {},
    restaurantPriceSnapshots: {},
    communityCategory: "all",
    assistantHistory: [],
    initialized: false,
    authReady: false,
    lang: localStorage.getItem("wayg_lang") || "tr"
};

const CONTACT_API_ENDPOINT = "https://wayg-ai.vercel.app/api/contact";

const EXPLORE_API_ENDPOINT = "https://wayg-ai.vercel.app/api/exploreCity";

const AI_ASSISTANT_ENDPOINT = "https://wayg-ai.vercel.app/api/communityAssistant";

const MODERATION_API_ENDPOINT = "https://wayg-ai.vercel.app/api/moderateText";

const RESTAURANT_PRICE_SNAPSHOT_ENDPOINT = "https://wayg-ai.vercel.app/api/restaurantPriceSnapshot";

const qs = (selector, scope = document) => scope.querySelector(selector);

const qsa = (selector, scope = document) => [ ...scope.querySelectorAll(selector) ];

function moveAiPlannerUp() {
    const planner = qs(".ai-planner-section");
    const featured = qs('[aria-labelledby="featuredTitle"]');
    if (planner && featured && planner !== featured.previousElementSibling) {
        featured.parentNode.insertBefore(planner, featured);
    }
}

async function openAiPlannerSection() {
    if (!qs("#home")?.classList.contains("is-active")) {
        await showPage("home");
    }
    moveAiPlannerUp();
    qsa(".nav-link, .mobile-nav-link").forEach(item => {
        item.classList.toggle("is-active", Boolean(item.dataset.aiPlannerNav !== undefined));
    });
    const planner = qs(".ai-planner-section");
    if (planner) {
        setTimeout(() => {
            planner.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 180);
    }
}

const PASSWORD_STRENGTH_LABELS = {
    tr: ["Şifre gücü: -", "Şifre gücü: zayıf", "Şifre gücü: orta", "Şifre gücü: iyi", "Şifre gücü: güçlü"],
    en: ["Password strength: -", "Password strength: weak", "Password strength: fair", "Password strength: good", "Password strength: strong"]
};

const PASSWORD_TEXT = {
    tr: {
        generate: "Güçlü şifre oluştur",
        show: "Şifreyi göster",
        hide: "Şifreyi gizle",
        generated: "Güçlü şifre oluşturuldu.",
        weak: "Şifreniz en az 8 karakter olmalı ve büyük/küçük harf, rakam veya sembol içermeli.",
        length: "En az 8 karakter",
        upper: "Büyük harf",
        lower: "Küçük harf",
        number: "Rakam",
        symbol: "Sembol"
    },
    en: {
        generate: "Generate strong password",
        show: "Show password",
        hide: "Hide password",
        generated: "Strong password generated.",
        weak: "Your password must be at least 8 characters and include uppercase/lowercase letters, a number, or a symbol.",
        length: "At least 8 characters",
        upper: "Uppercase letter",
        lower: "Lowercase letter",
        number: "Number",
        symbol: "Symbol"
    }
};

function toast(message, type = "info") {
    const el = qs("#toast");
    if (!el) return;
    el.textContent = t(message);
    el.className = `toast is-visible ${type}`;
    setTimeout(() => {
        el.classList.remove("is-visible");
    }, 3500);
}

function passwordText(key) {
    const lang = state?.lang || "tr";
    return PASSWORD_TEXT[lang]?.[key] || PASSWORD_TEXT.tr[key] || key;
}

function syncPasswordToolText() {
    qsa("[data-password-generate]").forEach(button => {
        button.textContent = passwordText("generate");
    });
    qsa("[data-password-toggle]").forEach(button => {
        const input = qs(`#${button.dataset.passwordToggle}`);
        const label = input?.type === "text" ? passwordText("hide") : passwordText("show");
        button.setAttribute("aria-label", label);
        button.setAttribute("title", label);
    });
    qsa("[data-password-checklist]").forEach(list => {
        qsa("[data-rule]", list).forEach(item => {
            item.textContent = passwordText(item.dataset.rule);
        });
    });
    const placeholder = (state?.lang || "tr") === "en" ? "At least 8 characters" : "En az 8 karakter";
    ["#registerPassword", "#newPasswordInput", "#newPasswordConfirmInput"].forEach(selector => {
        qs(selector)?.setAttribute("placeholder", placeholder);
    });
    qsa("[data-password-field]").forEach(updatePasswordStrength);
}

function evaluatePassword(password) {
    const value = String(password || "");
    const rules = {
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        number: /\d/.test(value),
        symbol: /[^A-Za-z0-9]/.test(value)
    };
    const passed = Object.values(rules).filter(Boolean).length;
    let level = "empty";
    let labelIndex = 0;
    if (value) {
        if (passed <= 2) {
            level = "weak";
            labelIndex = 1;
        } else if (passed === 3) {
            level = "fair";
            labelIndex = 2;
        } else if (passed === 4) {
            level = "good";
            labelIndex = 3;
        } else {
            level = "strong";
            labelIndex = 4;
        }
    }
    return {
        rules,
        passed,
        level,
        labelIndex,
        isAcceptable: rules.length && passed >= 4,
        percent: value ? Math.min(100, passed * 20) : 0
    };
}

function getRandomIndex(max) {
    if (window.crypto?.getRandomValues) {
        const values = new Uint32Array(1);
        window.crypto.getRandomValues(values);
        return values[0] % max;
    }
    return Math.floor(Math.random() * max);
}

function pickPasswordChar(chars) {
    return chars[getRandomIndex(chars.length)];
}

function generateSecurePassword(length = 16) {
    const sets = [
        "abcdefghijkmnopqrstuvwxyz",
        "ABCDEFGHJKLMNPQRSTUVWXYZ",
        "23456789",
        "!@#$%&*?"
    ];
    const allChars = sets.join("");
    const chars = sets.map(pickPasswordChar);
    while (chars.length < length) {
        chars.push(pickPasswordChar(allChars));
    }
    for (let i = chars.length - 1; i > 0; i -= 1) {
        const j = getRandomIndex(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join("");
}

function updatePasswordStrength(input) {
    if (!input) return;
    const result = evaluatePassword(input.value);
    const labels = PASSWORD_STRENGTH_LABELS[state.lang] || PASSWORD_STRENGTH_LABELS.tr;
    const bar = qs(`[data-password-strength-bar="${input.id}"]`);
    const label = qs(`[data-password-strength-label="${input.id}"]`);
    const checklist = qs(`[data-password-checklist="${input.id}"]`);
    const tools = input.closest("form")?.querySelector(`[data-password-tools="${input.dataset.passwordField}"]`);
    if (bar) bar.style.width = `${result.percent}%`;
    if (label) label.textContent = labels[result.labelIndex];
    if (tools) tools.dataset.strength = result.level;
    if (checklist) {
        Object.entries(result.rules).forEach(([rule, isMet]) => {
            checklist.querySelector(`[data-rule="${rule}"]`)?.classList.toggle("is-met", isMet);
        });
    }
}

function setupPasswordTools() {
    qsa("[data-password-field]").forEach(input => {
        input.addEventListener("input", () => updatePasswordStrength(input));
        updatePasswordStrength(input);
    });
    qsa("[data-password-toggle]").forEach(button => {
        button.addEventListener("click", () => {
            const input = qs(`#${button.dataset.passwordToggle}`);
            if (!input) return;
            const shouldShow = input.type === "password";
            input.type = shouldShow ? "text" : "password";
            const label = shouldShow ? passwordText("hide") : passwordText("show");
            button.setAttribute("aria-label", label);
            button.setAttribute("title", label);
        });
    });
    qsa("[data-password-generate]").forEach(button => {
        button.addEventListener("click", () => {
            const input = qs(`#${button.dataset.passwordGenerate}`);
            if (!input) return;
            input.value = generateSecurePassword();
            input.type = "text";
            const toggle = qs(`[data-password-toggle="${input.id}"]`);
            if (toggle) {
                toggle.setAttribute("aria-label", passwordText("hide"));
                toggle.setAttribute("title", passwordText("hide"));
            }
            if (input.id === "newPasswordInput") {
                const confirmInput = qs("#newPasswordConfirmInput");
                if (confirmInput) confirmInput.value = input.value;
            }
            updatePasswordStrength(input);
            input.focus();
            input.select();
            toast(passwordText("generated"), "success");
        });
    });
    syncPasswordToolText();
}

function ensureAcceptablePassword(password) {
    if (evaluatePassword(password).isAcceptable) return true;
    toast(passwordText("weak"), "warning");
    return false;
}


async function moderateText(text, context = "general") {
    const value = String(text || "").trim();
    if (!value) return {
        ok: false,
        status: "rejected",
        reason: "empty"
    };
    const blockedPatterns = [ /(?:\baptal\b|\bsalak\b|\bgeri\s*zekali\b|\bgerizekali\b|\bmal\b)/i, /(?:\borospu\b|\bo\s*c\b|\bpic\b|\bamk\b|\baq\b|\bsik\b|\bsikerim\b|\bsikeyim\b|\bsiktir\b|\byarrak\b|\bgot\b|\bibne\b|\bkahpe\b)/i, /(?:\bkill yourself\b|\bintihar et\b|\boldur(?:urum|ecegim)?\b)/i, /(?:http[s]?:\/\/|www\.)/i ];
    const normalized = normalizeText(value);
    if (blockedPatterns.some(rx => rx.test(normalized))) {
        return {
            ok: false,
            status: "rejected",
            reason: "blocked-term"
        };
    }
    try {
        const res = await fetch(MODERATION_API_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: value,
                context: context
            })
        });
        if (!res.ok) {
            return {
                ok: false,
                status: "rejected",
                reason: `api-${res.status}`
            };
        }
        return await res.json();
    } catch (err) {
        console.warn("Moderation strict-block:", err?.message || err);
        return {
            ok: false,
            status: "rejected",
            reason: "api-unavailable"
        };
    }
}

function updateThemeToggleButton() {
    const button = qs("#themeToggleBtn");
    if (!button) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const icon = button.querySelector(".theme-toggle-icon");
    if (icon) {
        icon.innerHTML = isDark ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.9 6.9 0 0 0 9.8 9.8Z"></path></svg>` : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9 5.3 5.3"></path></svg>`;
    }
    button.setAttribute("aria-label", isDark ? "Aydınlık temaya geç" : "Karanlık temaya geç");
    button.setAttribute("title", isDark ? "Aydınlık tema" : "Karanlık tema");
}

async function init() {
    moveAiPlannerUp();
    bindEvents();
    changeLanguage(state.lang);
    const savedTheme = localStorage.getItem("wayg_theme") || "light";
    if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    updateThemeToggleButton();
    const firstAuthState = auth?.onAuthStateChanged
        ? new Promise(resolve => {
            auth.onAuthStateChanged(async firebaseUser => {
                await handleAuthStateChange(firebaseUser);
                if (!state.authReady) {
                    state.authReady = true;
                    resolve();
                }
            });
        })
        : Promise.resolve().then(() => {
            state.authReady = true;
            refreshAuthUI();
        });
    populateOriginSelect();
    populateDestinationSelect();
    populateAiPlannerDestinations();
    populateAssistantCities();
    renderFeaturedDestinations();
    renderDestinations();
    renderRates();
    const firstRoute = window.location.hash.replace("#", "") || "home";
    await showPage(firstRoute, false, false);
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get("mode");
    const oobCode = urlParams.get("oobCode");
    if (mode === "resetPassword" && oobCode) {
        showResetPasswordForm(oobCode);
    }
    renderResult(null);
    fetchLiveRates();
    loadRoutePrices().catch(err => console.warn("Route prices load warning:", err));
    loadRestaurantPriceSnapshots().catch(err => console.warn("Restaurant snapshots load warning:", err));
    loadDestinations().then(() => {
        populateOriginSelect();
        populateDestinationSelect();
        populateAiPlannerDestinations();
        populateAssistantCities();
        renderFeaturedDestinations();
        renderDestinations();
        renderRates();
    }).catch(err => console.warn("Destinations load warning:", err));
    await firstAuthState;
}

async function handleAuthStateChange(firebaseUser) {
    if (firebaseUser) {
        state.currentUser = firebaseUser;
        const doc = await db.collection("users").doc(firebaseUser.uid).get();
        const email = firebaseUser.email || "";
        const defaultName = firebaseUser.displayName || (email ? email.split("@")[0] : "Kullanıcı");
        state.currentUserProfile = doc.exists ? doc.data() : {
            name: defaultName,
            email: email
        };
        state.currentUserProfile.role = isDesignatedAdminEmail(email) ? "admin" : "member";
        await syncPublicProfile(getCurrentUser());
        const [favDoc, likedDestinationIds] = await Promise.all([
            db.collection("favorites").doc(firebaseUser.uid).get(),
            loadUserLikedDestinationIds(firebaseUser.uid)
        ]);
        state.favorites = favDoc.exists ? favDoc.data().ids || [] : [];
        state.likedDestinationIds = likedDestinationIds;
    } else {
        state.currentUser = null;
        state.currentUserProfile = null;
        state.favorites = [];
        state.likedDestinationIds = [];
    }
    refreshAuthUI();
    renderAll();
    fillContactFromUser();
    if (state.currentUser) renderSavedArea();
}

async function loadRoutePrices() {
    if (!db) {
        state.routePrices = {};
        return;
    }
    try {
        const snapshot = await db.collection("routePrices").get();
        const prices = {};
        snapshot.docs.forEach(doc => {
            const data = doc.data();
            const origin = normalizeText(data.originCity || "");
            const destinationId = data.destinationId || "";
            const transport = data.transport || "";
            const price = Number(data.price || 0);
            if (origin && destinationId && transport && price > 0) {
                prices[`${origin}|${destinationId}|${transport}`] = {
                    price: price,
                    source: data.source || "Firestore",
                    updatedAt: data.updatedAt || null
                };
            }
        });
        state.routePrices = prices;
    } catch (err) {
        console.warn("Route prices could not be loaded, fallback prices will be used:", err);
        state.routePrices = {};
    }
}

async function loadRestaurantPriceSnapshots() {
    if (!db) {
        state.restaurantPriceSnapshots = {};
        return;
    }
    try {
        const snapshot = await db.collection("restaurantsPriceSnapshot").get();
        const snapshots = {};
        snapshot.forEach(doc => {
            const data = doc.data() || {};
            const key = data.destinationId || doc.id;
            snapshots[key] = {
                id: doc.id,
                ...data
            };
        });
        state.restaurantPriceSnapshots = snapshots;
    } catch (err) {
        console.warn("Restaurant price snapshots could not be loaded:", err);
        state.restaurantPriceSnapshots = {};
    }
}

async function loadDestinations() {
    if (!db) {
        state.destinations = defaultDestinations.map(normalizeDestination);
        return;
    }
    try {
        const snapshot = await db.collection("destinations").get();
        let loaded = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        const missing = defaultDestinations.filter(d => !loaded.some(l => l.id === d.id));
        if (missing.length > 0) {
            loaded = loaded.concat(missing);
        }
        loaded.forEach(dest => {
            const defaultDest = defaultDestinations.find(d => d.id === dest.id);
            if (defaultDest && dest.image !== defaultDest.image) {
                dest.image = defaultDest.image;
            }
        });
        state.destinations = loaded.map(normalizeDestination);
    } catch (err) {
        console.warn("Firestore bağlantısı kurulamadı veya senkronizasyon hatası, varsayılan veriler kullanılıyor:", err);
        state.destinations = defaultDestinations.map(normalizeDestination);
    }
}

async function seedDestinations() {
    const batch = db.batch();
    defaultDestinations.forEach(dest => {
        batch.set(db.collection("destinations").doc(dest.id), dest);
    });
    await batch.commit();
    state.destinations = defaultDestinations.map(normalizeDestination);
}

function initializeCustomSelects() {
    const selects = qsa("select:not([data-customized])");
    selects.forEach(select => {
        select.dataset.customized = "true";
        select.style.display = "none";
        const wrapper = document.createElement("div");
        wrapper.className = "custom-select-container";
        select.parentNode.insertBefore(wrapper, select);
        wrapper.appendChild(select);
        const isSearchableSelect = select.id === "originCity" || select.id === "aiPlannerDestination";
        let searchInput = null;
        const trigger = document.createElement("div");
        trigger.className = "custom-select-trigger";
        const triggerText = document.createElement("span");
        const selOpt = select.options[select.selectedIndex] || select.options[0];
        triggerText.textContent = selOpt ? selOpt.text : (state.lang === "tr" ? "Seçiniz" : "Select");
        const chevron = document.createElement("div");
        chevron.innerHTML = `<svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>`;
        trigger.appendChild(triggerText);
        trigger.appendChild(chevron.firstElementChild);
        const optionsDiv = document.createElement("div");
        optionsDiv.className = "custom-select-options";
        function renderOptions(query = "") {
            const normalizedQuery = normalizeText(query);
            optionsDiv.innerHTML = "";
            if (isSearchableSelect) {
                searchInput = document.createElement("input");
                searchInput.type = "search";
                searchInput.className = "custom-select-search";
                searchInput.placeholder = select.id === "originCity" 
                    ? (state.lang === "tr" ? "Başlangıç şehri yaz..." : "Type starting city...") 
                    : (state.lang === "tr" ? "Gidilecek şehir veya ülke yaz..." : "Type destination city or country...");
                searchInput.value = query;
                searchInput.addEventListener("click", e => e.stopPropagation());
                searchInput.addEventListener("input", e => {
                    const nextQuery = e.target.value;
                    renderOptions(nextQuery);
                    setTimeout(() => {
                        const nextInput = optionsDiv.querySelector(".custom-select-search");
                        if (nextInput) {
                            nextInput.focus();
                            nextInput.setSelectionRange(nextQuery.length, nextQuery.length);
                        }
                    }, 0);
                });
                optionsDiv.appendChild(searchInput);
            }
            const options = Array.from(select.options).filter(opt => {
                if (!isSearchableSelect || !normalizedQuery) return true;
                return normalizeText(opt.text).includes(normalizedQuery) || normalizeText(opt.value).includes(normalizedQuery);
            });
            if (isSearchableSelect && normalizedQuery && !options.length) {
                const empty = document.createElement("div");
                empty.className = "custom-option is-empty";
                empty.textContent = state.lang === "tr" ? "Eşleşen seçenek bulunamadı" : "No matching options found";
                optionsDiv.appendChild(empty);
            }
            options.forEach(opt => {
                const div = document.createElement("div");
                div.className = "custom-option" + (select.value === opt.value ? " selected" : "");
                div.textContent = opt.text;
                div.dataset.value = opt.value;
                div.addEventListener("click", e => {
                    e.preventDefault();
                    e.stopPropagation();
                    select.value = opt.value;
                    triggerText.textContent = opt.text;
                    wrapper.classList.remove("open");
                    select.dispatchEvent(new Event("change", {
                        bubbles: true
                    }));
                    renderOptions("");
                });
                optionsDiv.appendChild(div);
            });
            if (isSearchableSelect && document.activeElement === searchInput) {
                searchInput.focus();
            }
        }
        renderOptions();
        trigger.addEventListener("click", e => {
            e.preventDefault();
            e.stopPropagation();
            qsa(".custom-select-container.open").forEach(c => {
                if (c !== wrapper) c.classList.remove("open");
            });
            wrapper.classList.toggle("open");
            if (wrapper.classList.contains("open") && isSearchableSelect) {
                renderOptions("");
                setTimeout(() => optionsDiv.querySelector(".custom-select-search")?.focus(), 0);
            }
        });
        wrapper.appendChild(trigger);
        wrapper.appendChild(optionsDiv);
        
        select.refreshCustomSelect = () => {
            const currentOpt = select.options[select.selectedIndex];
            if (currentOpt) {
                triggerText.textContent = currentOpt.text;
            } else {
                triggerText.textContent = state.lang === "tr" ? "Seçiniz" : "Select";
            }
            renderOptions();
        };

        const observer = new MutationObserver(() => {
            select.refreshCustomSelect();
        });
        observer.observe(select, {
            childList: true,
            attributes: true,
            subtree: true
        });
    });
    document.addEventListener("click", () => {
        qsa(".custom-select-container.open").forEach(c => c.classList.remove("open"));
    });
}

function setCustomSelectValue(selector, value) {
    const select = qs(selector);
    if (!select) return;
    select.value = value;
    const currentOpt = select.options[select.selectedIndex];
    const wrapper = select.closest(".custom-select-container");
    const triggerText = wrapper?.querySelector(".custom-select-trigger span");
    if (triggerText && currentOpt) triggerText.textContent = currentOpt.text;
    select.dispatchEvent(new Event("change", {
        bubbles: true
    }));
}

function updateCompareBtnState(result) {
    const compareBtn = qs("#addToCompareBtn");
    if (compareBtn && result) {
        const alreadyAdded = state.compareList.some(r => r.destination.id === result.destination.id);
        compareBtn.textContent = alreadyAdded ? "✅ Karşılaştırmada" : "⚖️ Karşılaştırmaya Ekle";
    }
    qsa("[data-plan-compare]").forEach(btn => {
        const article = btn.closest("article");
        if (!article) return;
        const destId = article.dataset.destId;
        if (!destId) return;
        const inList = state.compareList.some(r => r.destination.id === destId);
        btn.textContent = inList ? "✅ Karşılaştırmada" : "⚖️ Karşılaştır";
    });
    const goToCompareBtn = qs("#goToCompareBtn");
    if (goToCompareBtn) {
        goToCompareBtn.style.display = state.compareList.length >= 2 ? "inline-flex" : "none";
    }
}

async function addToCompare(result) {
    if (!result) {
        toast("Önce bir hesaplama yapın.", "warning");
        return;
    }
    if (state.compareList.some(r => r.destination.id === result.destination.id)) {
        toast("⚠️ Bu destinasyon zaten karşılaştırma listesinde!", "warning");
        return;
    }
    if (state.compareList.length >= 4) {
        toast("⚠️ En fazla 4 destinasyon karşılaştırabilirsiniz. Birini çıkarın.", "warning");
        return;
    }
    state.compareList.push(result);
    toast(`✅ ${result.destination.city} karşılaştırmaya eklendi!`);
    await renderComparison();
    updateCompareBtnState(result);
}

function getCompareAward(result, allResults, rating) {
    if (!allResults?.length) return "";
    const cheapest = allResults.reduce((best, item) => item.total < best.total ? item : best, allResults[0]);
    const perDay = result.total / Math.max(1, result.days * result.people);
    const avgPerDay = allResults.reduce((sum, item) => sum + item.total / Math.max(1, item.days * item.people), 0) / allResults.length;
    if (result === cheapest) return "En ekonomik";
    if (rating?.avg && Number(rating.avg) >= 4.5) return "En iyi puan";
    if (perDay <= avgPerDay * 1.08) return "Dengeli seçim";
    return "Konfor odaklı";
}

function openEditPlanModal() {
    const result = state.currentResult;
    if (!result) {
        toast("Önce bir plan hesaplayın.", "warning");
        return;
    }
    const modal = qs("#destinationModal");
    const body = qs("#modalBody");
    if (!modal || !body) return;
    const itinerary = result.itinerary || generateItinerary(result);
    body.innerHTML = `\n    <div class="plan-edit-modal">\n      <p class="eyebrow">Planı Düzenle</p>\n      <h2>${escapeHtml(result.destination.city)} günlük rota</h2>\n      <form id="planEditForm" class="plan-edit-form">\n        ${itinerary.map(item => `\n          <fieldset class="plan-edit-day">\n            <legend>Gün ${item.day}</legend>\n            <label>Başlık<input name="title-${item.day}" value="${escapeAttribute(item.title)}" /></label>\n            <label>Sabah<textarea name="morning-${item.day}" rows="2">${escapeHtml(item.morning)}</textarea></label>\n            <label>Öğle<textarea name="afternoon-${item.day}" rows="2">${escapeHtml(item.afternoon)}</textarea></label>\n            <label>Akşam<textarea name="evening-${item.day}" rows="2">${escapeHtml(item.evening)}</textarea></label>\n          </fieldset>\n        `).join("")}\n        <div class="community-form-actions">\n          <button class="ghost-btn" type="button" id="modalCancelBtn">Vazgeç</button>\n          <button class="primary-btn" type="submit">Planı Kaydet</button>\n        </div>\n      </form>\n    </div>\n  `;
    modal.classList.remove("is-hidden");
    qs("#planEditForm", body)?.addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        result.itinerary = itinerary.map(item => ({
            day: item.day,
            title: String(data.get(`title-${item.day}`) || item.title).trim(),
            morning: String(data.get(`morning-${item.day}`) || item.morning).trim(),
            afternoon: String(data.get(`afternoon-${item.day}`) || item.afternoon).trim(),
            evening: String(data.get(`evening-${item.day}`) || item.evening).trim()
        }));
        state.currentResult = result;
        renderResult(result, qs("#resultCurrency")?.value || "TRY");
        modal.classList.add("is-hidden");
        toast("Plan güncellendi.", "success");
    });
}

async function renderComparison() {
    const section = qs("#comparisonSection");
    const grid = qs("#comparisonGrid");
    if (!section || !grid) return;
    if (state.compareList.length === 0) {
        section.style.display = "none";
        return;
    }
    section.style.display = "block";
    const maxTotal = Math.max(...state.compareList.map(r => r.total), 1);
    const ratings = await Promise.all(state.compareList.map(r => getAverageRating(r.destination.id)));
    const categories = [ {
        key: "transport",
        label: "Ulaşım",
        icon: ""
    }, {
        key: "stay",
        label: "Konaklama",
        icon: ""
    }, {
        key: "food",
        label: "Yeme-İçme",
        icon: ""
    }, {
        key: "local",
        label: "Şehir İçi",
        icon: ""
    }, {
        key: "extra",
        label: "Ekstra",
        icon: ""
    } ];
    grid.innerHTML = state.compareList.map((result, idx) => {
        const barWidth = Math.round(result.total / maxTotal * 100);
        const rating = ratings[idx];
        const award = getCompareAward(result, state.compareList, rating);
        const ratingHTML = rating.avg ? `<div class="compare-rating">${rating.avg} <span class="muted" style="font-size:0.7rem;">(${rating.count})</span></div>` : `<div class="compare-rating muted" style="font-size:0.7rem;">Yorum yok</div>`;
        return `\n      <div class="compare-card">\n        <button class="compare-remove-btn" data-compare-idx="${idx}" title="Çıkar" type="button">x</button>\n        <img src="${escapeAttribute(result.destination.image)}" alt="${escapeAttribute(result.destination.city)}" class="compare-card-img" loading="lazy" decoding="async" />\n        <div class="compare-card-body">\n          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:4px;">\n            <h3 style="margin:0;">${escapeHtml(result.destination.city)}</h3>\n            ${ratingHTML}\n          </div>\n          <span class="compare-award">${escapeHtml(award)}</span>\n          <p class="muted" style="font-size:0.82rem; margin-bottom:12px;">${escapeHtml(result.destination.country)} · ${result.days} gün · ${result.styleLabel}</p>\n          <div class="compare-total">${formatTRY(result.total)}</div>\n          <div class="compare-total-bar"><span style="width:${barWidth}%"></span></div>\n          <div class="compare-breakdown">\n            ${categories.map(cat => {
            const item = result.breakdown.find(b => b.key === cat.key);
            return item ? `\n                <div class="compare-row">\n                  <span>${cat.icon} ${cat.label}</span>\n                  <strong>${formatTRY(item.value)}</strong>\n                </div>\n              ` : "";
        }).join("")}\n          </div>\n          <div class="compare-per-person">Kişi başı: <strong>${formatTRY(result.perPerson)}</strong></div>\n          <button class="ghost-btn compare-detail-btn" data-detail="${escapeAttribute(result.destination.id)}" type="button" style="margin-top:12px; width:100%; border-style:dashed; font-size:0.85rem;">Detay & Yorumlar →</button>\n        </div>\n      </div>\n    `;
    }).join("");
    setTimeout(() => section.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    }), 100);
}

function downloadShareImage(result) {
    if (!result) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#102447");
    gradient.addColorStop(1, "#20c4b7");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(70, 70, 940, 1210);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 42px Arial";
    ctx.fillText("WAYG Travel Plan", 110, 150);
    ctx.font = "800 72px Arial";
    wrapCanvasText(ctx, `${result.originCity} -> ${result.destination.city}`, 110, 260, 860, 80);
    ctx.font = "600 34px Arial";
    ctx.fillText(`${result.days} gun · ${result.people} kisi · ${result.styleLabel}`, 110, 390);
    ctx.font = "800 86px Arial";
    ctx.fillText(formatTRY(result.total), 110, 510);
    ctx.font = "700 32px Arial";
    ctx.fillText("Gunluk rota", 110, 620);
    ctx.font = "500 28px Arial";
    let y = 680;
    (result.itinerary || generateItinerary(result)).slice(0, 4).forEach(item => {
        wrapCanvasText(ctx, `Gün ${item.day}: ${item.title}`, 110, y, 850, 34);
        y += 72;
    });
    ctx.font = "600 28px Arial";
    ctx.fillText("where are you going?", 110, 1210);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `wayg-${slugify(result.destination.city)}-paylasim-karti.png`;
    link.click();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").split(" ");
    let line = "";
    words.forEach(word => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
            ctx.fillText(line, x, y);
            line = word;
            y += lineHeight;
        } else {
            line = test;
        }
    });
    if (line) ctx.fillText(line, x, y);
}

function planCommentsKey(result) {
    return `wayg_plan_comments_${result?.destination?.id || "plan"}_${result?.days || 0}_${result?.people || 0}`;
}

function planCommentsHTML(result) {
    const comments = JSON.parse(localStorage.getItem(planCommentsKey(result)) || "[]");
    return `\n    <section class="plan-comments-card">\n      <div class="itinerary-header">\n        <div>\n          <p class="eyebrow">Ortak Plan</p>\n          <h3>Arkadaş yorumları</h3>\n        </div>\n        <span class="summary-pill">${comments.length} yorum</span>\n      </div>\n      <div id="planCommentsList" class="plan-comments-list">\n        ${comments.length ? comments.map(comment => `<div><strong>${escapeHtml(comment.name)}</strong><p>${escapeHtml(comment.text)}</p></div>`).join("") : `<p class="muted">Bu plana henüz yorum yok.</p>`}\n      </div>\n      <form id="planCommentForm" class="plan-comment-form">\n        <input name="name" maxlength="32" placeholder="Adın" value="Arkadaş" />\n        <textarea name="text" rows="2" maxlength="240" placeholder="Plan hakkında yorum yaz..."></textarea>\n        <button class="primary-btn" type="submit">Yorum Ekle</button>\n      </form>\n    </section>\n  `;
}

function bindPlanCommentForm(result) {
    qs("#planCommentForm")?.addEventListener("submit", event => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const text = String(data.get("text") || "").trim();
        const name = String(data.get("name") || "Arkadaş").trim();
        if (text.length < 2) {
            toast("Yorum biraz daha aciklayici olmali.", "warning");
            return;
        }
        const key = planCommentsKey(result);
        const comments = JSON.parse(localStorage.getItem(key) || "[]");
        comments.push({
            id: makeId(),
            name,
            text,
            createdAt: (new Date).toISOString()
        });
        localStorage.setItem(key, JSON.stringify(comments));
        shareResult(result);
        toast("Yorum eklendi.", "success");
    });
}

function shareResult(result) {
    if (!result) {
        toast("Önce bir hesaplama yapın.", "warning");
        return;
    }
    const params = new URLSearchParams({
        from: result.originCity,
        to: result.destination.city,
        days: result.days,
        people: result.people,
        style: result.styleKey,
        transport: result.transport,
        total: Math.round(result.total)
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}#home`;
    const itinerary = result.itinerary || generateItinerary(result);
    const shareText = [
        `WAYG Plan: ${result.originCity} -> ${result.destination.city}`,
        `${result.days} gün, ${result.people} kişi, ${result.styleLabel}`,
        `Toplam: ${formatTRY(result.total)}`,
        "",
        ...itinerary.map(item => `Gün ${item.day}: ${item.title}\nSabah: ${item.morning}\nÖğle: ${item.afternoon}\nAkşam: ${item.evening}`)
    ].join("\n");
    const modal = qs("#destinationModal");
    const body = qs("#modalBody");
    if (!modal || !body) return;
    modal.classList.remove("is-hidden");
    body.innerHTML = `\n    <div style="text-align:center;padding:12px 0 24px;">\n      <p class="eyebrow">Planı Paylaş & İndir</p>\n      <h2 style="margin:8px 0 6px;color:var(--navy);">${escapeHtml(result.originCity)} → ${escapeHtml(result.destination.city)}</h2>\n      <p class="muted" style="margin-bottom:24px;">${result.days} gün · ${result.people} kişi · ${result.styleLabel}</p>\n      <div class="share-total-box">${formatTRY(result.total)}</div>\n      <div class="share-breakdown">\n        ${result.breakdown.map(b => `<div class="share-row"><span>${b.label}</span><strong>${formatTRY(b.value)}</strong></div>`).join("")}\n      </div>\n      <div class="share-url-box">\n        <input type="text" id="shareUrlInput" value="${shareUrl}" readonly style="padding-left:12px;" />\n        <button class="primary-btn" type="button" id="copyShareUrlBtn">📋 Kopyala</button>\n      </div>\n      ${itineraryHTML(itinerary, true)}\n      ${planCommentsHTML(result)}\n      <div class="share-download-actions">\n        <button class="ghost-btn" type="button" id="copyPlanTextBtn">Plan metnini kopyala</button>\n        <button class="ghost-btn" type="button" id="downloadPlanTextBtn">TXT indir</button>\n        <button class="ghost-btn" type="button" id="downloadShareImageBtn">Gorsel kart indir</button>\n        <button class="ghost-btn" type="button" id="printResultBtn">PDF olarak indir</button>\n      </div>\n    </div>\n  `;
    bindPlanCommentForm(result);
    qs("#copyShareUrlBtn")?.addEventListener("click", () => {
        navigator.clipboard.writeText(shareUrl).then(() => toast("Link kopyalandı! 📋")).catch(() => {
            qs("#shareUrlInput").select();
            document.execCommand("copy");
            toast("Link kopyalandı! 📋");
        });
    });
    qs("#printResultBtn")?.addEventListener("click", () => {
        window.print();
    });
    qs("#copyPlanTextBtn")?.addEventListener("click", () => {
        navigator.clipboard.writeText(shareText).then(() => toast("Plan metni kopyalandı.")).catch(() => toast("Kopyalama desteklenmiyor.", "warning"));
    });
    qs("#downloadPlanTextBtn")?.addEventListener("click", () => {
        const blob = new Blob([ shareText ], {
            type: "text/plain;charset=utf-8"
        });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `wayg-${slugify(result.destination.city)}-plani.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    });
    qs("#downloadShareImageBtn")?.addEventListener("click", () => downloadShareImage(result));
}

let datePicker;

const parseTripDateText = value => {
    const text = String(value || "").trim();
    if (!text) return [];
    const isoDates = text.match(/\d{4}-\d{2}-\d{2}/g);
    if (isoDates?.length) return isoDates;
    const monthMap = {
        oca: "01",
        "şub": "02",
        sub: "02",
        mar: "03",
        nis: "04",
        may: "05",
        haz: "06",
        tem: "07",
        agu: "08",
        "ağu": "08",
        eyl: "09",
        eki: "10",
        kas: "11",
        ara: "12"
    };
    const parsed = [];
    const matcher = /(\d{1,2})\s+([A-Za-zÇŞİÖŞÜçğıöşü]{3,})\s+(\d{4})/g;
    let match;
    while (match = matcher.exec(text)) {
        const month = monthMap[normalizeText(match[2]).slice(0, 3)];
        if (month) parsed.push(`${match[3]}-${month}-${match[1].padStart(2, "0")}`);
    }
    return parsed;
};

const getSelectedTripDates = () => {
    const input = qs("#departureDate");
    const picker = datePicker || input?._flatpickr;
    const selectedDates = picker?.selectedDates || [];
    if (selectedDates.length >= 2) {
        return selectedDates.map(date => picker.formatDate(date, "Y-m-d"));
    }
    const parsedInputDates = parseTripDateText(input?.value);
    if (parsedInputDates.length) return parsedInputDates;
    const parsedAltDates = parseTripDateText(picker?.altInput?.value || input?._flatpickr?.altInput?.value);
    if (parsedAltDates.length) return parsedAltDates;
    if (selectedDates.length) {
        return selectedDates.map(date => picker.formatDate(date, "Y-m-d"));
    }
    return String(input?.value || input?._flatpickr?.altInput?.value || "").split(/\s+(?:to|-|–|—|ile)\s+/i).map(part => part.trim()).filter(Boolean);
};

function bindEvents() {
    initializeCustomSelects();
    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("hashchange", () => {
        showPage(window.location.hash.replace("#", "") || "home", false);
    });
    const dateInput = qs("#departureDate");
    if (dateInput) {
        const today = (new Date).toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
        dateInput.required = false;
        dateInput.value = today;
    }
    const calculatorForm = qs("#calculatorForm");
    if (calculatorForm) calculatorForm.noValidate = true;
    calculatorForm?.addEventListener("submit", async event => {
        event.preventDefault();
        await calculateAndRender();
    });
    qs("#destinationSelect")?.addEventListener("change", e => {
        updateTransportOptions(e.target.value);
    });
    datePicker = null;
    const getSelectedTripDates = () => {
        const input = qs("#departureDate");
        const selectedDates = datePicker?.selectedDates || [];
        if (selectedDates.length) {
            return selectedDates.map(date => datePicker.formatDate(date, "Y-m-d"));
        }
        return String(input?.value || "").split(/\s+(?:to|-|–|—|ile)\s+/i).map(part => part.trim()).filter(Boolean);
    };
    const initDatePicker = () => {
        const input = qs("#departureDate");
        if (!input) return;
        if (datePicker) datePicker.destroy();
        const tripType = qs("#tripType")?.value || "round";
        const isRound = tripType === "round";
        const lang = state.lang || "tr";
        const isEn = lang === "en";
        input.placeholder = isRound 
            ? (isEn ? "Departure date → Return date" : "Gidiş tarihi → Dönüş tarihi") 
            : (isEn ? "Select date..." : "Tarih seçin...");
        datePicker = flatpickr(input, {
            locale: isEn ? "en" : "tr",
            mode: isRound ? "range" : "single",
            minDate: "today",
            dateFormat: "Y-m-d",
            altInput: true,
            altFormat: isRound ? "d M Y" : "d M Y",
            altInputClass: "flatpickr-alt-input",
            onChange: function(selectedDates, _dateStr, fp) {
                if (input) {
                    input.value = selectedDates.map(date => fp.formatDate(date, "Y-m-d")).join(" to ");
                }
                if (isRound && selectedDates.length === 2) {
                    const days = Math.ceil(Math.abs(selectedDates[1] - selectedDates[0]) / (1e3 * 60 * 60 * 24)) + 1;
                    const tripDays = qs("#tripDays");
                    if (tripDays) tripDays.value = Math.min(Math.max(days, 1), 45);
                }
            },
            onReady: function(_dates, _str, fp) {
                if (fp.altInput) {
                    fp.altInput.placeholder = isRound 
                        ? (isEn ? "Select departure → return date" : "Gidiş → Dönüş tarihi seçin") 
                        : (isEn ? "Tarih seçin..." : "Tarih seçin...");
                }
            }
        });
    };
    state.initDatePicker = initDatePicker;
    initDatePicker();
    qs("#tripType")?.addEventListener("change", () => {
        initDatePicker();
    });
    qs("#themeToggleBtn")?.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("wayg_theme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("wayg_theme", "dark");
        }
        updateThemeToggleButton();
    });
    qs("#saveCurrentPlanBtn")?.addEventListener("click", saveCurrentPlan);
    qs("#editPlanBtn")?.addEventListener("click", openEditPlanModal);
    qs("#calendarPlanBtn")?.addEventListener("click", () => downloadCalendarFile(state.currentResult));
    qs("#planNotesBtn")?.addEventListener("click", openPlanNotesModal);
    qs("#priceAlertBtn")?.addEventListener("click", openPriceAlertModal);
    qs("#addToCompareBtn")?.addEventListener("click", async () => await addToCompare(state.currentResult));
    qs("#shareResultBtn")?.addEventListener("click", () => shareResult(state.currentResult));
    qs("#openTripMatchBtn")?.addEventListener("click", openTripMatchModal);
    qs("#aiPlannerForm")?.addEventListener("submit", handleAiPlannerSubmit);
    qs("#goToCompareBtn")?.addEventListener("click", () => {
        qs("#comparisonSection")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
    qs("#clearCompareBtn")?.addEventListener("click", async () => {
        state.compareList = [];
        await renderComparison();
        updateCompareBtnState(state.currentResult);
        renderSavedArea();
        toast("Karşılaştırma temizlendi.");
    });
    document.addEventListener("click", async e => {
        const removeBtn = e.target.closest("[data-compare-idx]");
        if (removeBtn) {
            const idx = Number(removeBtn.dataset.compareIdx);
            state.compareList.splice(idx, 1);
            await renderComparison();
            toast("Destinasyon karşılaştırmadan çıkarıldı.");
        }
    });
    qs("#destinationSearch")?.addEventListener("input", renderDestinations);
    qs("#currencyFilter")?.addEventListener("change", renderDestinations);
    qs("#visaFilter")?.addEventListener("change", renderDestinations);
    qs("#budgetForm")?.addEventListener("submit", handleBudgetSubmit);
    qs("#converterForm")?.addEventListener("submit", handleConverterSubmit);
    qs("#loginForm")?.addEventListener("submit", handleLogin);
    qs("#registerForm")?.addEventListener("submit", handleRegister);
    qsa("[data-google-auth]").forEach(btn => btn.addEventListener("click", handleGoogleAuth));
    setupPasswordTools();
    qs("#forgotPasswordBtn")?.addEventListener("click", () => {
        qs(".auth-tabs")?.classList.add("is-hidden");
        qsa("[data-auth-panel]").forEach(panel => {
            panel.classList.add("is-hidden");
        });
        qs("#forgotPasswordForm")?.classList.remove("is-hidden");
    });
    qs("#backToLoginBtn")?.addEventListener("click", () => {
        qs(".auth-tabs")?.classList.remove("is-hidden");
        qsa("[data-auth-panel]").forEach(panel => {
            panel.classList.add("is-hidden");
        });
        qs("#loginForm")?.classList.remove("is-hidden");
        qsa("[data-auth-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.authTab === "login"));
    });
    qs("#forgotPasswordForm")?.addEventListener("submit", handleForgotPasswordSubmit);
    qs("#confirmResetPasswordForm")?.addEventListener("submit", handleConfirmResetPasswordSubmit);
    qs("#adminQuickLoginBtn")?.addEventListener("click", () => loginAs("admin@wayg.com", "admin123"));
    qs("#logoutBtn")?.addEventListener("click", logout);
    qs("#adminDestinationForm")?.addEventListener("submit", handleAdminSubmit);
    qs("#adminUpdateGooglePlacesBtn")?.addEventListener("click", () => updateRestaurantPriceSnapshot());
    qs("#adminResetBtn")?.addEventListener("click", resetAdminForm);
    qs("#contactForm")?.addEventListener("submit", handleContactSubmit);
    qs("#exploreForm")?.addEventListener("submit", handleExploreSubmit);
    qs("#exploreCityInput")?.addEventListener("input", handleExploreCityInput);
    qs("#exploreCityInput")?.addEventListener("focus", handleExploreCityInput);
    qs("#aiAssistantForm")?.addEventListener("submit", handleCommunityAssistantSubmit);
    qs("#aiQuestionInput")?.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            qs("#aiAssistantForm")?.requestSubmit();
        }
    });
    qs("#aiQuestionInput")?.addEventListener("input", function() {
        this.style.height = "auto";
        this.style.height = Math.min(this.scrollHeight, 120) + "px";
    });
    qs("#aiAssistantToggle")?.addEventListener("click", toggleAssistantPanel);
    qs("#aiAssistantPrompt")?.addEventListener("click", () => toggleAssistantPanel(true));
    qs("#aiAssistantClose")?.addEventListener("click", () => toggleAssistantPanel(false));
    qs("#clearHistoryBtn")?.addEventListener("click", () => {
        localStorage.removeItem("wayg_conv_history");
        const list = qs("#conversionHistoryList");
        const wrap = qs("#conversionHistoryWrap");
        if (list) list.innerHTML = "";
        if (wrap) wrap.style.display = "none";
        renderConversionHistory();
        toast("Geçmiş temizlendi.");
    });
    renderConversionHistory();
    const exploreDateInput = qs("#exploreDateInput");
    if (exploreDateInput) {
        const now = new Date;
        const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
        exploreDateInput.min = currentMonth;
    }
    qs("#exploreDateInput")?.addEventListener("change", () => {
        const dateInput = qs("#exploreDateInput");
        if (dateInput?.min && dateInput.value && dateInput.value < dateInput.min) {
            dateInput.value = dateInput.min;
            toast("Geçmiş ay seçilemez.");
        }
        const city = qs("#exploreCityInput").value.trim();
        const dateVal = qs("#exploreDateInput").value;
        if (city) {
            renderExploreResults(city, dateVal);
        } else {
            renderExplorePage(dateVal);
        }
    });
    qsa("[data-auth-tab]").forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.authTab;
            qsa("[data-auth-tab]").forEach(b => b.classList.toggle("is-active", b === btn));
            qsa("[data-auth-panel]").forEach(panel => {
                panel.classList.toggle("is-hidden", panel.dataset.authPanel !== target);
            });
        });
    });
    const multiRouteForm = qs("#multiRouteForm");
    if (multiRouteForm) {
        multiRouteForm.addEventListener("submit", async event => {
            event.preventDefault();
            await calculateAndRenderMultiRoute();
        });
    }
    qs("#langToggleBtn")?.addEventListener("click", () => {
        const nextLang = state.lang === "tr" ? "en" : "tr";
        changeLanguage(nextLang);
    });
}

function handleDocumentClick(event) {
    const lightboxTarget = event.target.closest("[data-lightbox-src]");
    if (lightboxTarget) {
        const modal = qs("#destinationModal");
        const body = qs("#modalBody");
        if (modal && body) {
            body.innerHTML = `<div class="content-photo-lightbox"><button class="content-photo-close" type="button" id="modalCloseBtn" aria-label="Kapat">x</button><img src="${escapeAttribute(lightboxTarget.dataset.lightboxSrc)}" alt="Fotoğraf" /></div>`;
            modal.classList.remove("is-hidden");
        }
        return;
    }
    const userMenuBtn = event.target.closest("#userMenuBtn");
    const userDropdown = qs("#userDropdown");
    if (userMenuBtn) {
        if (!getCurrentUser()) {
            userMenuBtn.setAttribute("aria-expanded", "false");
            userDropdown?.classList.add("is-hidden");
            return;
        }
        const isExpanded = userMenuBtn.getAttribute("aria-expanded") === "true";
        userMenuBtn.setAttribute("aria-expanded", !isExpanded);
        userDropdown?.classList.toggle("is-hidden", isExpanded);
        return;
    } else if (userDropdown && !userDropdown.contains(event.target)) {
        qs("#userMenuBtn")?.setAttribute("aria-expanded", "false");
        userDropdown.classList.add("is-hidden");
    }
    const aiPlannerNavTarget = event.target.closest("[data-ai-planner-nav]");
    if (aiPlannerNavTarget) {
        event.preventDefault();
        openAiPlannerSection();
        return;
    }
    const routeTarget = event.target.closest("[data-route]");
    if (routeTarget) {
        event.preventDefault();
        qs("#userMenuBtn")?.setAttribute("aria-expanded", "false");
        userDropdown?.classList.add("is-hidden");
        showPage(routeTarget.dataset.route);
        return;
    }
    const detailTarget = event.target.closest("[data-detail]");
    if (detailTarget) {
        (async () => {
            const modal = qs("#destinationModal");
            if (modal) modal.classList.remove("is-hidden");
            try {
                await renderDestinationDetail(detailTarget.dataset.detail);
            } catch (err) {
                console.error("Destination detail render error:", err);
                const body = qs("#modalBody");
                if (body) {
                    body.innerHTML = `\n            <div class="empty-state">\n              Şehir detayı yüklenirken bir sorun oluştu.\n              <br />\n              <button class="ghost-btn" type="button" data-detail="${escapeAttribute(detailTarget.dataset.detail)}" style="margin-top:12px;">Tekrar Dene</button>\n            </div>\n          `;
                }
            }
        })();
        return;
    }
    const modalCloseBtn = event.target.closest("#modalCloseBtn");
    if (modalCloseBtn) {
        qs("#destinationModal")?.classList.add("is-hidden");
        return;
    }
    if (event.target.classList.contains("modal-overlay")) {
        event.target.classList.add("is-hidden");
        return;
    }
    const favoriteTarget = event.target.closest("[data-favorite]");
    if (favoriteTarget) {
        toggleFavorite(favoriteTarget.dataset.favorite);
        return;
    }
    const calcTarget = event.target.closest("[data-calc-destination]");
    if (calcTarget) {
        setCustomSelectValue("#destinationSelect", calcTarget.dataset.calcDestination);
        updateTransportOptions(calcTarget.dataset.calcDestination);
        qs("#destinationModal")?.classList.add("is-hidden");
        showPage("home");
        const origin = qs("#originCity").value;
        const days = qs("#tripDays").value;
        if (!origin || !days || days <= 0) {
            toast("Lütfen hesaplama yapmak için eksik alanları (Nereden, Süre vb.) doldurun.", "warning");
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            calculateAndRender();
        }
        return;
    }
    const aiPlanPromptTarget = event.target.closest("[data-ai-plan-prompt]");
    if (aiPlanPromptTarget) {
        const questionInput = qs("#aiQuestionInput");
        if (questionInput) {
            questionInput.value = aiPlanPromptTarget.dataset.aiPlanPrompt || "";
            questionInput.dispatchEvent(new Event("input", {
                bubbles: true
            }));
        }
        toggleAssistantPanel(true);
        if (!getCurrentUser()) {
            toast("WAYG AI'a sormak için giriş yapmalısınız.", "warning");
        }
        return;
    }
    const editTarget = event.target.closest("[data-admin-edit]");
    if (editTarget) {
        loadAdminForm(editTarget.dataset.adminEdit);
        qs("#adminDestinationForm").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        return;
    }
    const deleteTarget = event.target.closest("[data-admin-delete]");
    if (deleteTarget) {
        deleteDestination(deleteTarget.dataset.adminDelete);
        return;
    }
    const googleUpdateTarget = event.target.closest("[data-admin-google-update]");
    if (googleUpdateTarget) {
        updateRestaurantPriceSnapshot(googleUpdateTarget.dataset.adminGoogleUpdate);
        return;
    }
    const modDeleteTarget = event.target.closest("[data-mod-delete]");
    if (modDeleteTarget) {
        deleteModerationItem(modDeleteTarget.dataset.modType, modDeleteTarget.dataset.modDelete);
        return;
    }
    const modApproveTarget = event.target.closest("[data-mod-approve]");
    if (modApproveTarget) {
        approveModerationItem(modApproveTarget.dataset.modType, modApproveTarget.dataset.modApprove);
        return;
    }
    const deletePlanTarget = event.target.closest("[data-plan-delete]");
    if (deletePlanTarget) {
        deletePlan(deletePlanTarget.dataset.planDelete);
        return;
    }
    const planCompareTarget = event.target.closest("[data-plan-compare]");
    if (planCompareTarget) {
        try {
            const planData = JSON.parse(planCompareTarget.dataset.planJson || "null");
            if (planData) {
                const resultLike = {
                    id: planData.id || "plan_" + Date.now(),
                    originCity: planData.originCity,
                    destination: planData.destination,
                    transport: planData.transport,
                    styleKey: planData.styleKey,
                    styleLabel: planData.styleLabel,
                    days: planData.days,
                    nights: planData.nights ?? planData.days - 1,
                    people: planData.people,
                    total: planData.total,
                    perPerson: planData.perPerson,
                    breakdown: planData.breakdown || []
                };
                addToCompare(resultLike);
                showPage("home");
            }
        } catch (err) {
            console.error("Plan karşılaştırma hatası:", err);
            toast("Plan verisi okunamadı.", "warning");
        }
    }
    const multiPlanLoadTarget = event.target.closest("[data-multi-plan-json]");
    if (multiPlanLoadTarget) {
        try {
            const plan = JSON.parse(multiPlanLoadTarget.dataset.multiPlanJson);
            loadSavedMultiRoutePlan(plan);
        } catch (err) {
            console.error("Çoklu plan yükleme hatası:", err);
            toast("Plan verisi okunamadı.", "warning");
        }
    }
}

async function renderAll() {
    refreshAuthUI();
    renderFeaturedDestinations();
    populateAiPlannerDestinations();
    renderDestinations();
    renderRates();
    await renderSavedArea();
    renderAdminTable();
    await renderBudgetResults();
}

async function showPage(route, updateHash = true, withTransition = true) {
    const nextRoute = getSafeRoute(route);
    const loader = qs("#pageLoader");
    if (withTransition) {
        loader.classList.remove("is-faded");
        await new Promise(resolve => setTimeout(resolve, 120));
    }
    qsa(".page").forEach(page => {
        page.classList.toggle("is-active", page.id === nextRoute);
    });
    qsa("[data-route]").forEach(item => {
        item.classList.toggle("is-active", item.dataset.route === nextRoute);
    });
    if (nextRoute === "budget") await renderBudgetResults();
    if (nextRoute === "explore") renderExplorePage();
    if (nextRoute === "map") initMap();
    if (nextRoute === "multi-route") initMultiRoutePage();
    if (nextRoute === "profile" || nextRoute === "plans" || nextRoute === "favorites") await renderSavedArea();
    if (nextRoute === "admin") {
        renderAdminTable();
        await loadAdminModerationQueue();
    }
    if (nextRoute === "moderation") await renderModerationPage();
    if (nextRoute === "community") await renderCommunity();
    if (nextRoute === "contact") fillContactFromUser();
    if (nextRoute === "auth") {
        qs(".auth-tabs")?.classList.remove("is-hidden");
        const loginTabBtn = document.querySelector('[data-auth-tab="login"]');
        if (loginTabBtn) loginTabBtn.click();
        const rememberedEmail = localStorage.getItem("wayg_remembered_email");
        const rememberMeCheckbox = qs("#rememberMe");
        const loginEmailInput = qs("#loginEmail");
        if (loginEmailInput) {
            if (rememberedEmail) {
                loginEmailInput.value = rememberedEmail;
                if (rememberMeCheckbox) rememberMeCheckbox.checked = true;
            } else {
                loginEmailInput.value = "";
                if (rememberMeCheckbox) rememberMeCheckbox.checked = false;
            }
        }
        const forgotPasswordForm = qs("#forgotPasswordForm");
        if (forgotPasswordForm) {
            forgotPasswordForm.reset();
            forgotPasswordForm.classList.add("is-hidden");
        }
        const confirmResetPasswordForm = qs("#confirmResetPasswordForm");
        if (confirmResetPasswordForm) {
            confirmResetPasswordForm.reset();
            confirmResetPasswordForm.classList.add("is-hidden");
        }
    }
    if (updateHash && window.location.hash !== `#${nextRoute}`) {
        window.location.hash = nextRoute;
    }
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    if (withTransition) {
        setTimeout(() => {
            loader.classList.add("is-faded");
        }, 60);
    } else {
        loader.classList.add("is-faded");
    }
}

function getSafeRoute(route) {
    if (!route || !qs(`#${route}`)) return "home";
    if ((route === "admin" || route === "moderation") && !isAdmin()) {
        toast("Yönetici paneli için admin hesabı gerekli.");
        return "auth";
    }
    if ((route === "profile" || route === "plans" || route === "favorites") && !getCurrentUser()) {
        toast("Bu sayfayı görmek için giriş yapmalısınız.");
        return "auth";
    }
    return route;
}

async function calculateAndRender() {
    const form = qs("#calculatorForm");
    const tripType = qs("#tripType", form)?.value || "round";
    const isRound = tripType === "round";
    const selectedTripDates = getSelectedTripDates();
    if (isRound) {
        if (selectedTripDates.length < 2 || !selectedTripDates[0] || !selectedTripDates[1]) {
            toast("Gidiş-Dönüş için lütfen takvimden hem gidiş hem dönüş tarihini seçin.", "warning");
            return;
        }
    } else if (!selectedTripDates[0]) {
        toast("Lütfen bir tarih seçin.", "warning");
        return;
    }
    const parsedDepartureDate = selectedTripDates[0];
    const options = {
        destinationId: qs("#destinationSelect", form).value,
        originCity: qs("#originCity", form).value,
        transport: qs("#transportType", form).value,
        tripType: tripType,
        style: qs("#travelStyle", form).value,
        days: Number(qs("#tripDays", form).value),
        people: Number(qs("#peopleCount", form).value),
        departureDate: parsedDepartureDate,
        resultCurrency: qs("#resultCurrency", form)?.value || "TRY"
    };
    const destination = state.destinations.find(d => d.id === options.destinationId);
    if (destination) {
        const requestedTransport = destination.transport[options.transport];
        if (!requestedTransport || requestedTransport <= 0) {
            const typeStr = options.transport === "bus" ? "otobüs" : options.transport === "train" ? "tren" : "uçak";
            toast(`Bilgi: Bu rotaya ${typeStr} seferi bulunmadığı için uçak fiyatı baz alındı.`, "warning");
        }
    }
    const btn = qs("#calculatorForm button[type='submit']");
    if (btn) {
        btn.dataset.originalText = btn.textContent;
        btn.textContent = "Hesaplanıyor... ⏳";
        btn.disabled = true;
    }
    try {
        state.currentResult = await calculateTrip({
            ...options,
            live: true
        });
        renderResult(state.currentResult, options.resultCurrency);
    } catch (err) {
        console.error("Hesaplama Hatası:", err);
        toast("Hesaplama sırasında bir hata oluştu.");
    } finally {
        if (btn) {
            btn.textContent = btn.dataset.originalText;
            btn.disabled = false;
        }
    }
}

async function fetchTeleportCosts(city) {
    try {
        console.log(`[Teleport] Arama başlatıldı: ${city}`);
        const searchRes = await fetch(`https://api.teleport.org/api/cities/?search=${encodeURIComponent(city)}`);
        const searchData = await searchRes.json();
        const cityUrl = searchData._embedded?.["city:search-results"]?.[0]?._links?.["city:item"]?.href;
        if (!cityUrl) {
            console.warn(`[Teleport] ${city} bulunamadı.`);
            return null;
        }
        const cityRes = await fetch(cityUrl);
        const cityData = await cityRes.json();
        const urbanAreaUrl = cityData._links?.["city:urban_area"]?.href;
        if (!urbanAreaUrl) {
            console.warn(`[Teleport] ${city} için detaylı veri (urban_area) yok.`);
            return null;
        }
        const detailsRes = await fetch(`${urbanAreaUrl}details/`);
        const detailsData = await detailsRes.json();
        const categories = detailsData.categories || [];
        const costCategory = categories.find(c => c.id === "COST-OF-LIVING")?.data || [];
        const meal = costCategory.find(d => d.id === "RESTAURANT-MEAL")?.currency_amount_value;
        const transport = costCategory.find(d => d.id === "PUBLIC-TRANSPORT-SINGLE-TICKET")?.currency_amount_value;
        console.log(`[Teleport] Başarılı:`, {
            meal: meal,
            transport: transport
        });
        return {
            mealUSD: meal || 0,
            transportUSD: transport || 0
        };
    } catch (err) {
        console.error("[Teleport] Kritik Hata:", err);
        return null;
    }
}

async function fetchSerpEvents(city) {
    try {
        const res = await fetch(`${EXPLORE_API_ENDPOINT}?city=${encodeURIComponent(city)}`);
        if (!res.ok) throw new Error(`Bağlantı Hatası (${res.status})`);
        const payload = await res.json();
        const data = payload.data || payload;
        return data.events || [];
    } catch (err) {
        console.error("[SerpApi Events]", err);
        throw err;
    }
}

async function fetchSerpReviews(city) {
    try {
        const res = await fetch(`${EXPLORE_API_ENDPOINT}?city=${encodeURIComponent(city)}`);
        if (!res.ok) throw new Error(`Bağlantı Hatası (${res.status})`);
        const payload = await res.json();
        const data = payload.data || payload;
        return data.attractions || [];
    } catch (err) {
        console.error("[SerpApi Reviews]", err);
        throw err;
    }
}

async function fetchSerpTips(city) {
    try {
        const res = await fetch(`${EXPLORE_API_ENDPOINT}?city=${encodeURIComponent(city)}`);
        if (!res.ok) throw new Error(`Bağlantı Hatası (${res.status})`);
        const payload = await res.json();
        const data = payload.data || payload;
        return data.tips || "";
    } catch (err) {
        console.error("[SerpApi Tips]", err);
        throw err;
    }
}

async function fetchSerpFlights(originCode, destCode, date) {
    try {
        const params = new URLSearchParams({
            engine: "google_flights",
            departure_id: originCode,
            arrival_id: destCode,
            outbound_date: date,
            currency: "TRY"
        });
        const res = await fetch(`${EXPLORE_API_ENDPOINT}?${params.toString()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const payload = await res.json();
        const data = payload.data || payload;
        const cheapest = data.best_flights?.[0]?.price || data.other_flights?.[0]?.price;
        return cheapest;
    } catch (err) {
        console.error("[SerpApi] Flights Hatası:", err);
        return null;
    }
}

async function fetchSerpHotels(city, checkIn, checkOut) {
    try {
        const params = new URLSearchParams({
            engine: "google_hotels",
            q: city + " hotels",
            check_in_date: checkIn,
            check_out_date: checkOut,
            currency: "TRY"
        });
        const res = await fetch(`${EXPLORE_API_ENDPOINT}?${params.toString()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const payload = await res.json();
        const data = payload.data || payload;
        const nights = Math.max(Math.round((new Date(`${checkOut}T00:00:00Z`) - new Date(`${checkIn}T00:00:00Z`)) / 86400000), 1);
        const prices = (data.properties || []).slice(0, 8).map(p => {
            const total = parseMoneyAmount(p.total_rate?.lowest);
            if (total) return total;
            const nightly = parseMoneyAmount(p.rate_per_night?.lowest);
            return nightly ? nightly * nights : null;
        }).filter(Boolean);
        if (!prices.length) return null;
        const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
        return avg;
    } catch (err) {
        console.error("[SerpApi] Hotels Hatası:", err);
        return null;
    }
}

function parseMoneyAmount(value) {
    if (typeof value === "number") return Number.isFinite(value) && value > 0 ? value : null;
    if (!value) return null;
    const raw = String(value).replace(/[^\d.,]/g, "");
    const lastComma = raw.lastIndexOf(",");
    const lastDot = raw.lastIndexOf(".");
    let normalized = raw;
    if (lastComma >= 0 && lastDot >= 0) {
        normalized = lastComma > lastDot ? raw.replace(/\./g, "").replace(",", ".") : raw.replace(/,/g, "");
    } else if (lastComma >= 0) {
        const decimals = raw.length - lastComma - 1;
        normalized = decimals === 3 ? raw.replace(/,/g, "") : raw.replace(",", ".");
    } else if (lastDot >= 0) {
        const decimals = raw.length - lastDot - 1;
        normalized = decimals === 3 ? raw.replace(/\./g, "") : raw;
    }
    const parsed = Number(normalized);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function getDestinationInsights(destination) {
    const tags = (destination.tags || []).map(tag => normalizeText(tag));
    const isBeach = tags.some(tag => tag.includes("deniz") || tag.includes("plaj") || tag.includes("beach") || tag.includes("ada"));
    const isCulture = tags.some(tag => tag.includes("kultur") || tag.includes("muze") || tag.includes("tarih") || tag.includes("sanat"));
    const isFood = tags.some(tag => tag.includes("yemek") || tag.includes("gastronomi") || tag.includes("lezzet"));
    const isNature = tags.some(tag => tag.includes("doga") || tag.includes("trekking") || tag.includes("manzara"));
    const baseDaily = toTry((destination.stay?.standard || destination.stay?.economy || 0) + (destination.foodBase || 0) + (destination.local || 0) + (destination.extra || 0), destination.currency);
    
    let idealDays, bestSeason, pace, focus;
    if (state.lang === "en") {
        idealDays = isBeach || isNature ? "4-6 days" : isCulture || isFood ? "3-5 days" : "3-4 days";
        bestSeason = isBeach ? "May-September" : isNature ? "April-June and September-October" : "March-May and September-November";
        pace = isBeach ? "relaxed pace" : isCulture ? "moderate pace" : isFood ? "food-oriented pace" : "balanced pace";
        focus = isBeach ? "beach, sunset, and short explorations" : isNature ? "scenery, hiking, and outdoors" : isFood ? "local flavors and neighborhood walks" : "iconic spots and city life";
        
        return {
            idealDays,
            bestSeason,
            pace,
            focus,
            dailyBudgetText: `${formatTRY(baseDaily * .85)} - ${formatTRY(baseDaily * 1.35)} / person-day`,
            quickTips: [
                `${idealDays} is a comfortable duration for this route.`,
                `${bestSeason} period would be more comfortable.`,
                `Planning with a ${pace} gives a better experience.`
            ]
        };
    } else {
        idealDays = isBeach || isNature ? "4-6 gün" : isCulture || isFood ? "3-5 gün" : "3-4 gün";
        bestSeason = isBeach ? "Mayıs-Eylül" : isNature ? "Nisan-Haziran ve Eylül-Ekim" : "Mart-Mayıs ve Eylül-Kasım";
        pace = isBeach ? "rahat tempo" : isCulture ? "orta tempo" : isFood ? "lezzet odaklı tempo" : "dengeli tempo";
        focus = isBeach ? "sahil, gün batımı ve kısa keşifler" : isNature ? "manzara, yürüyüş ve açık hava" : isFood ? "yerel lezzetler ve mahalle keşfi" : "ikonik noktalar ve şehir yaşamı";
        
        return {
            idealDays,
            bestSeason,
            pace,
            focus,
            dailyBudgetText: `${formatTRY(baseDaily * .85)} - ${formatTRY(baseDaily * 1.35)} / kişi-gün`,
            quickTips: [
                `${idealDays} bu rota için rahat bir aralık.`,
                `${bestSeason} dönemi daha konforlu olur.`,
                `Planı ${pace} ile kurmak daha iyi deneyim verir.`
            ]
        };
    }
}


function generateItinerary(resultOrDestination, daysOverride = null, styleKeyOverride = null) {
    const destination = resultOrDestination.destination || resultOrDestination;
    const days = clampNumber(daysOverride || resultOrDestination.days || 3, 1, 7);
    const styleKey = styleKeyOverride || resultOrDestination.styleKey || qs("#travelStyle")?.value || "standard";
    const insights = getDestinationInsights(destination);
    const attractions = (destination.hardcodedAttractions || []).map(item => item.title || item.name).filter(Boolean);
    const tags = destination.tags || [];
    const fallbackSpots = [
        `${destination.city} merkez keşfi`,
        `${destination.city} yerel pazarları`,
        `${destination.city} manzara noktaları`,
        `${destination.city} müze ve kültür rotası`,
        `${destination.city} akşam yürüyüşü`
    ];
    const spots = [ ...attractions, ...fallbackSpots ];
    const foodLine = tags.some(tag => normalizeText(tag).includes("gastronomi") || normalizeText(tag).includes("yemek")) ? "yerel lezzet durakları" : "iyi puanlı yerel restoran";
    const tempo = styleKey === "economy" ? "toplu taşıma ve yürüyüş ağırlıklı" : styleKey === "luxury" ? "rezervasyonlu ve konforlu" : insights.pace;
    return Array.from({
        length: days
    }, (_, index) => {
        const a = spots[index % spots.length];
        const b = spots[(index + 1) % spots.length];
        const c = spots[(index + 2) % spots.length];
        return {
            day: index + 1,
            title: index === 0 ? "Varış ve ilk keşif" : index === days - 1 ? "Son keşif ve dönüş hazırlığı" : `${destination.city} odak rotası`,
            morning: index === 0 ? `${a} ile şehre yumuşak başlangıç` : `${a} ve çevresinde sabah rotası`,
            afternoon: `${b}, ${foodLine} ve kısa mola`,
            evening: `${c} çevresinde ${tempo} akşam planı`
        };
    });
}

function itineraryHTML(itinerary, compact = false) {
    if (!itinerary?.length) return "";
    const translated = getTranslatedItinerary(itinerary);
    const labelTitle = state.lang === "tr" ? "Akıllı Plan" : "Smart Plan";
    const labelSubtitle = state.lang === "tr" ? "Günlük rota taslağı" : "Daily itinerary draft";
    const labelDays = state.lang === "tr" ? "gün" : "days";
    const labelMorning = state.lang === "tr" ? "Sabah" : "Morning";
    const labelAfternoon = state.lang === "tr" ? "Öğle" : "Afternoon";
    const labelEvening = state.lang === "tr" ? "Akşam" : "Evening";
    return `\n    <section class="itinerary-card${compact ? " is-compact" : ""}">\n      <div class="itinerary-header">\n        <div>\n          <p class="eyebrow">${labelTitle}</p>\n          <h3>${labelSubtitle}</h3>\n        </div>\n        <span class="summary-pill">${translated.length} ${labelDays}</span>\n      </div>\n      <div class="itinerary-list">\n        ${translated.map(item => `\n          <article class="itinerary-day">\n            <div class="itinerary-day-index">${item.day}</div>\n            <div>\n              <h4>${escapeHtml(item.title)}</h4>\n              <p><strong>${labelMorning}:</strong> ${escapeHtml(item.morning)}</p>\n              <p><strong>${labelAfternoon}:</strong> ${escapeHtml(item.afternoon)}</p>\n              <p><strong>${labelEvening}:</strong> ${escapeHtml(item.evening)}</p>\n            </div>\n          </article>\n        `).join("")}\n      </div>\n    </section>\n  `;
}

const AI_PLANNER_LABELS = {
    tr: {
        style: {
            economy: "Ekonomik",
            standard: "Orta seviye",
            luxury: "Konforlu"
        },
        pace: {
            relaxed: "Rahat",
            balanced: "Dengeli",
            packed: "Dolu dolu"
        },
        interest: {
            mixed: "Karma keşif",
            culture: "Kültür & tarih",
            food: "Yeme-içme",
            nature: "Doğa & manzara"
        }
    },
    en: {
        style: {
            economy: "Economy",
            standard: "Standard",
            luxury: "Comfort"
        },
        pace: {
            relaxed: "Relaxed",
            balanced: "Balanced",
            packed: "Full"
        },
        interest: {
            mixed: "Mixed discovery",
            culture: "Culture & history",
            food: "Food & dining",
            nature: "Nature & scenery"
        }
    }
};

function aiPlannerLabel(group, key) {
    const lang = state.lang === "en" ? "en" : "tr";
    return AI_PLANNER_LABELS[lang]?.[group]?.[key] || key;
}

function populateAiPlannerDestinations() {
    const select = qs("#aiPlannerDestination");
    if (!select) return;
    const currentValue = select.value;
    const destinations = state.destinations.map(getTranslatedDestination);
    select.innerHTML = destinations.map(destination => `<option value="${escapeAttribute(destination.id)}">${escapeHtml(destination.city)}, ${escapeHtml(destination.country)}</option>`).join("");
    if (currentValue && destinations.some(destination => destination.id === currentValue)) {
        select.value = currentValue;
    } else if (destinations[0]) {
        select.value = destinations[0].id;
    }
    if (typeof select.refreshCustomSelect === "function") {
        select.refreshCustomSelect();
    }
}

function estimateAiPlannerBudget(destination, days, styleKey, paceKey, interestKey) {
    const styleFoodFactor = {
        economy: 0.9,
        standard: 1.1,
        luxury: 1.55
    }[styleKey] || 1.1;
    const paceFactor = {
        relaxed: 0.92,
        balanced: 1,
        packed: 1.14
    }[paceKey] || 1;
    const interestFactor = {
        mixed: 1,
        culture: 1.06,
        food: 1.12,
        nature: 0.96
    }[interestKey] || 1;
    const stay = destination.stay?.[styleKey] || destination.stay?.standard || destination.stay?.economy || 0;
    const dailyLocal = (destination.local || 0) * paceFactor;
    const dailyFood = (destination.foodBase || 0) * styleFoodFactor * (interestKey === "food" ? 1.12 : 1);
    const dailyExtra = (destination.extra || 0) * interestFactor;
    const dailyInDestinationCurrency = stay + dailyFood + dailyLocal + dailyExtra;
    const dailyTry = toTry(dailyInDestinationCurrency, destination.currency);
    return {
        dailyTry,
        totalTry: dailyTry * days
    };
}

function renderAiPlannerResult(destination, days, styleKey, paceKey, interestKey) {
    const resultEl = qs("#aiPlannerResult");
    if (!resultEl) return;
    const translated = getTranslatedDestination(destination);
    const insights = getDestinationInsights(destination);
    const itinerary = generateItinerary(destination, days, styleKey);
    const budget = estimateAiPlannerBudget(destination, days, styleKey, paceKey, interestKey);
    const isEn = state.lang === "en";
    const mainTransportNote = isEn ? "Main transportation is not included." : "Ana ulaşım dahil değildir.";
    const askPrompt = isEn
        ? `Create a more detailed ${days}-day ${aiPlannerLabel("style", styleKey).toLowerCase()} itinerary for ${translated.city}. Pace: ${aiPlannerLabel("pace", paceKey)}. Focus: ${aiPlannerLabel("interest", interestKey)}.`
        : `${translated.city} için ${days} günlük ${aiPlannerLabel("style", styleKey).toLowerCase()} bir planı detaylandır. Tempo: ${aiPlannerLabel("pace", paceKey)}. Odak: ${aiPlannerLabel("interest", interestKey)}.`;
    const planIntro = isEn
        ? `${translated.city} is a good fit for ${insights.focus}. This draft gives you a fast first route before detailed booking.`
        : `${translated.city}, ${insights.focus} odağı için iyi bir rota. Bu taslak detaylı rezervasyon öncesi hızlı bir ilk plan verir.`;
    resultEl.classList.remove("empty-state");
    resultEl.innerHTML = `
      <div class="ai-planner-hero">
        <img src="${escapeAttribute(translated.image)}" alt="${escapeAttribute(translated.city)} plan görseli" loading="lazy" decoding="async" />
        <div>
          <p class="eyebrow">${isEn ? "Smart Draft" : "Akıllı Taslak"}</p>
          <h3>${escapeHtml(translated.city)}, ${escapeHtml(translated.country)}</h3>
          <p class="muted">${escapeHtml(planIntro)}</p>
        </div>
      </div>
      <div class="ai-planner-meta">
        <span class="summary-pill">${days} ${isEn ? (days === 1 ? "day" : "days") : "gün"}</span>
        <span class="summary-pill">${escapeHtml(aiPlannerLabel("style", styleKey))}</span>
        <span class="summary-pill">${escapeHtml(aiPlannerLabel("pace", paceKey))}</span>
        <span class="summary-pill">${escapeHtml(aiPlannerLabel("interest", interestKey))}</span>
      </div>
      <div class="summary-strip">
        <span class="summary-pill">${isEn ? "Daily estimate" : "Günlük tahmin"} ${formatTRY(budget.dailyTry)}</span>
        <span class="summary-pill">${isEn ? "Trip estimate" : "Gezi tahmini"} ${formatTRY(budget.totalTry)}</span>
        <span class="summary-pill">${escapeHtml(mainTransportNote)}</span>
      </div>
      ${itineraryHTML(itinerary, true)}
      <div class="ai-planner-actions">
        <button class="primary-btn" type="button" data-calc-destination="${escapeAttribute(destination.id)}">${isEn ? "Calculate full cost" : "Tam maliyeti hesapla"}</button>
        <button class="ghost-btn" type="button" data-ai-plan-prompt="${escapeAttribute(askPrompt)}">${isEn ? "Ask WAYG AI" : "WAYG AI'a detay sor"}</button>
      </div>
    `;
}

function handleAiPlannerSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!state.destinations.length) {
        toast(state.lang === "en" ? "Destinations are still loading." : "Destinasyonlar yükleniyor.", "warning");
        return;
    }
    const data = new FormData(form);
    const destinationId = String(data.get("destination") || qs("#aiPlannerDestination")?.value || "");
    const destination = state.destinations.find(item => item.id === destinationId) || state.destinations[0];
    const days = clampNumber(Number(data.get("days") || 3), 1, 10);
    const styleKey = String(data.get("style") || "standard");
    const paceKey = String(data.get("pace") || "balanced");
    const interestKey = String(data.get("interest") || "mixed");
    renderAiPlannerResult(destination, days, styleKey, paceKey, interestKey);
}

function destinationDeepDiveHTML(destination, styleKey = "standard") {
    const insights = getDestinationInsights(destination);
    const economyDaily = toTry((destination.stay?.economy || destination.stay?.standard || 0) + destination.foodBase + (destination.local || 0) + destination.extra * .7, destination.currency);
    const standardDaily = toTry((destination.stay?.standard || destination.stay?.economy || 0) + destination.foodBase * 1.15 + (destination.local || 0) + destination.extra, destination.currency);
    const luxuryDaily = toTry((destination.stay?.luxury || destination.stay?.standard || 0) + destination.foodBase * 1.6 + (destination.local || 0) * 1.3 + destination.extra * 1.5, destination.currency);
    return `
    <div class="destination-deep-dive">
      <section class="detail-extra-card">
        <h4>${t("Rota Özeti")}</h4>
        <div class="insight-grid">
          <span><strong>${t("İdeal süre")}</strong>${escapeHtml(insights.idealDays)}</span>
          <span><strong>${t("En iyi dönem")}</strong>${escapeHtml(insights.bestSeason)}</span>
          <span><strong>${t("Tempo")}</strong>${escapeHtml(insights.pace)}</span>
          <span><strong>${t("Odak")}</strong>${escapeHtml(insights.focus)}</span>
        </div>
      </section>
      <section class="detail-extra-card">
        <h4>${t("Günlük Bütçe Bandı")}</h4>
        <div class="budget-band-list">
          <div><span>${t("Ekonomik")}</span><strong>${formatTRY(economyDaily)}</strong></div>
          <div><span>${t("Standart")}</span><strong>${formatTRY(standardDaily)}</strong></div>
          <div><span>${t("Konforlu")}</span><strong>${formatTRY(luxuryDaily)}</strong></div>
        </div>
        <p class="muted">${t("Seçili stile göre öneri:")} ${escapeHtml(t(styleConfig[styleKey]?.label || "Standart"))}</p>
      </section>
      <section class="detail-extra-card full-width">
        <h4>${t("Gitmeden Önce")}</h4>
        <div class="prep-tip-row">
          ${insights.quickTips.map(tip => `<span>${escapeHtml(tip)}</span>`).join("")}
        </div>
      </section>
    </div>
  `;
}

function getPersonalizedRecommendationSignals() {
    const tagWeights = new Map();
    const favoriteIds = new Set(state.favorites || []);
    const likedIds = new Set(state.likedDestinationIds || []);
    const favoriteTags = new Set();
    const likedTags = new Set();
    const sourceIds = new Set();

    const addSignals = (ids, weight, tagSet) => {
        ids.forEach(id => {
            const destination = findDestinationById(id);
            if (!destination) return;
            sourceIds.add(destination.id);
            (destination.tags || []).map(tag => normalizeText(tag)).forEach(tag => {
                tagSet.add(tag);
                tagWeights.set(tag, (tagWeights.get(tag) || 0) + weight);
            });
        });
    };

    addSignals(favoriteIds, 4, favoriteTags);
    addSignals(likedIds, 3, likedTags);

    return {
        tagWeights,
        favoriteIds,
        likedIds,
        favoriteTags,
        likedTags,
        sourceIds,
        hasSignals: sourceIds.size > 0
    };
}

function getPersonalizedRecommendationReason(tags, signals) {
    const matchedFavorite = tags.some(tag => signals.favoriteTags.has(tag));
    const matchedLiked = tags.some(tag => signals.likedTags.has(tag));
    if (state.lang === "tr") {
        if (matchedFavorite && matchedLiked) return "Favori ve beğenilerine benziyor";
        if (matchedFavorite) return "Favorilerine benzer etiketler taşıyor";
        if (matchedLiked) return "Beğenilerine benzer etiketler taşıyor";
        return "Seyahat tarzına yakın alternatif";
    }
    if (matchedFavorite && matchedLiked) return "Similar to your favorites and likes";
    if (matchedFavorite) return "Carries similar tags to your favorites";
    if (matchedLiked) return "Carries similar tags to your likes";
    return "Close to your travel style";
}

function renderPersonalizedRecommendations() {
    const container = qs("#personalizedRecommendations");
    if (!container) return;
    const section = container.closest('[aria-labelledby="personalizedTitle"]') || container.closest(".section-band");
    const user = getCurrentUser();
    if (!user || !state.destinations?.length) {
        container.innerHTML = "";
        section?.classList.add("is-hidden");
        return;
    }

    section?.classList.remove("is-hidden");
    const signals = getPersonalizedRecommendationSignals();
    if (!signals.hasSignals) {
        container.innerHTML = `<div class="empty-state">${state.lang === "tr" ? "Yeni rota planları oluşturun ve favorileyin." : "Add favorites or 4+ star reviews to unlock personal route suggestions."}</div>`;
        return;
    }

    const scored = state.destinations.map(destination => {
        const tags = (destination.tags || []).map(tag => normalizeText(tag));
        const tagScore = tags.reduce((total, tag) => total + (signals.tagWeights.get(tag) || 0), 0);
        const affordability = 1 / Math.max(1, toTry((destination.stay?.economy || 0) + destination.foodBase + destination.extra, destination.currency));
        const alreadyChosenPenalty = signals.favoriteIds.has(destination.id) || signals.likedIds.has(destination.id) ? -100 : 0;
        return {
            destination,
            tags,
            tagScore,
            score: tagScore * 100 + affordability * 10000 + alreadyChosenPenalty
        };
    }).sort((a, b) => b.score - a.score);

    const recommendations = scored.filter(item => item.tagScore > 0 && !signals.sourceIds.has(item.destination.id)).slice(0, 3);
    if (recommendations.length < 3) {
        const selected = new Set(recommendations.map(item => item.destination.id));
        scored.forEach(item => {
            if (recommendations.length >= 3) return;
            if (selected.has(item.destination.id) || signals.sourceIds.has(item.destination.id)) return;
            recommendations.push(item);
            selected.add(item.destination.id);
        });
    }

    if (!recommendations.length) {
        container.innerHTML = `<div class="empty-state">${state.lang === "tr" ? "Yeni öneriler için birkaç farklı rotayı favorile veya puanla." : "Favorite or rate a few different routes to refresh recommendations."}</div>`;
        return;
    }

    container.innerHTML = recommendations.map(({destination, tags}) => {
        const d = getTranslatedDestination(destination);
        const insights = getDestinationInsights(d);
        const reason = getPersonalizedRecommendationReason(tags, signals);
        const calcBtnText = state.lang === "tr" ? "Bu rotayı hesapla" : "Calculate this route";
        return `
        <article class="recommendation-card">
          <img src="${escapeAttribute(d.image)}" alt="${escapeAttribute(d.city)} öneri görseli" loading="lazy" decoding="async" />
          <div>
            <span class="recommendation-reason">${escapeHtml(reason)}</span>
            <h3>${escapeHtml(d.city)}, ${escapeHtml(d.country)}</h3>
            <p>${escapeHtml(insights.focus)}</p>
            <div class="summary-strip">
              <span class="summary-pill">${escapeHtml(insights.idealDays)}</span>
              <span class="summary-pill">${escapeHtml(insights.bestSeason)}</span>
            </div>
            <button class="primary-btn" type="button" data-calc-destination="${escapeAttribute(d.id)}">${calcBtnText}</button>
          </div>
        </article>
      `;
    }).join("");
}


function destinationTravelProfile(destination) {
    const tags = (destination.tags || []).map(tag => normalizeText(tag));
    const isDomestic = normalizeText(destination.country).includes("turkiye");
    const isSchengen = [ "fransa", "italya", "almanya", "hollanda", "ispanya", "avusturya", "yunanistan", "portekiz", "cek", "macaristan", "belcika", "danimarka", "isvec", "polonya", "isvicre" ].some(country => normalizeText(destination.country).includes(country));
    const isVisaFree = [ "sirbistan", "bosna", "karadag", "gurcistan", "katar", "fas", "japonya", "guney kore", "arjantin", "brezilya" ].some(country => normalizeText(destination.country).includes(country));
    const isBeach = tags.some(tag => tag.includes("deniz") || tag.includes("plaj") || tag.includes("ada"));
    const isCulture = tags.some(tag => tag.includes("kultur") || tag.includes("tarih") || tag.includes("muze") || tag.includes("sanat"));
    const isNature = tags.some(tag => tag.includes("doga") || tag.includes("manzara") || tag.includes("trekking"));
    const isFood = tags.some(tag => tag.includes("gastronomi") || tag.includes("yemek") || tag.includes("lezzet"));
    const dailyTry = toTry((destination.stay?.economy || destination.stay?.standard || 0) + destination.foodBase + (destination.local || 0) + destination.extra, destination.currency);
    return {
        isDomestic,
        isSchengen,
        isVisaFree,
        isBeach,
        isCulture,
        isNature,
        isFood,
        dailyTry
    };
}

function visaInfoHTML(destination) {
    const profile = destinationTravelProfile(destination);
    const isEn = state.lang === "en";
    let title = isEn ? "Verify visa requirements" : "Vize durumunu kontrol et";
    let body = isEn 
        ? "Before you go, check current passport and visa requirements from official consulate and airline sources." 
        : "Gitmeden önce resmi konsolosluk ve havayolu kaynaklarından güncel pasaport/vize şartlarını kontrol et.";
        
    if (profile.isDomestic) {
        title = isEn ? "Travel with national ID" : "Kimlik ile seyahat";
        body = isEn 
            ? "Since this is a domestic route, a Turkish National ID card is sufficient. Check document name spelling matches your ticket." 
            : "Yurt içi rota olduğu için Türkiye Cumhuriyeti kimliği yeterlidir. Uçuşlarda belge ad-soyad uyumunu kontrol et.";
    } else if (profile.isSchengen) {
        title = isEn ? "Schengen visa required" : "Schengen kontrolü gerekli";
        body = isEn 
            ? "This route may require a Schengen visa or appropriate residence permit / green passport. Plan application before travel." 
            : "Bu rota için Schengen vizesi veya uygun oturum/yeşil pasaport koşulları gerekebilir. Başvuruyu seyahatten önce planla.";
    } else if (profile.isVisaFree) {
        title = isEn ? "Visa-free entry possible" : "Vizesiz olabilir";
        body = isEn 
            ? "Visa-free or short-term entry is usually possible for Turkish passports; verify stay limits and passport validity from official sources." 
            : "Türkiye pasaportu için genellikle vizesiz/kısa süreli giriş mümkün olabilir; kalış süresi ve pasaport türünü resmi kaynaktan doğrula.";
    }
    const headerTitle = isEn ? "Passport / Visa" : "Pasaport / Vize";
    return `\n    <section class="detail-extra-card full-width visa-info-card">\n      <h4>${escapeHtml(headerTitle)}</h4>\n      <strong>${escapeHtml(title)}</strong>\n      <p class="muted">${escapeHtml(body)}</p>\n    </section>\n  `;
}

function seasonAlertHTML(destination) {
    const profile = destinationTravelProfile(destination);
    const selectedDates = getSelectedTripDates();
    const month = selectedDates[0] ? new Date(selectedDates[0]).getMonth() + 1 : (new Date).getMonth() + 1;
    const isEn = state.lang === "en";
    
    let alert = isEn 
        ? "Spring and autumn seasons offer a more comfortable pace for this route." 
        : "Bu rota için bahar ve sonbahar dönemleri daha rahat bir tempo sunar.";
        
    if (profile.isBeach && month >= 6 && month <= 8) {
        alert = isEn 
            ? "Summer is ideal for beach destinations; note that accommodation and transit prices can increase rapidly." 
            : "Yaz dönemi sahil rotası için iyi; konaklama ve ulaşım fiyatları daha hızlı yükselebilir.";
    }
    if (profile.isBeach && (month <= 3 || month >= 11)) {
        alert = isEn 
            ? "It may be off-season for a beach-oriented trip; consider adding nature, gastronomy, and city sightseeing activities." 
            : "Deniz odaklı plan için sezon dışı olabilir; doğa, lezzet ve şehir içi alternatifleri ekle.";
    }
    if (profile.isCulture && month >= 7 && month <= 8) {
        alert = isEn 
            ? "Cultural routes can be crowded and hot in summer; adding early morning hours to your plan would be wise." 
            : "Kültür rotası yazın kalabalık ve sıcak olabilir; sabah erken saatleri plana eklemek iyi olur.";
    }
    if (profile.isNature && (month >= 4 && month <= 6 || month >= 9 && month <= 10)) {
        alert = isEn 
            ? "The selected period seems highly suitable for nature and scenic exploration." 
            : "Doğa ve manzara rotaları için seçilen dönem oldukça uygun görünüyor.";
    }
    const headerTitle = isEn ? "Season Alert" : "Sezon Uyarısı";
    return `\n    <section class="detail-extra-card full-width season-alert-card">\n      <h4>${escapeHtml(headerTitle)}</h4>\n      <p>${escapeHtml(alert)}</p>\n    </section>\n  `;
}

function getVisaBucket(destination) {
    const profile = destinationTravelProfile(destination);
    if (profile.isDomestic) return "domestic";
    if (profile.isSchengen) return "schengen";
    if (profile.isVisaFree) return "visaFree";
    return "other";
}

function makeIcsDate(date) {
    return new Date(date).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function downloadCalendarFile(result) {
    if (!result) {
        toast("Önce bir plan hesaplayın.", "warning");
        return;
    }
    const start = getSelectedTripDates()[0] || result.createdAt || (new Date).toISOString();
    const startDate = new Date(start);
    const itinerary = result.itinerary || generateItinerary(result);
    const events = itinerary.map((item, idx) => {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + idx);
        const end = new Date(date);
        end.setHours(end.getHours() + 8);
        const description = `Sabah: ${item.morning}\\nÖğle: ${item.afternoon}\\nAkşam: ${item.evening}`;
        return [ "BEGIN:VEVENT", `UID:${result.id || makeId()}-${idx}@wayg`, `DTSTAMP:${makeIcsDate(new Date)}`, `DTSTART:${makeIcsDate(date)}`, `DTEND:${makeIcsDate(end)}`, `SUMMARY:WAYG Gün ${item.day}: ${item.title}`, `DESCRIPTION:${description.replace(/\n/g, "\\\\n")}`, `LOCATION:${result.destination.city}, ${result.destination.country}`, "END:VEVENT" ].join("\r\n");
    }).join("\r\n");
    const ics = [ "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//WAYG//Travel Plan//TR", events, "END:VCALENDAR" ].join("\r\n");
    const blob = new Blob([ ics ], {
        type: "text/calendar;charset=utf-8"
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `wayg-${slugify(result.destination.city)}-takvim.ics`;
    link.click();
    URL.revokeObjectURL(link.href);
}

function planNotesKey(result) {
    return `wayg_plan_notes_${result?.destination?.id || "plan"}_${result?.days || 0}_${result?.people || 0}`;
}

function openPlanNotesModal() {
    const result = state.currentResult;
    if (!result) {
        toast("Önce bir plan hesaplayın.", "warning");
        return;
    }
    const key = planNotesKey(result);
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    const modal = qs("#destinationModal");
    const body = qs("#modalBody");
    if (!modal || !body) return;
    body.innerHTML = `\n    <div class="plan-notes-modal">\n      <p class="eyebrow">Gezi Notlari</p>\n      <h2>${escapeHtml(result.destination.city)} plan notlari</h2>\n      <form id="planNotesForm" class="plan-notes-form">\n        <label>Otel / konaklama<input name="hotel" value="${escapeAttribute(saved.hotel || "")}" placeholder="Otel adi, adres veya rezervasyon no" /></label>\n        <label>Ulasim bilgisi<input name="transport" value="${escapeAttribute(saved.transport || "")}" placeholder="Ucus kodu, otobus saati, transfer" /></label>\n        <label>Restoran / linkler<textarea name="links" rows="3" placeholder="Gitmek istedigin yerler">${escapeHtml(saved.links || "")}</textarea></label>\n        <label>Serbest not<textarea name="notes" rows="5" placeholder="Aklina gelen her sey">${escapeHtml(saved.notes || "")}</textarea></label>\n        <div class="community-form-actions">\n          <button class="ghost-btn" type="button" id="modalCancelBtn">Vazgeç</button>\n          <button class="primary-btn" type="submit">Notlari Kaydet</button>\n        </div>\n      </form>\n    </div>\n  `;
    modal.classList.remove("is-hidden");
    qs("#planNotesForm", body)?.addEventListener("submit", event => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(event.currentTarget).entries());
        localStorage.setItem(key, JSON.stringify(data));
        modal.classList.add("is-hidden");
        toast("Gezi notlari kaydedildi.", "success");
    });
}

function openPriceAlertModal() {
    const result = state.currentResult;
    if (!result) {
        toast("Önce bir plan hesaplayın.", "warning");
        return;
    }
    const key = `wayg_price_alerts`;
    const alerts = JSON.parse(localStorage.getItem(key) || "[]");
    const modal = qs("#destinationModal");
    const body = qs("#modalBody");
    if (!modal || !body) return;
    body.innerHTML = `\n    <div class="price-alert-modal">\n      <p class="eyebrow">Fiyat Alarmi</p>\n      <h2>${escapeHtml(result.destination.city)} hedef butce</h2>\n      <form id="priceAlertForm" class="price-alert-form">\n        <label>Hedef toplam butce\n          <input name="target" type="number" min="1" value="${Math.round(result.total * .9)}" />\n        </label>\n        <p class="muted">Bu prototip alarmi tarayicinda saklar. Gercek bildirim icin ileride e-posta/automation baglanabilir.</p>\n        <button class="primary-btn" type="submit">Alarm Kur</button>\n      </form>\n      <div class="price-alert-list">\n        ${alerts.slice(-4).reverse().map(alert => `<div><strong>${escapeHtml(alert.city)}</strong><span>${formatTRY(alert.target)}</span></div>`).join("")}\n      </div>\n    </div>\n  `;
    modal.classList.remove("is-hidden");
    qs("#priceAlertForm", body)?.addEventListener("submit", event => {
        event.preventDefault();
        const target = Number(new FormData(event.currentTarget).get("target"));
        alerts.push({
            id: makeId(),
            city: result.destination.city,
            destinationId: result.destination.id,
            currentTotal: Math.round(result.total),
            target: target,
            createdAt: (new Date).toISOString()
        });
        localStorage.setItem(key, JSON.stringify(alerts));
        modal.classList.add("is-hidden");
        toast("Fiyat alarmi kaydedildi.", "success");
    });
}

function renderAchievementBadges() {
    const planCount = Number(localStorage.getItem("wayg_saved_plan_count") || 0);
    const alertCount = JSON.parse(localStorage.getItem("wayg_price_alerts") || "[]").length;
    const favCount = state.favorites?.length || 0;
    const badges = [ {
        label: t("Rota Kurucu"),
        unlocked: planCount >= 1,
        detail: t("Ilk planini kaydet")
    }, {
        label: t("Favori Avcisi"),
        unlocked: favCount >= 3,
        detail: t("3 favori rota sec")
    }, {
        label: t("Fiyat Takipcisi"),
        unlocked: alertCount >= 1,
        detail: t("Bir fiyat alarmi kur")
    }, {
        label: t("Plan Ustasi"),
        unlocked: planCount >= 3,
        detail: t("3 plan kaydet")
    } ];
    return `
    <section class="achievement-panel">
      <div>
        <p class="eyebrow">${t("Rozetler")}</p>
        <h2>${t("Profil ilerlemesi")}</h2>
      </div>
      <div class="achievement-grid">
        ${badges.map(badge => `<span class="achievement-badge${badge.unlocked ? " is-unlocked" : ""}"><strong>${escapeHtml(badge.label)}</strong><small>${escapeHtml(badge.detail)}</small></span>`).join("")}
      </div>
    </section>
  `;
}

function scoreDestinationForQuiz(destination, answers) {
    const profile = destinationTravelProfile(destination);
    let score = 0;
    const interest = answers.get("interest");
    if (interest === "culture" && profile.isCulture) score += 5;
    if (interest === "nature" && profile.isNature) score += 5;
    if (interest === "food" && profile.isFood) score += 5;
    if (interest === "beach" && profile.isBeach) score += 5;
    if (answers.get("visa") === "easy" && (profile.isDomestic || profile.isVisaFree)) score += 4;
    if (answers.get("visa") === "any" && !profile.isDomestic) score += 1;
    const budget = answers.get("budget");
    if (budget === "low" && profile.dailyTry < 2800) score += 4;
    if (budget === "mid" && profile.dailyTry >= 2200 && profile.dailyTry < 5200) score += 4;
    if (budget === "high" && profile.dailyTry >= 4200) score += 3;
    const pace = answers.get("pace");
    if (pace === "slow" && (profile.isBeach || profile.isNature)) score += 2;
    if (pace === "active" && (profile.isCulture || profile.isNature)) score += 2;
    if (answers.get("season") === "summer" && profile.isBeach) score += 2;
    if (answers.get("season") === "spring" && (profile.isCulture || profile.isNature)) score += 2;
    return score;
}

function openTripMatchModal() {
    const modal = qs("#destinationModal");
    const body = qs("#modalBody");
    if (!modal || !body) return;
    
    const labelTitle = state.lang === "tr" ? "Mini Test" : "Mini Quiz";
    const labelHeading = state.lang === "tr" ? "Bana uygun şehir bul" : "Find a city for me";
    const labelInterest = state.lang === "tr" ? "İlgi alanı" : "Interest";
    const labelInterestCulture = state.lang === "tr" ? "Kültür / tarih" : "Culture / History";
    const labelInterestNature = state.lang === "tr" ? "Doğa / manzara" : "Nature / Scenery";
    const labelInterestFood = state.lang === "tr" ? "Yeme-içme" : "Food & Dining";
    const labelInterestBeach = state.lang === "tr" ? "Deniz / sahil" : "Beach & Coast";
    
    const labelBudget = state.lang === "tr" ? "Bütçe" : "Budget";
    const labelBudgetLow = state.lang === "tr" ? "Ekonomik" : "Economy";
    const labelBudgetMid = state.lang === "tr" ? "Dengeli" : "Balanced";
    const labelBudgetHigh = state.lang === "tr" ? "Konforlu" : "Comfort/Luxury";
    
    const labelPace = state.lang === "tr" ? "Tempo" : "Pace";
    const labelPaceSlow = state.lang === "tr" ? "Rahat" : "Relaxed";
    const labelPaceActive = state.lang === "tr" ? "Aktif" : "Active";
    
    const labelVisa = state.lang === "tr" ? "Vize tercihi" : "Visa preference";
    const labelVisaEasy = state.lang === "tr" ? "Kolay / vizesiz / yurt içi" : "Easy / Visa-Free / Domestic";
    const labelVisaAny = state.lang === "tr" ? "Fark etmez" : "No preference";
    
    const labelSeason = state.lang === "tr" ? "Mevsim" : "Season";
    const labelSeasonSpring = state.lang === "tr" ? "Bahar" : "Spring";
    const labelSeasonSummer = state.lang === "tr" ? "Yaz" : "Summer";
    const labelSeasonWinter = state.lang === "tr" ? "Kış" : "Winter";
    
    const labelBtn = state.lang === "tr" ? "Önerileri Göster" : "Show Recommendations";
    const calcBtnText = state.lang === "tr" ? "Bu rotayı hesapla" : "Calculate this route";

    body.innerHTML = `
    <div class="trip-match-modal">
      <p class="eyebrow">${labelTitle}</p>
      <h2>${labelHeading}</h2>
      <form id="tripMatchForm" class="trip-match-form">
        <label>${labelInterest}
          <select name="interest">
            <option value="culture">${labelInterestCulture}</option>
            <option value="nature">${labelInterestNature}</option>
            <option value="food">${labelInterestFood}</option>
            <option value="beach">${labelInterestBeach}</option>
          </select>
        </label>
        <label>${labelBudget}
          <select name="budget">
            <option value="low">${labelBudgetLow}</option>
            <option value="mid">${labelBudgetMid}</option>
            <option value="high">${labelBudgetHigh}</option>
          </select>
        </label>
        <label>${labelPace}
          <select name="pace">
            <option value="slow">${labelPaceSlow}</option>
            <option value="active">${labelPaceActive}</option>
          </select>
        </label>
        <label>${labelVisa}
          <select name="visa">
            <option value="easy">${labelVisaEasy}</option>
            <option value="any">${labelVisaAny}</option>
          </select>
        </label>
        <label>${labelSeason}
          <select name="season">
            <option value="spring">${labelSeasonSpring}</option>
            <option value="summer">${labelSeasonSummer}</option>
            <option value="winter">${labelSeasonWinter}</option>
          </select>
        </label>
        <button class="primary-btn" type="submit">${labelBtn}</button>
      </form>
      <div id="tripMatchResults" class="trip-match-results"></div>
    </div>
  `;
    modal.classList.remove("is-hidden");
    qs("#tripMatchForm", body)?.addEventListener("submit", event => {
        event.preventDefault();
        const answers = new FormData(event.currentTarget);
        const matches = state.destinations.map(destination => ({
            destination: getTranslatedDestination(destination),
            score: scoreDestinationForQuiz(destination, answers)
        })).sort((a, b) => b.score - a.score).slice(0, 3);
        qs("#tripMatchResults", body).innerHTML = matches.map(({destination}) => {
            const insights = getDestinationInsights(destination);
            return `
          <article class="trip-match-result">
            <img src="${escapeAttribute(destination.image)}" alt="${escapeAttribute(destination.city)}" loading="lazy" decoding="async" />
            <div>
              <h3>${escapeHtml(destination.city)}, ${escapeHtml(destination.country)}</h3>
              <p>${escapeHtml(insights.focus)}</p>
              <div class="summary-strip">
                <span class="summary-pill">${escapeHtml(insights.idealDays)}</span>
                <span class="summary-pill">${escapeHtml(insights.bestSeason)}</span>
              </div>
              <button class="primary-btn" type="button" data-calc-destination="${escapeAttribute(destination.id)}">${calcBtnText}</button>
            </div>
          </article>
        `;
        }).join("");
    });
}

function getRestaurantPriceSnapshot(destination) {
    if (!destination) return null;
    return state.restaurantPriceSnapshots[destination.id] || state.restaurantPriceSnapshots[slugify(`${destination.city}-${destination.country}`)] || null;
}

function foodBudgetKeyForStyle(travelStyle) {
    if (travelStyle === "economy" || travelStyle === "economic") return "budget";
    if (travelStyle === "luxury" || travelStyle === "premium") return "luxury";
    return "mid";
}

function googleFoodCalibration(avgPriceLevel, confidence) {
    if (!Number.isFinite(avgPriceLevel)) return 1;
    let adjustment = 0;
    if (avgPriceLevel <= 1.5) adjustment = -.06;
    else if (avgPriceLevel <= 2.5) adjustment = 0;
    else if (avgPriceLevel <= 3.3) adjustment = .06;
    else adjustment = .1;
    const confidenceScale = confidence >= .65 ? 1 : confidence >= .4 ? .5 : .25;
    return 1 + adjustment * confidenceScale;
}

function calculateFoodBudget(city, travelStyle) {
    const destination = typeof city === "object"
        ? city
        : state.destinations.find(item => normalizeText(item.city) === normalizeText(city) || item.id === city);
    const fallbackDestination = destination || {
        id: slugify(String(city || "unknown-city")),
        city: String(city || ""),
        country: "",
        currency: "TRY",
        foodBase: 0,
        foodBudget: normalizeFoodBudget(null, 0, "TRY")
    };
    const snapshot = getRestaurantPriceSnapshot(fallbackDestination);
    const key = foodBudgetKeyForStyle(travelStyle);
    const manual = fallbackDestination.foodBudget || normalizeFoodBudget(null, fallbackDestination.foodBase, fallbackDestination.currency);
    let selectedFoodBudget = Number(manual[key] || manual.mid || fallbackDestination.foodBase || 0);
    let source = manual.source || "manual";
    let confidence = Number(manual.confidence || .35);

    if (!selectedFoodBudget && snapshot?.restaurantPriceLevelAvg) {
        const baseByLevel = snapshot.restaurantPriceLevelAvg <= 1.5 ? 550 : snapshot.restaurantPriceLevelAvg <= 2.5 ? 850 : snapshot.restaurantPriceLevelAvg <= 3.3 ? 1250 : 1700;
        selectedFoodBudget = fallbackDestination.currency === "TRY" ? baseByLevel : baseByLevel / (rates[fallbackDestination.currency]?.rate || 1);
        source = "google-places-temporary";
        confidence = Math.min(Number(snapshot.confidence || .25), .45);
    }

    if (!selectedFoodBudget) {
        selectedFoodBudget = Number(fallbackDestination.dailyFoodCost || fallbackDestination.foodBase || 0);
        source = "dailyFoodCost-fallback";
        confidence = Math.min(confidence, .25);
    }

    const googleConfidence = Number(snapshot?.confidence || 0);
    const calibratedDaily = selectedFoodBudget * googleFoodCalibration(Number(snapshot?.restaurantPriceLevelAvg), googleConfidence);
    const rangeFactor = googleConfidence >= .65 ? {
        min: .9,
        max: 1.15
    } : {
        min: .8,
        max: 1.25
    };
    return {
        selectedFoodBudget,
        calibratedDaily,
        min: Math.round(calibratedDaily * rangeFactor.min),
        max: Math.round(calibratedDaily * rangeFactor.max),
        currency: manual.currency || fallbackDestination.currency || "TRY",
        source,
        confidence: Math.max(confidence, googleConfidence || 0),
        google: snapshot ? {
            restaurantPriceLevelAvg: Number(snapshot.restaurantPriceLevelAvg || 0),
            sampleCount: Number(snapshot.sampleCount || 0),
            pricedSampleCount: Number(snapshot.pricedSampleCount || 0),
            confidence: googleConfidence,
            updatedAt: snapshot.googleUpdatedAt || snapshot.updatedAt || null,
            source: snapshot.source || "Google Places"
        } : null
    };
}


async function calculateTrip(options) {
    const destination = state.destinations.find(item => item.id === options.destinationId) || state.destinations[0];
    const days = clampNumber(options.days, 1, 45);
    const nights = Math.max(days - 1, 1);
    const people = clampNumber(options.people, 1, 12);
    const style = styleConfig[options.style] || styleConfig.standard;
    const transportKey = getAvailableTransport(destination, options.transport);
    let transportBase = getRouteTransportPrice(options.originCity, destination.id, transportKey) || destination.transport[transportKey] || 0;
    let stayDaily = destination.stay[options.style] ?? destination.stay.standard ?? destination.stay.economy ?? 0;
    let stayCurrency = destination.currency;
    const foodBudget = calculateFoodBudget(destination, options.style);
    let foodDailyRaw = foodBudget.calibratedDaily;
    let localDailyRaw = destination.local || destination.foodBase * .3;
    let foodCurrency = foodBudget.currency || destination.currency;
    let localCurrency = destination.currency;
    if (options.live) {
        if (transportKey === "plane" && options.departureDate) {
            const originCode = AIRPORT_MAP[options.originCity] || "IST";
            const liveFlight = await fetchSerpFlights(originCode, destination.airportCode, options.departureDate);
            if (liveFlight) transportBase = liveFlight;
        }
        if (options.departureDate) {
            const checkIn = options.departureDate;
            const checkOutDate = new Date(checkIn);
            checkOutDate.setDate(checkOutDate.getDate() + days);
            const checkOut = checkOutDate.toISOString().split("T")[0];
            const liveHotelAvg = await fetchSerpHotels(destination.city, checkIn, checkOut);
            if (liveHotelAvg) {
                stayDaily = liveHotelAvg / nights / people;
                stayCurrency = "TRY";
            }
        }
    }
    const tripTypeMultiplier = options.tripType === "oneWay" ? 1 : 2;
    const transportMultiplier = getRouteTransportPrice(options.originCity, destination.id, transportKey) ? 1 : style.transportMultiplier;
    const transportTotal = transportBase * people * transportMultiplier * tripTypeMultiplier;
    const stayTotal = toTry(stayDaily * nights * people, stayCurrency);
    const foodTotal = toTry(foodDailyRaw * days * people, foodCurrency);
    const foodRangeTotal = {
        min: toTry(foodBudget.min * days * people, foodCurrency),
        max: toTry(foodBudget.max * days * people, foodCurrency)
    };
    const localTotal = toTry(localDailyRaw * style.localMultiplier * days * people, localCurrency);
    const extraTotal = toTry(destination.extra * style.extraMultiplier * days * people, destination.currency);
    const total = transportTotal + stayTotal + foodTotal + localTotal + extraTotal;
    const itinerary = generateItinerary({
        destination,
        days,
        styleKey: options.style
    });
    return {
        id: makeId(),
        createdAt: (new Date).toISOString(),
        originCity: options.originCity || "İstanbul",
        destination: destination,
        transport: transportKey,
        styleKey: options.style,
        styleLabel: style.label,
        days: days,
        nights: nights,
        people: people,
        total: total,
        perPerson: total / people,
        foodBudget: foodBudget,
        foodRangeTotal: foodRangeTotal,
        itinerary: itinerary,
        breakdown: [ {
            key: "transport",
            label: "Ulaşım",
            value: transportTotal
        }, {
            key: "stay",
            label: "Konaklama",
            value: stayTotal
        }, {
            key: "food",
            label: "Yeme-içme",
            value: foodTotal
        }, {
            key: "local",
            label: "Şehir içi",
            value: localTotal
        }, {
            key: "extra",
            label: "Ekstra",
            value: extraTotal
        } ]
    };
}

function renderResult(result, displayCurrency = "TRY") {
    const panel = qs("#resultPanel");
    const actionBar = qs("#resultActionBar");
    if (!result) {
        panel.innerHTML = "";
        if (actionBar) actionBar.style.display = "none";
        return;
    }
    if (actionBar) actionBar.style.display = "";
    const tryRate = rates[displayCurrency]?.rate || 1;
    const convert = tryAmount => tryAmount / tryRate;
    const fmt = tryAmount => formatCurrency(convert(tryAmount), displayCurrency);
    const maxValue = Math.max(...result.breakdown.map(item => item.value), 1);
    const transportLabel = getTransportLabel(result.transport);
    const currencyLabel = displayCurrency !== "TRY" ? `<span class="currency-badge">${displayCurrency}</span>` : "";
    const foodBudget = result.foodBudget;
    const foodRangeHtml = foodBudget ? `\n      <span class="summary-pill">${t("Günlük yeme-içme tahmini")} ${fmt(toTry(foodBudget.min, foodBudget.currency))} - ${fmt(toTry(foodBudget.max, foodBudget.currency))}</span>` : "";
    const foodNoteHtml = foodBudget ? `\n    <p class="muted" style="margin-top:10px;">${t("Bu tahmin, şehir ortalamaları ve Google restoran fiyat seviyesi verileriyle yaklaşık olarak hesaplanmıştır.")}</p>` : "";
    panel.innerHTML = `\n    <div class="result-total">\n      <div>\n        <p class="eyebrow">${t("Sonuç")} ${currencyLabel}</p>\n        <h2>${escapeHtml(result.originCity)} → ${escapeHtml(result.destination.city)}</h2>\n        <p class="muted">${result.days} ${t("gün")}, ${result.people} ${t("kişi")}, ${t(result.styleLabel)}, ${t(transportLabel)}</p>\n      </div>\n      <strong class="result-total-amount" data-target="${Math.round(convert(result.total))}">${fmt(result.total)}</strong>\n    </div>\n    <div class="breakdown">\n      ${result.breakdown.map(item => {
        const width = Math.max(7, Math.round(item.value / maxValue * 100));
        return `\n            <div class="breakdown-row">\n              <span>${t(item.label)}</span>\n              <div class="bar" aria-hidden="true"><span style="width: 0%" data-width="${width}"></span></div>\n              <strong>${fmt(item.value)}</strong>\n            </div>\n          `;
    }).join("")}\n    </div>\n    <div class="summary-strip" style="margin-top:18px">\n      <span class="summary-pill">${t("Kişi başı")} ${fmt(result.perPerson)}</span>\n      <span class="summary-pill">${result.nights} ${t("gece konaklama")}</span>\n    </div>\n    ${itineraryHTML(result.itinerary || generateItinerary(result), true)}\n  `;
    if (foodBudget) {
        const summaryStrip = panel.querySelector(".summary-strip");
        if (summaryStrip) summaryStrip.insertAdjacentHTML("beforeend", foodRangeHtml);
        if (summaryStrip) summaryStrip.insertAdjacentHTML("afterend", foodNoteHtml);
    }
    requestAnimationFrame(() => {
        panel.querySelectorAll(".bar span[data-width]").forEach(bar => {
            const w = bar.dataset.width;
            requestAnimationFrame(() => {
                bar.style.width = w + "%";
            });
        });
        const amountEl = panel.querySelector(".result-total-amount");
        if (amountEl) animateCounter(amountEl, 0, Number(amountEl.dataset.target), displayCurrency);
    });
    updateCompareBtnState(result);
    const saveBtn = qs("#saveCurrentPlanBtn");
    if (saveBtn) {
        saveBtn.textContent = "💾 Planı Kaydet";
        saveBtn.disabled = false;
    }
}

function animateCounter(el, start, end, currency) {
    const duration = 900;
    const startTime = performance.now();
    const fmt = v => formatCurrency(v, currency);
    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = fmt(Math.round(start + (end - start) * eased));
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

function populateDestinationSelect() {
    const select = qs("#destinationSelect");
    if (!select) return;
    const currentVal = select.value;
    select.innerHTML = state.destinations.map(destination => {
        const d = getTranslatedDestination(destination);
        return `<option value="${escapeAttribute(d.id)}">${escapeHtml(d.city)}, ${escapeHtml(d.country)}</option>`;
    }).join("");
    if (currentVal) {
        select.value = currentVal;
    }
    if (select.value) {
        updateTransportOptions(select.value);
    }
}

function populateOriginSelect() {
    const select = qs("#originCity");
    if (!select) return;
    const currentValue = select.value;
    const placeholderText = state.lang === "tr" ? "Başlangıç noktası" : "Starting city";
    select.innerHTML = `<option value="">${placeholderText}</option>` + originCities.map(city => {
        const transCity = state.lang === "tr" ? city : (city === "İstanbul" ? "Istanbul" : city === "İzmir" ? "Izmir" : city);
        return `<option value="${escapeAttribute(city)}">${escapeHtml(transCity)}</option>`;
    }).join("");
    if (currentValue && originCities.includes(currentValue)) {
        select.value = currentValue;
    }
}

function populateAssistantCities() {
    const list = qs("#aiCityOptions");
    if (!list) return;
    list.innerHTML = "";
}

function handleAssistantCityInput(event) {
    const list = qs("#aiCityOptions");
    if (!list) return;
    const query = normalizeText(event.target.value);
    if (query.length < 3) {
        list.innerHTML = "";
        return;
    }
    const matches = state.destinations.filter(destination => {
        const haystack = normalizeText(`${destination.city} ${destination.country}`);
        return haystack.includes(query);
    }).slice(0, 8);
    list.innerHTML = matches.map(destination => `<option value="${escapeAttribute(destination.city)}">${escapeHtml(destination.city)}, ${escapeHtml(destination.country)}</option>`).join("");
}

function updateTransportOptions(destinationId) {
    const destination = state.destinations.find(d => d.id === destinationId);
    const transportSelect = qs("#transportType");
    if (!destination || !transportSelect) return;
    const currentVal = transportSelect.value;
    transportSelect.innerHTML = "";
    if (destination.transport.plane > 0) {
        transportSelect.innerHTML += `<option value="plane">${state.lang === "tr" ? "Uçak" : "Flight"}</option>`;
    }
    if (destination.transport.bus > 0) {
        transportSelect.innerHTML += `<option value="bus">${state.lang === "tr" ? "Otobüs" : "Bus"}</option>`;
    }
    if (destination.transport.train > 0) {
        transportSelect.innerHTML += `<option value="train">${state.lang === "tr" ? "Tren" : "Train"}</option>`;
    }
    if (destination.transport[currentVal] > 0) {
        transportSelect.value = currentVal;
    } else {
        transportSelect.value = transportSelect.options[0]?.value || "plane";
    }
}

function renderFeaturedDestinations() {
    qs("#featuredDestinations").innerHTML = state.destinations.slice(0, 3).map(destination => destinationCard(destination)).join("");
    updateDestinationCardRatings();
    renderPersonalizedRecommendations();
}

function renderDestinations() {
    const query = normalizeText(qs("#destinationSearch").value);
    const currency = qs("#currencyFilter").value;
    const visa = qs("#visaFilter")?.value || "all";
    const filtered = state.destinations.filter(destination => {
        const haystack = normalizeText(`${destination.city} ${destination.country} ${destination.summary} ${destination.tags.join(" ")}`);
        const queryMatch = !query || haystack.includes(query);
        const currencyMatch = currency === "all" || destination.currency === currency;
        const visaMatch = visa === "all" || getVisaBucket(destination) === visa;
        return queryMatch && currencyMatch && visaMatch;
    });
    qs("#destinationsGrid").innerHTML = filtered.map(destination => destinationCard(destination)).join("") || `<div class="empty-state">Bu filtrelere uygun destinasyon bulunamadı.</div>`;
    updateDestinationCardRatings();
}

const GALLERY_IMAGES = {
    "paris-fransa": [ "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80", "https://images.unsplash.com/photo-1499856871958-5b9357976b82?w=600&q=80", "https://images.unsplash.com/photo-1431274172761-fca41d930114?w=600&q=80" ],
    "tokyo-japonya": [ "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80", "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=600&q=80", "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=600&q=80" ],
    "roma-italya": [ "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80", "https://images.unsplash.com/photo-1525874684015-58379d421a52?w=600&q=80", "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=600&q=80" ],
    "londra-ingiltere": [ "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80", "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=600&q=80", "https://images.unsplash.com/photo-1543832923-44667a44c804?w=600&q=80" ],
    "barselona-ispanya": [ "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&q=80", "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=600&q=80", "https://images.unsplash.com/photo-1464790719320-516ecd75af6c?w=600&q=80" ],
    "istanbul-turkiye": [ "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&q=80", "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=600&q=80", "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&q=80" ],
    "dubai-bae": [ "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80", "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600&q=80", "https://images.unsplash.com/photo-1547424271-3df8a4c3a24a?w=600&q=80" ],
    "amsterdam-hollanda": [ "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=600&q=80", "https://images.unsplash.com/photo-1576924542622-772281b13db0?w=600&q=80", "https://images.unsplash.com/photo-1588587885489-2e29b15a36cc?w=600&q=80" ]
};

function destinationCard(destination, costResult = null, displayCurrency = "TRY") {
    const d = getTranslatedDestination(destination);
    const isFav = isFavorite(d.id);
    let costLine = "";
    if (costResult) {
        const convertedCost = displayCurrency === "TRY" ? costResult.total : costResult.total / (rates[displayCurrency]?.rate || 1);
        const labelText = state.lang === "tr" ? "Tahmini toplam" : "Estimated total";
        costLine = `<p class="destination-meta">${labelText}: <strong>${formatCurrency(convertedCost, displayCurrency)}</strong></p>`;
    }
    const galleryImgs = GALLERY_IMAGES[d.id] || [];
    const allImgs = [ d.image, ...galleryImgs ];
    const galleryDotsHtml = allImgs.length > 1 ? `<div class="gallery-dots">${allImgs.map((_, i) => `<span class="gallery-dot${i === 0 ? " is-active" : ""}"></span>`).join("")}</div>` : "";
    const galleryBadge = allImgs.length > 1 ? `<span class="gallery-badge">📷 ${allImgs.length}</span>` : "";
    const trackingText = state.lang === "tr" ? "ile günlük gider takibi" : "daily cost tracking";
    const detailBtnText = state.lang === "tr" ? "Detay" : "Details";
    const favBtnText = isFav ? (state.lang === "tr" ? "Favoriden Çıkar" : "Remove Fav") : (state.lang === "tr" ? "Favori" : "Favorite");
    const calcBtnText = state.lang === "tr" ? "Hesapla" : "Calculate";
    return `\n    <article class="destination-card" data-gallery-id="${escapeAttribute(d.id)}">\n      <div class="card-gallery" data-gallery-dest="${escapeAttribute(d.id)}">\n        ${allImgs.map((src, i) => `<img src="${escapeAttribute(src)}" alt="${escapeAttribute(d.city)} fotoğraf ${i + 1}" class="gallery-img${i === 0 ? " is-active" : ""}" loading="lazy" />`).join("")}\n        ${galleryDotsHtml}\n        ${galleryBadge}\n      </div>\n      <div class="destination-body">\n        <div>\n          <div class="destination-title-row">\n            <h3>${escapeHtml(d.city)}, ${escapeHtml(d.country)}</h3>\n            <span class="destination-rating-chip is-loading" data-card-rating="${escapeAttribute(d.id)}" aria-label="Ortalama puan"></span>\n          </div>\n          <p class="destination-meta">${escapeHtml(d.currency)} ${trackingText}</p>\n        </div>\n        <p class="muted">${escapeHtml(d.summary)}</p>\n        ${costLine}\n        <div class="tag-row">\n          ${d.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}\n        </div>\n        <div class="card-actions">\n          <button class="ghost-btn" type="button" data-detail="${escapeAttribute(d.id)}">${detailBtnText}</button>\n          <button class="ghost-btn" type="button" data-favorite="${escapeAttribute(d.id)}">${favBtnText}</button>\n          <button class="primary-btn" type="button" data-calc-destination="${escapeAttribute(d.id)}">${calcBtnText}</button>\n        </div>\n      </div>\n    </article>\n  `;
}

async function updateDestinationCardRatings() {
    const badges = qsa("[data-card-rating]");
    const ids = [ ...new Set(badges.map(badge => badge.dataset.cardRating).filter(Boolean)) ];
    await Promise.all(ids.map(async id => {
        if (!state.ratingCache[id]) {
            state.ratingCache[id] = await getAverageRating(id);
        }
        const rating = state.ratingCache[id];
        badges.filter(badge => badge.dataset.cardRating === id).forEach(badge => {
            badge.classList.remove("is-loading");
            if (!rating?.avg) {
                badge.classList.add("is-empty");
                badge.textContent = "";
                return;
            }
            badge.classList.remove("is-empty");
            badge.title = `${rating.avg} ortalama puan (${rating.count} yorum)`;
            badge.innerHTML = `<span class="rating-star">★</span><strong>${escapeHtml(rating.avg)}</strong>`;
        });
    }));
}

document.addEventListener("click", e => {
    const exploreCityBtn = e.target.closest("[data-explore-city]");
    if (exploreCityBtn) {
        selectExploreCity(exploreCityBtn.dataset.exploreCity);
        return;
    }
    if (!e.target.closest("#exploreCityInput") && !e.target.closest("#exploreCitySuggestions")) {
        qs("#exploreCitySuggestions")?.classList.add("is-hidden");
    }
    const categoryBtn = e.target.closest("[data-topic-category]");
    if (categoryBtn) {
        const form = categoryBtn.closest("form");
        const input = form?.querySelector("input[name='category']");
        if (input) input.value = categoryBtn.dataset.topicCategory;
        qsa("[data-topic-category]", form).forEach(btn => {
            const isActive = btn === categoryBtn;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-checked", String(isActive));
        });
        return;
    }
    const dot = e.target.closest(".gallery-dot");
    if (!dot) return;
    const gallery = dot.closest(".card-gallery");
    if (!gallery) return;
    const dots = gallery.querySelectorAll(".gallery-dot");
    const imgs = gallery.querySelectorAll(".gallery-img");
    const idx = Array.from(dots).indexOf(dot);
    dots.forEach(d => d.classList.remove("is-active"));
    imgs.forEach(img => img.classList.remove("is-active"));
    dot.classList.add("is-active");
    imgs[idx]?.classList.add("is-active");
});

document.addEventListener("mouseover", e => {
    const gallery = e.target.closest(".card-gallery");
    if (!gallery || gallery._galleryTimer) return;
    const imgs = gallery.querySelectorAll(".gallery-img");
    const dots = gallery.querySelectorAll(".gallery-dot");
    if (imgs.length <= 1) return;
    let cur = 0;
    gallery._galleryTimer = setInterval(() => {
        imgs[cur].classList.remove("is-active");
        dots[cur]?.classList.remove("is-active");
        cur = (cur + 1) % imgs.length;
        imgs[cur].classList.add("is-active");
        dots[cur]?.classList.add("is-active");
    }, 1600);
});

document.addEventListener("mouseout", e => {
    const gallery = e.target.closest(".card-gallery");
    if (!gallery) return;
    if (!e.relatedTarget || !gallery.contains(e.relatedTarget)) {
        clearInterval(gallery._galleryTimer);
        gallery._galleryTimer = null;
        const imgs = gallery.querySelectorAll(".gallery-img");
        const dots = gallery.querySelectorAll(".gallery-dot");
        imgs.forEach(img => img.classList.remove("is-active"));
        dots.forEach(d => d.classList.remove("is-active"));
        imgs[0]?.classList.add("is-active");
        dots[0]?.classList.add("is-active");
    }
});

function findDestinationById(id) {
    const normalizedId = normalizeText(id);
    return state.destinations.find(item => {
        const generatedId = slugify(`${item.city}-${item.country}`);
        return item.id === id || generatedId === id || normalizeText(item.city) === normalizedId;
    });
}

async function renderDestinationDetail(id) {
    state.activeDestinationId = id;
    state.activeTopicId = null;
    const container = qs("#modalBody");
    if (!container) return;
    const destination = findDestinationById(id);
    if (!destination) {
        container.innerHTML = `\n      <div class="empty-state">\n        ${t("Bu şehir detayı bulunamadı. Lütfen destinasyon listesinden tekrar deneyin.")}\n      </div>\n    `;
        return;
    }
    container.innerHTML = `<div class="loading-shimmer" style="height: 300px; border-radius: var(--radius-md);"></div>`;
    const d = getTranslatedDestination(destination);
    let events = d.hardcodedEvents || [];
    let attractions = d.hardcodedAttractions || [];
    let tips = d.hardcodedTips || "";
    const coords = DESTINATION_COORDS[d.id];
    const [reviews, weatherData, globalRating] = await Promise.all([ loadReviews(d.id), coords ? fetchWeather(coords[0], coords[1], d.city) : Promise.resolve(null), getAverageRating(d.id) ]);
    const styleKey = qs("#travelStyle")?.value || "standard";
    const detailEnhancements = destinationDeepDiveHTML(d, styleKey) + visaInfoHTML(d) + seasonAlertHTML(d);
    const modalItinerary = itineraryHTML(generateItinerary(d, 3, styleKey));
    container.innerHTML = `\n    <div class="detail-layout">\n      <div class="detail-main">\n        <img src="${escapeAttribute(d.image)}" alt="${escapeAttribute(d.city)} detay görseli" />\n        <div class="detail-info">\n          <div style="display:flex; justify-content:space-between; align-items:flex-start;">\n            <div>\n              <p class="eyebrow">${t("Destinasyon Detayı")}</p>\n              <h2>${escapeHtml(d.city)}, ${escapeHtml(d.country)}</h2>\n            </div>\n            ${globalRating.avg ? `\n              <div class="detail-rating-badge">\n                <span class="stars">⭐ ${globalRating.avg}</span>\n                <span class="count">${globalRating.count} ${state.lang === "tr" ? "yorum" : (globalRating.count === 1 ? "review" : "reviews")}</span>\n              </div>\n            ` : ""}\n          </div>\n          <p class="muted">${escapeHtml(d.summary)}</p>\n          <div class="tag-row" style="margin-top:10px;">\n            ${d.tags.map(tVal => `<span class="tag">${escapeHtml(tVal)}</span>`).join("")}\n          </div>\n        </div>\n      </div>\n\n      ${detailEnhancements}\n\n      ${coords ? `\n      <div class="detail-weather">\n        <h4 style="margin-bottom:10px;">🌡️ ${t("Güncel Hava Durumu")}</h4>\n        ${weatherHTML(weatherData, d.city)}\n      </div>\n      ` : ""}\n\n      <div class="detail-extra-grid">\n        <section class="detail-extra-card">\n          <h4>📍 ${t("Popüler Noktalar")}</h4>\n          <div class="attraction-list">\n            ${attractions.length ? attractions.map(a => `\n              <div class="mini-item">\n                <strong>${escapeHtml(a.title || a.name)}</strong>\n                <span class="rating">⭐ ${a.rating || "N/A"}</span>\n              </div>\n            `).join("") : `<p class="muted">${t("Bilgi bulunamadı.")}</p>`}\n          </div>\n        </section>\n\n        <section class="detail-extra-card">\n          <h4>📅 ${t("Yaklaşan Etkinlikler")}</h4>\n          <div class="event-list">\n            ${events.length ? events.map(e => `\n              <div class="mini-item">\n                <strong>${escapeHtml(e.title)}</strong>\n                <span class="date">${escapeHtml(e.date?.when === "Belirsiz" ? t("Belirsiz") : (e.date?.when || t("Belirsiz")))}</span>\n              </div>\n            `).join("") : `<p class="muted">${t("Yakın zamanda etkinlik yok.")}</p>`}\n          </div>\n        </section>\n\n        <section class="detail-extra-card full-width">\n          <h4>💡 ${t("Gezi İpuçları")}</h4>\n          <p class="tips-text">${tips || t("Şehir hakkında güncel ipuçları yüklenemedi.")}</p>\n        </section>\n      </div>\n\n      ${modalItinerary}\n      ${checklistHTML(d.id, styleKey)}\n      ${reviewsHTML(reviews, d.id)}\n    </div>\n  `;
    const reviewForm = qs(`#reviewForm-${d.id}`, container);
    if (reviewForm) {
        reviewForm.addEventListener("submit", async e => {
            e.preventDefault();
            const ratingInput = reviewForm.querySelector(`input[name="rrating-${d.id}"]:checked`);
            const textInput = reviewForm.querySelector("textarea");
            const photoFile = reviewForm.querySelector('input[name="photo"]')?.files?.[0];
            const rating = ratingInput ? Number(ratingInput.value) : 0;
            const text = textInput?.value?.trim();
            if (!rating) {
                toast("Lütfen bir yıldız derecelendirmesi seçin. ⭐", "warning");
                return;
            }
            if (!text || text.length < 3) {
                toast("Lütfen en az 3 karakter yorum yazın. ✍️", "warning");
                return;
            }
            const btn = reviewForm.querySelector("button[type=submit]");
            if (btn) {
                btn.disabled = true;
                btn.textContent = state.lang === "tr" ? "Gönderiliyor..." : "Sending...";
            }
            try {
                const photoURL = photoFile ? await compressImage(photoFile, 900, 900) : "";
                const result = await saveReview(d.id, rating, text, photoURL);
                if (result.success) {
                    toast("Yorumunuz başarıyla kaydedildi! ✅", "success");
                    delete state.ratingCache[d.id];
                    updateLikedDestinationPreference(d.id, rating);
                    renderPersonalizedRecommendations();
                    updateDestinationCardRatings();
                    textInput.value = "";
                    await renderDestinationDetail(id);
                } else {
                    toast(result.error || (state.lang === "tr" ? "Yorum gönderilemedi." : "Could not post review."), "error");
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = state.lang === "tr" ? "Yorum Gönder" : "Send Review";
                    }
                }
            } catch (err) {
                console.error("Review submit error:", err);
                toast("Sistem hatası oluştu, lütfen tekrar deneyin.", "error");
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = state.lang === "tr" ? "Yorum Gönder" : "Send Review";
                }
            }
        });
    }
}

function handleBudgetSubmit(event) {
    event.preventDefault();
    renderBudgetResults();
}

async function renderBudgetResults() {
    const budgetRaw = clampNumber(Number(qs("#budgetAmount").value), 1, 999999999);
    const currency = qs("#budgetCurrency")?.value || "TRY";
    const budgetInTry = toTry(budgetRaw, currency);
    const days = clampNumber(Number(qs("#budgetDays").value), 1, 45);
    const people = clampNumber(Number(qs("#budgetPeople").value), 1, 12);
    const style = qs("#budgetStyle").value;
    const resultsPromises = state.destinations.map(async destination => {
        const transport = getCheapestTransport(destination);
        const estimate = await calculateTrip({
            destinationId: destination.id,
            originCity: "İstanbul",
            transport: transport,
            style: style,
            days: days,
            people: people,
            live: false
        });
        return {
            destination: destination,
            estimate: estimate
        };
    });
    const results = await Promise.all(resultsPromises);
    results.sort((a, b) => a.estimate.total - b.estimate.total);
    const affordable = results.filter(item => item.estimate.total <= budgetInTry);
    const isEn = state.lang === "en";
    const budgetLabel = isEn ? "budget" : "bütçe";
    const daysLabel = isEn ? (days === 1 ? "day" : "days") : "gün";
    const peopleLabel = isEn ? (people === 1 ? "person" : "people") : "kişi";
    const routesLabel = isEn ? (affordable.length === 1 ? "affordable route" : "affordable routes") : "uygun rota";
    const emptyStateText = isEn 
        ? "No matching routes found for this budget. Try changing days, number of people or travel style." 
        : "Bu bütçe için uygun rota bulunamadı. Gün, kişi sayısı veya seyahat türünü değiştir.";

    qs("#budgetSummary").innerHTML = `\n    <span class="summary-pill">${formatCurrency(budgetRaw, currency)} ${budgetLabel}</span>\n    <span class="summary-pill">${days} ${daysLabel}</span>\n    <span class="summary-pill">${people} ${peopleLabel}</span>\n    <span class="summary-pill">${affordable.length} ${routesLabel}</span>\n  `;
    qs("#budgetResults").innerHTML = affordable.map(item => destinationCard(item.destination, item.estimate, currency)).join("") || `<div class="empty-state">${emptyStateText}</div>`;
    updateDestinationCardRatings();
}

let ratesLastUpdated = null;

let ratesAreLive = false;

async function fetchLiveRates() {
    const tryFrankfurter = async () => {
        const res = await fetch("https://api.frankfurter.app/latest?base=TRY&symbols=EUR,USD,GBP,JPY");
        if (!res.ok) throw new Error(`Frankfurter HTTP ${res.status}`);
        return await res.json();
    };
    const tryExchangeRate = async () => {
        const res = await fetch("https://open.er-api.com/v6/latest/TRY");
        if (!res.ok) throw new Error(`ER-API HTTP ${res.status}`);
        const data = await res.json();
        return {
            rates: data.rates
        };
    };
    try {
        console.log("[WAYG] Canlı kurlar alınıyor...");
        let data;
        try {
            data = await tryFrankfurter();
        } catch (e) {
            console.warn("[WAYG] Frankfurter hatası, yedek API deneniyor:", e);
            data = await tryExchangeRate();
        }
        if (data && data.rates) {
            Object.entries(data.rates).forEach(([code, tryPerUnit]) => {
                if (rates[code]) {
                    rates[code].rate = 1 / tryPerUnit;
                }
            });
            ratesLastUpdated = new Date;
            ratesAreLive = true;
            renderRates();
            console.log("[WAYG] Kurlar başarıyla güncellendi.");
        }
    } catch (err) {
        console.warn("[WAYG] Tüm kur servisleri başarısız oldu:", err);
        ratesAreLive = false;
        renderRates();
    }
}

function renderRates() {
    const isEn = state.lang === "en";
    const locale = isEn ? "en-US" : "tr-TR";
    const rateStatusText = ratesLastUpdated
        ? `${isEn ? "Last updated" : "Son güncelleme"}: ${ratesLastUpdated.toLocaleTimeString(locale)}`
        : (isEn ? "Using fallback exchange rates" : "Sabit kurlar kullanılıyor");
    const lastUpdatedHtml = `<p class="rates-updated">${ratesLastUpdated ? "🟢" : "🔴"} ${rateStatusText}</p>`;
    const statusEl = qs("#ratesStatus");
    if (statusEl) statusEl.innerHTML = lastUpdatedHtml;
    qs("#ratesTable").innerHTML = Object.entries(rates).filter(([code]) => code !== "TRY").map(([code, item]) => {
        const rateVal = item.rate;
        const decimals = rateVal < .1 ? 4 : 2;
        const formatted = new Intl.NumberFormat(locale, {
            style: "currency",
            currency: "TRY",
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(rateVal);
        return `\n          <tr>\n            <td><strong>${code}</strong><br><span class="muted">${escapeHtml(getCurrencyName(code, item))}</span></td>\n            <td class="rate-value">${formatted}\n              <span class="live-dot ${ratesAreLive ? "is-live" : "is-static"}">\n                ${ratesAreLive ? "🟢" : "🔴"}\n              </span>\n            </td>\n          </tr>\n        `;
    }).join("");
    updateConverterResult({
        saveHistory: false
    });
}

function handleConverterSubmit(event) {
    event.preventDefault();
    updateConverterResult({
        saveHistory: true
    });
}

function updateConverterResult(options = {}) {
    const saveHistory = options.saveHistory === true;
    const amount = clampNumber(Number(qs("#convertAmount").value), 1, 99999999);
    const fromCode = qs("#convertFrom")?.value || "TRY";
    const toCode = qs("#convertTo")?.value || "EUR";
    const fromRate = rates[fromCode]?.rate ?? 1;
    const toRate = rates[toCode]?.rate ?? 1;
    const amountInTRY = fromCode === "TRY" ? amount : amount * fromRate;
    const result = toCode === "TRY" ? amountInTRY : amountInTRY / toRate;
    const fmtFrom = v => formatSmartCurrency(v, fromCode);
    const fmtTo = v => formatSmartCurrency(v, toCode);
    const unitRate = fromCode === "TRY" ? 1 / toRate : fromCode === toCode ? 1 : fromRate / toRate;
    qs("#converterResult").innerHTML = `\n    <p class="conv-main">${fmtFrom(amount)} <span class="conv-arrow">→</span> <strong>${fmtTo(result)}</strong></p>\n    <p class="conv-sub">1 ${fromCode} = ${formatSmartCurrency(unitRate, toCode)}</p>\n  `;
    if (saveHistory) {
        saveConversionHistory(amount, fromCode, result, toCode);
    }
}

function getCurrencyName(code, item = {}) {
    if (state.lang !== "en") return item.name || code;
    const names = {
        TRY: "Turkish Lira",
        EUR: "Euro",
        USD: "US Dollar",
        GBP: "British Pound",
        JPY: "Japanese Yen"
    };
    return names[code] || item.name || code;
}

function formatSmartCurrency(value, currency) {
    const abs = Math.abs(value);
    const decimals = currency === "JPY" ? 0 : abs < 1 ? abs < .01 ? 4 : 2 : abs < 100 ? 2 : 0;
    return new Intl.NumberFormat(state.lang === "en" ? "en-US" : "tr-TR", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
}

function saveConversionHistory(fromAmt, fromCode, toAmt, toCode) {
    const HISTORY_KEY = "wayg_conv_history";
    const MAX = 10;
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch (e) {
        history = [];
    }
    history.unshift({
        time: (new Date).toLocaleTimeString("tr-TR", {
            hour: "2-digit",
            minute: "2-digit"
        }),
        fromAmt: fromAmt.toFixed(2),
        fromCode: fromCode,
        toAmt: toAmt.toFixed(2),
        toCode: toCode
    });
    if (history.length > MAX) history = history.slice(0, MAX);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    renderConversionHistory();
}

function renderConversionHistory() {
    const HISTORY_KEY = "wayg_conv_history";
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch (e) {
        history = [];
    }
    const wrap = qs("#conversionHistoryWrap");
    const list = qs("#conversionHistoryList");
    if (!wrap || !list) return;
    if (history.length === 0) {
        wrap.style.display = "none";
        return;
    }
    wrap.style.display = "block";
    list.innerHTML = history.map(h => `\n    <li class="history-item">\n      <span class="history-time">${h.time}</span>\n      <span class="history-expr">${h.fromAmt} ${h.fromCode} → <strong>${h.toAmt} ${h.toCode}</strong></span>\n    </li>\n  `).join("");
}

let mapInstance = null;

let mapInitialized = false;

const DESTINATION_COORDS = {
    "paris-fransa": [ 48.8566, 2.3522 ],
    "tokyo-japonya": [ 35.6762, 139.6503 ],
    "roma-italya": [ 41.9028, 12.4964 ],
    "dubai-bae": [ 25.2048, 55.2708 ],
    "kapadokya-turkiye": [ 38.6431, 34.8289 ],
    "adiyaman-turkiye": [ 37.7648, 38.2786 ],
    "mardin-turkiye": [ 37.3122, 40.7351 ],
    "diyarbakir-turkiye": [ 37.9144, 40.2306 ],
    "trabzon-turkiye": [ 41.0027, 39.7168 ],
    "gaziantep-turkiye": [ 37.0662, 37.3833 ],
    "van-turkiye": [ 38.5012, 43.373 ],
    "konya-turkiye": [ 37.8746, 32.4932 ],
    "kayseri-turkiye": [ 38.7205, 35.4826 ],
    "bodrum-turkiye": [ 37.0344, 27.4305 ],
    "fethiye-turkiye": [ 36.6592, 29.1263 ],
    "canakkale-turkiye": [ 40.1553, 26.4142 ],
    "amsterdam-hollanda": [ 52.3676, 4.9041 ],
    "londra-ingiltere": [ 51.5074, -.1278 ],
    "berlin-almanya": [ 52.52, 13.405 ],
    "barselona-ispanya": [ 41.3851, 2.1734 ],
    "prag-cekya": [ 50.0755, 14.4378 ],
    "atina-yunanistan": [ 37.9838, 23.7275 ],
    "viyana-avusturya": [ 48.2082, 16.3738 ],
    "new-york-abd": [ 40.7128, -74.006 ],
    "lizbon-portekiz": [ 38.7169, -9.1395 ],
    "bangkok-tayland": [ 13.7563, 100.5018 ],
    "seul-guney-kore": [ 37.5665, 126.978 ],
    "milano-italya": [ 45.4642, 9.19 ],
    "munih-almanya": [ 48.1351, 11.582 ],
    "zurih-isvicre": [ 47.3769, 8.5417 ],
    "bruksel-belcika": [ 50.8503, 4.3517 ],
    "kopenhag-danimarka": [ 55.6761, 12.5683 ],
    "stokholm-isvec": [ 59.3293, 18.0686 ],
    "varsova-polonya": [ 52.2297, 21.0122 ],
    "budapeste-macaristan": [ 47.4979, 19.0402 ],
    "bkures-romanya": [ 44.4268, 26.1025 ],
    "sofya-bulgaristan": [ 42.6977, 23.3219 ],
    "belgrad-sirbistan": [ 44.7866, 20.4489 ],
    "saraybosna-bosna-hersek": [ 43.8486, 18.3564 ],
    "zagreb-hirvatistan": [ 45.815, 15.9819 ],
    "dubrovnik-hirvatistan": [ 42.6507, 18.0944 ],
    "venedik-italya": [ 45.4408, 12.3155 ],
    "floransa-italya": [ 43.7696, 11.2558 ],
    "nice-fransa": [ 43.7102, 7.262 ],
    "lyon-fransa": [ 45.764, 4.8357 ],
    "madrid-ispanya": [ 40.4168, -3.7038 ],
    "porto-portekiz": [ 41.1579, -8.6291 ],
    "istanbul-turkiye": [ 41.0082, 28.9784 ]
};

function initMap() {
    const container = qs("#waygMap");
    if (!container || typeof L === "undefined") return;
    if (mapInitialized && mapInstance) {
        mapInstance.invalidateSize();
        return;
    }
    mapInstance = L.map("waygMap", {
        center: [ 30, 15 ],
        zoom: 2,
        minZoom: 2,
        maxZoom: 14
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(mapInstance);
    function makeMarker(color) {
        return L.divIcon({
            className: "",
            html: `<div class="map-marker" style="background:${color};"></div>`,
            iconSize: [ 18, 18 ],
            iconAnchor: [ 9, 9 ],
            popupAnchor: [ 0, -12 ]
        });
    }
    const colorMap = {
        economy: "#22c55e",
        standard: "#f59e0b",
        luxury: "#6366f1"
    };
    state.destinations.forEach(dest => {
        const coords = DESTINATION_COORDS[dest.id];
        if (!coords) return;
        const totalEcon = (dest.transport?.plane || 0) + (dest.stay?.economy || 0) * 5;
        const color = totalEcon < 15e3 ? colorMap.economy : totalEcon < 4e4 ? colorMap.standard : colorMap.luxury;
        const marker = L.marker(coords, {
            icon: makeMarker(color)
        }).addTo(mapInstance);
        const ecoTotal = (dest.transport?.plane || 0) + (dest.stay?.economy || 0) * 4 + (dest.foodBase || 0) * 5;
        marker.bindPopup(`\n      <div class="map-popup">\n        <img src="${dest.image}" alt="${dest.city}" class="map-popup-img" />\n        <div class="map-popup-body">\n          <strong>${dest.city}</strong><br>\n          <span class="muted" style="font-size:0.8rem;">${dest.country}</span><br>\n          <span style="font-size:0.82rem;color:#2563eb;font-weight:700;">~${formatTRY(ecoTotal)} / 5 gece</span>\n          <div style="margin-top:6px;">\n            <button onclick="document.querySelector('[data-route=home]').click();setTimeout(()=>{document.getElementById('destinationSelect').value='${dest.id}';document.getElementById('calculatorForm').dispatchEvent(new Event('submit'));},700);" class="primary-btn" style="font-size:0.8rem;padding:4px 10px;min-height:0;">Hesapla</button>\n          </div>\n        </div>\n      </div>\n    `, {
            maxWidth: 220
        });
    });
    qs("#mapSearchInput")?.addEventListener("input", e => {
        const q = e.target.value.toLowerCase().trim();
        if (!q) return;
        const dest = state.destinations.find(d => d.city.toLowerCase().includes(q) || d.country.toLowerCase().includes(q));
        if (dest) {
            const coords = DESTINATION_COORDS[dest.id];
            if (coords) mapInstance.flyTo(coords, 8, {
                animate: true,
                duration: 1.2
            });
        }
    });
    mapInitialized = true;
}

function getReviewTime(value) {
    if (!value) return 0;
    if (typeof value.toDate === "function") return value.toDate().getTime();
    if (typeof value.seconds === "number") return value.seconds * 1e3;
    const parsed = new Date(value).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
}

function formatReviewDate(value) {
    const time = getReviewTime(value);
    if (!time) return "";
    return new Intl.DateTimeFormat("tr-TR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).format(new Date(time));
}

async function syncPublicProfile(user = getCurrentUser()) {
    if (!user?.uid) return;
    try {
        await db.collection("publicProfiles").doc(user.uid).set({
            name: getDisplayName(user),
            photoURL: user.photoURL || "",
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, {
            merge: true
        });
    } catch (err) {
        console.warn("Public profile sync failed:", err);
    }
}

async function loadPublicProfiles(userIds) {
    const uniqueIds = [ ...new Set(userIds.filter(Boolean)) ];
    const pairs = await Promise.all(uniqueIds.map(async uid => {
        try {
            const doc = await db.collection("publicProfiles").doc(uid).get();
            return [ uid, doc.exists ? doc.data() : null ];
        } catch {
            return [ uid, null ];
        }
    }));
    return Object.fromEntries(pairs);
}

async function loadUserLikedDestinationIds(uid) {
    if (!uid) return [];
    try {
        const snapshot = await db.collection("reviews").where("userId", "==", uid).get();
        return [ ...new Set(snapshot.docs
            .map(doc => doc.data())
            .filter(review => Number(review.rating) >= 4)
            .map(review => review.destinationId)
            .filter(Boolean)) ];
    } catch (err) {
        console.warn("Liked destinations could not be loaded:", err);
        return [];
    }
}

function updateLikedDestinationPreference(destinationId, rating) {
    if (!destinationId) return;
    const current = new Set(state.likedDestinationIds || []);
    if (Number(rating) >= 4) {
        current.add(destinationId);
    } else {
        current.delete(destinationId);
    }
    state.likedDestinationIds = [ ...current ];
}

async function loadReviews(destinationId) {
    try {
        const snapshot = await db.collection("reviews").where("destinationId", "==", destinationId).where("status", "==", "published").get();
        let docs = snapshot.docs.map(d => ({
            id: d.id,
            ...d.data()
        })).filter(item => !item.status || item.status === "published");
        const publicProfiles = await loadPublicProfiles(docs.map(review => review.userId));
        docs = docs.map(review => {
            const profile = publicProfiles[review.userId];
            return {
                ...review,
                userName: review.userName || profile?.name || "Gezgin",
                userPhotoURL: review.userPhotoURL || profile?.photoURL || ""
            };
        });
        docs.sort((a, b) => {
            const dateA = getReviewTime(a.createdAt);
            const dateB = getReviewTime(b.createdAt);
            return dateB - dateA;
        });
        return docs.slice(0, 15);
    } catch (e) {
        console.error("Review loading error:", e);
        return [];
    }
}

async function getAverageRating(destinationId) {
    try {
        const snapshot = await db.collection("reviews").where("destinationId", "==", destinationId).where("status", "==", "published").get();
        if (snapshot.empty) return {
            avg: null,
            count: 0
        };
        const ratings = snapshot.docs.map(d => d.data().rating);
        const sum = ratings.reduce((a, b) => a + b, 0);
        return {
            avg: (sum / ratings.length).toFixed(1),
            count: ratings.length
        };
    } catch (e) {
        return {
            avg: null,
            count: 0
        };
    }
}

function getDisplayName(user) {
    const rawName = String(user?.name || "").trim();
    if (rawName && !rawName.includes("@")) return rawName;
    const email = String(user?.email || "").trim();
    if (email && email.includes("@")) {
        const localPart = email.split("@")[0].replace(/[._-]+/g, " ").trim();
        if (localPart) {
            return localPart.replace(/\b\w/g, char => char.toUpperCase());
        }
    }
    return "Gezgin";
}

function getInitials(name) {
    const parts = String(name || "Gezgin").trim().split(/\s+/).filter(Boolean);
    return parts.slice(0, 2).map(part => part[0]?.toUpperCase() || "").join("") || "G";
}

function reviewAvatarHTML(review) {
    const displayName = getDisplayName({
        name: review.userName
    });
    if (review.userPhotoURL) {
        return `<img class="review-avatar" src="${escapeAttribute(review.userPhotoURL)}" alt="${escapeAttribute(displayName)}" />`;
    }
    return `<span class="review-avatar review-avatar-fallback" aria-hidden="true">${escapeHtml(getInitials(displayName))}</span>`;
}

async function saveReview(destinationId, rating, text, photoURL = "") {
    const user = getCurrentUser();
    if (!user || !user.uid) {
        return {
            success: false,
            error: "Yorum göndermek için kayıt olmalı veya giriş yapmalısınız."
        };
    }
    const userId = user.uid;
    const name = getDisplayName(user);
    try {
        const moderation = await moderateText(text, "review");
        if (!moderation?.ok) {
            return {
                success: false,
                error: "Yorumunuz içerik kurallarına takıldı. Lütfen düzenleyip tekrar deneyin."
            };
        }
        const existingReview = await db.collection("reviews").where("destinationId", "==", destinationId).where("userId", "==", userId).get();
        const alreadyReviewed = existingReview.docs.some(doc => doc.data().userId === userId);
        if (alreadyReviewed) {
            return {
                success: false,
                error: "Bu ?ehir i?in zaten yorum yazd?n?z."
            };
        }
        await db.collection("reviews").add({
            destinationId: destinationId,
            userId: userId,
            userName: name,
            userPhotoURL: user.photoURL || "",
            photoURL: photoURL,
            rating: Number(rating),
            text: text,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            status: photoURL ? "pending" : "published"
        });
        return {
            success: true
        };
    } catch (e) {
        console.error("Review save error:", e);
        return {
            success: false,
            error: e.message
        };
    }
}

function reviewsHTML(reviews, destId) {
    const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
    const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
    const isEn = state.lang === "en";
    const headerTitle = isEn ? "💬 User Reviews" : "💬 Kullanıcı Yorumları";
    const reviewsWord = isEn ? (reviews.length === 1 ? "review" : "reviews") : "yorum";
    const emptyStateText = isEn ? "No reviews yet. Be the first to write one!" : "Henüz yorum yok. İlk yorumu sen yaz!";
    const placeholderText = isEn ? "Share your experience..." : "Deneyimini paylaş...";
    const addPhotoText = isEn ? "Add photo" : "Fotoğraf ekle";
    const submitText = isEn ? "Send Review" : "Yorum Gönder";
    
    return `\n    <section class="detail-extra-card full-width" style="margin-top:12px;">\n      <div class="reviews-header">\n        <h4>${headerTitle}</h4>\n        ${avgRating ? `<span class="review-avg">★ ${avgRating} <span class="muted" style="font-size:0.8rem;">(${reviews.length} ${reviewsWord})</span></span>` : ""}\n      </div>\n      ${reviews.length ? reviews.map(r => `\n        <div class="review-item">\n          ${reviewAvatarHTML(r)}\n          <div class="review-content">\n            <div class="review-meta">\n              <strong>${escapeHtml(getDisplayName({
        name: r.userName
    }))}</strong>\n              <span class="review-stars">${stars(r.rating)}</span>\n              <span class="muted" style="font-size:0.78rem;">${formatReviewDate(r.createdAt)}</span>\n            </div>\n            <p class="review-text">${escapeHtml(r.text)}</p>\n            ${r.photoURL ? `<img class="content-photo" src="${escapeAttribute(r.photoURL)}" alt="Yorum fotografi" data-lightbox-src="${escapeAttribute(r.photoURL)}" />` : ""}\n          </div>\n        </div>\n      `).join("") : `<p class="muted">${emptyStateText}</p>`}\n      <form class="review-form" id="reviewForm-${destId}">\n        <div class="review-stars-input">\n          ${[ 5, 4, 3, 2, 1 ].map(n => `\n            <input type="radio" name="rrating-${destId}" id="rstar${n}-${destId}" value="${n}" />\n            <label for="rstar${n}-${destId}" title="${n} ${isEn ? (n === 1 ? "star" : "stars") : "yıldız"}">★</label>\n          `).join("")}\n        </div>\n        <textarea name="rtext" placeholder="${placeholderText}" rows="3" style="margin-top:8px;"></textarea>\n        <label class="content-photo-field"><span>${addPhotoText}</span><input type="file" name="photo" accept="image/*" /></label>\n        <button class="primary-btn" type="submit" style="margin-top:8px;">${submitText}</button>\n      </form>\n    </section>\n  `;
}

async function fetchWeather(lat, lon, cityName) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=5`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("weather fetch failed");
        const data = await res.json();
        return data;
    } catch (e) {
        return null;
    }
}

function weatherHTML(data, cityName) {
    const isEn = state.lang === "en";
    if (!data) return `<div class="weather-widget"><p class="muted">${isEn ? "Weather data unavailable." : "Hava durumu alınamadı."}</p></div>`;
    const cw = data.current_weather;
    const wmoCode = cw.weathercode;
    const icon = wmoCode <= 1 ? "☀️" : wmoCode <= 3 ? "⛅" : wmoCode <= 67 ? "🌧️" : wmoCode <= 77 ? "❄️" : "⚡";
    const daily = data.daily || {};
    const days = (daily.time || []).slice(0, 5);
    const maxTemps = daily.temperature_2m_max || [];
    const minTemps = daily.temperature_2m_min || [];
    const precip = daily.precipitation_sum || [];
    const dayNames = isEn 
        ? [ "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat" ]
        : [ "Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct" ];
    const currentWeatherLabel = isEn ? "Current Weather" : "Anlık Hava";
    return `\n    <div class="weather-widget">\n      <div class="weather-current">\n        <span class="weather-icon-lg">${icon}</span>\n        <div>\n          <div class="weather-temp">${Math.round(cw.temperature)}°C</div>\n          <div class="weather-city muted">${escapeHtml(cityName)} – ${currentWeatherLabel}</div>\n        </div>\n      </div>\n      <div class="weather-forecast">\n        ${days.map((d, i) => {
        const date = new Date(d);
        const dayLabel = dayNames[date.getDay()];
        return `\n            <div class="weather-day">\n              <span class="weather-day-name">${dayLabel}</span>\n              <span class="weather-day-max">${Math.round(maxTemps[i] || 0)}°</span>\n              <span class="weather-day-min muted">${Math.round(minTemps[i] || 0)}°</span>\n              ${precip[i] > 0 ? `<span class="weather-rain">💧${precip[i].toFixed(0)}mm</span>` : `<span class="weather-rain">–</span>`}\n            </div>\n          `;
    }).join("")}\n      </div>\n    </div>\n  `;
}

const CHECKLIST_TEMPLATES = {
    default: [ {
        id: "passport",
        text: "Pasaport / Kimlik"
    }, {
        id: "insurance",
        text: "Seyahat Sigortası"
    }, {
        id: "tickets",
        text: "Uçak / Ulaşım Biletleri"
    }, {
        id: "hotel",
        text: "Otel Rezervasyonu"
    }, {
        id: "currency",
        text: "Döviz / Para"
    }, {
        id: "adapter",
        text: "Elektrik Adaptörü"
    }, {
        id: "meds",
        text: "Ilaçlar ve Sağlık Malzemeleri"
    }, {
        id: "charger",
        text: "Telefon Şarj Aleti"
    }, {
        id: "clothes",
        text: "Hava Durumuna Göre Kıyafetler"
    }, {
        id: "camera",
        text: "Kamera / Hafıza Kartı"
    } ],
    economy: [ {
        id: "hostel",
        text: "Hostel / Ucuz Konaklama Rezervasyonu"
    }, {
        id: "gtransport",
        text: "Toplu Taşıma Kartı Araştır"
    }, {
        id: "groceries",
        text: "Market Alışverişi Planla"
    } ],
    luxury: [ {
        id: "vip",
        text: "VIP Transfer Ayarla"
    }, {
        id: "restaurant",
        text: "Fine Dining Rezervasyonu"
    }, {
        id: "spa",
        text: "Spa / Wellness Randevusu"
    } ]
};

const CHECKLIST_TRANSLATIONS = {
    passport: "Passport / ID",
    insurance: "Travel Insurance",
    tickets: "Flight / Transit Tickets",
    hotel: "Hotel Booking",
    currency: "Cash / Foreign Currency",
    adapter: "Power Adapter",
    meds: "Medications & First Aid Kit",
    charger: "Phone Charger",
    clothes: "Weather-Appropriate Clothing",
    camera: "Camera / Memory Card",
    hostel: "Hostel / Budget Lodging Booking",
    gtransport: "Research Public Transit Options",
    groceries: "Plan Grocery Shopping",
    vip: "Arrange VIP Transfer",
    restaurant: "Fine Dining Reservation",
    spa: "Spa / Wellness Appointment",
    "schengen-docs": "Check Schengen visa requirements",
    "beach-kit": "Sunscreen, swimwear, and beach towel",
    "walking-shoes": "Walking shoes and rain jacket",
    "winter-layer": "Warm layered clothing",
    "summer-kit": "Hat, water bottle, and light clothing"
};

function checklistHTML(destId, styleKey) {
    const STORAGE_KEY = `wayg_checklist_${destId}_${styleKey}`;
    let checked = [];
    try {
        checked = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (e) {
        checked = [];
    }
    const destination = findDestinationById(destId);
    const profile = destination ? destinationTravelProfile(destination) : {};
    const dates = getSelectedTripDates();
    const month = dates[0] ? new Date(dates[0]).getMonth() + 1 : (new Date).getMonth() + 1;
    const smartItems = [];
    if (profile.isSchengen) smartItems.push({
        id: "schengen-docs",
        text: "Schengen vize evraklarini kontrol et"
    });
    if (profile.isBeach) smartItems.push({
        id: "beach-kit",
        text: "Gunes kremi, mayo ve plaj havlusu"
    });
    if (profile.isNature) smartItems.push({
        id: "walking-shoes",
        text: "Yuruyus ayakkabisi ve yagmurluk"
    });
    if (month <= 2 || month === 12) smartItems.push({
        id: "winter-layer",
        text: "Kışlik katmanli kiyafet"
    });
    if (month >= 6 && month <= 8) smartItems.push({
        id: "summer-kit",
        text: "Sapka, matara ve hafif kiyafet"
    });
    const items = [ ...CHECKLIST_TEMPLATES.default, ...CHECKLIST_TEMPLATES[styleKey] || [], ...smartItems ];
    const doneCount = items.filter(i => checked.includes(i.id)).length;
    const pct = Math.round(doneCount / items.length * 100);
    
    const headerTitle = state.lang === "tr" ? "🎯 Seyahat Checklist" : "🎯 Travel Checklist";
    const completedText = state.lang === "tr" ? "tamamlandı" : "completed";

    return `\n    <section class="detail-extra-card full-width" style="margin-top:12px;">\n      <div class="checklist-header">\n        <h4>${headerTitle}</h4>\n        <span class="checklist-progress-label">${doneCount}/${items.length} ${completedText}</span>\n      </div>\n      <div class="checklist-progress"><div class="checklist-progress-bar" style="width:${pct}%"></div></div>\n      <ul class="checklist-list" id="checklist-${destId}">\n        ${items.map(item => {
            const text = state.lang === "tr" ? item.text : (CHECKLIST_TRANSLATIONS[item.id] || item.text);
            return `\n          <li class="checklist-item${checked.includes(item.id) ? " is-done" : ""}">\n            <label>\n              <input type="checkbox" data-checklist-dest="${destId}" data-checklist-style="${styleKey}" data-checklist-id="${item.id}" ${checked.includes(item.id) ? "checked" : ""} />\n              ${escapeHtml(text)}\n            </label>\n          </li>\n        `;
        }).join("")}\n      </ul>\n    </section>\n  `;
}

document.addEventListener("change", e => {
    const cb = e.target.closest("input[data-checklist-dest]");
    if (!cb) return;
    const {checklistDest: checklistDest, checklistStyle: checklistStyle, checklistId: checklistId} = cb.dataset;
    const STORAGE_KEY = `wayg_checklist_${checklistDest}_${checklistStyle}`;
    let checked = [];
    try {
        checked = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (e) {
        checked = [];
    }
    if (cb.checked) {
        if (!checked.includes(checklistId)) checked.push(checklistId);
    } else {
        checked = checked.filter(x => x !== checklistId);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    const li = cb.closest(".checklist-item");
    if (li) li.classList.toggle("is-done", cb.checked);
    const list = cb.closest(".checklist-list");
    if (list) {
        const all = list.querySelectorAll("input[type=checkbox]");
        const done = list.querySelectorAll("input[type=checkbox]:checked");
        const section = list.closest("section");
        if (section) {
            const bar = section.querySelector(".checklist-progress-bar");
            const label = section.querySelector(".checklist-progress-label");
            const pct = Math.round(done.length / all.length * 100);
            if (bar) bar.style.width = pct + "%";
            if (label) label.textContent = `${done.length}/${all.length} tamamlandı`;
        }
    }
});

async function saveCurrentPlan() {
    const user = getCurrentUser();
    if (!user) {
        showPage("auth");
        toast("Plan kaydetmek için giriş yap.");
        return;
    }
    if (!state.currentResult) {
        await calculateAndRender();
    }
    const result = state.currentResult;
    if (!result) return;
    try {
        const existing = await db.collection("plans").where("ownerUid", "==", user.uid).get().catch(() => ({
            docs: []
        }));
        const duplicate = existing.docs.find(doc => {
            const d = doc.data();
            return d.destination?.id === result.destination.id && d.originCity === result.originCity && d.styleKey === result.styleKey && d.days === result.days && d.people === result.people;
        });
        if (duplicate) {
            toast("⚠️ Bu plan zaten kaydedilmiş!", "warning");
            const saveBtn = qs("#saveCurrentPlanBtn");
            if (saveBtn) {
                saveBtn.textContent = "✅ Kaydedildi";
                saveBtn.disabled = true;
            }
            return;
        }
        const {id: id, ...dataToSave} = result;
        await db.collection("plans").add({
            ...dataToSave,
            ownerUid: user.uid,
            ownerEmail: user.email
        });
        localStorage.setItem("wayg_saved_plan_count", String(Number(localStorage.getItem("wayg_saved_plan_count") || 0) + 1));
        renderSavedArea();
        toast("✅ Plan başarıyla kaydedildi!", "success");
        const saveBtn = qs("#saveCurrentPlanBtn");
        if (saveBtn) {
            saveBtn.textContent = "✅ Kaydedildi";
            saveBtn.disabled = true;
        }
    } catch (err) {
        console.error("Plan kaydetme hatası:", err);
        toast("Plan kaydedilirken bir hata oluştu.");
    }
}

async function renderSavedArea() {
    const user = getCurrentUser();
    if (!user) {
        qs("#profilePanel").innerHTML = `<div class="empty-state">${t("Kullanıcı paneli için giriş yap.")}</div>`;
        qs("#savedPlans").innerHTML = "";
        return;
    }
    const profilePhotoHtml = user.photoURL ? `<img src="${user.photoURL}" alt="Preview" />` : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
    qs("#profilePanel").innerHTML = `
    <div class="profile-stack">
      <form id="profileForm" class="profile-form" autocomplete="off">
        <div class="profile-photo-section">
          <div class="profile-photo-preview" id="profilePhotoPreview">
            ${profilePhotoHtml}
          </div>
          <label class="photo-upload-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            ${t("Fotoğraf Değiştir")}
            <input type="file" id="profilePhotoInput" accept="image/*" class="is-hidden" />
          </label>
        </div>

        <label>
          ${t("Ad Soyad")}
          <input id="profileName" value="${escapeAttribute(user.name)}" required />
        </label>
        <label>
          ${t("E-posta")}
          <span id="profileEmail" class="readonly-profile-value" aria-label="E-posta adresi">${escapeHtml(user.email)}</span>
        </label>
        <button class="primary-btn" type="submit">${t("Profili Güncelle")}</button>
      </form>
    </div>
    ${renderAchievementBadges()}
  `;
    const photoInput = qs("#profilePhotoInput");
    photoInput?.addEventListener("change", e => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader;
            reader.onload = event => {
                qs("#profilePhotoPreview").innerHTML = `<img src="${event.target.result}" alt="Preview" />`;
            };
            reader.readAsDataURL(file);
        }
    });
    qs("#profileForm").addEventListener("submit", handleProfileSubmit);
    renderFavoritesPage();
    const snapshot = await db.collection("plans").where("ownerUid", "==", user.uid).get().catch(err => {
        console.error(err);
        return {
            docs: []
        };
    });
    const plans = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    })).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    qs("#savedPlans").innerHTML = plans.map(plan => {
        if (plan.isMultiRoute) {
            const stopsDesc = plan.stops ? plan.stops.map(s => {
                const dst = state.destinations.find(d => d.id === s.id);
                return dst ? dst.city : s.id;
            }).join(" → ") : t("Boş Rota");
            return `
              <article class="plan-item multi-route-plan-item" style="cursor:pointer;" data-multi-plan-json="${escapeAttribute(JSON.stringify(plan))}">
                <div style="flex:1;">
                  <span class="badge" style="font-size:0.75rem; background:var(--navy); color:white; padding:2px 8px; border-radius:12px; font-weight:700; margin-bottom:4px; display:inline-block;">${t("Çoklu Rota")}</span>
                  <h3>${escapeHtml(plan.originCity)} → ${escapeHtml(stopsDesc)}</h3>
                  <p class="muted">${plan.totalDays} ${t("gün")}, ${plan.people} ${t("kişi")}, ${t(plan.styleLabel)} | ${formatTRY(plan.total)}</p>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                  <button class="ghost-btn" type="button" data-plan-delete="${escapeAttribute(plan.id)}">${t("Sil")}</button>
                </div>
              </article>
            `;
        }
        const alreadyInCompare = state.compareList.some(r => r.destination?.id === plan.destination?.id);
        const destId = escapeAttribute(plan.destination?.id || "");
        return `
          <article class="plan-item" data-dest-id="${destId}">
            <div>
              <h3>${escapeHtml(plan.originCity)} → ${escapeHtml(plan.destination.city)}</h3>
              <p class="muted">${plan.days} ${t("gün")}, ${plan.people} ${t("kişi")}, ${t(plan.styleLabel)} | ${formatTRY(plan.total)}</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button class="ghost-btn compare-btn" type="button"
                data-plan-compare="${escapeAttribute(plan.id)}"
                data-plan-json="${escapeAttribute(JSON.stringify(plan))}">
                ${alreadyInCompare ? t("Karşılaştırmada") : t("Karşılaştır")}
              </button>
              <button class="ghost-btn" type="button" data-plan-delete="${escapeAttribute(plan.id)}">${t("Sil")}</button>
            </div>
          </article>
        `;
    }).join("") || `<div class="empty-state">${t("Kaydedilmiş plan bulunmuyor.")}</div>`;
}

function renderFavoritesPage() {
    const container = qs("#savedFavorites");
    if (!container) return;
    const favoriteDestinations = state.favorites.map(id => state.destinations.find(destination => destination.id === id)).filter(Boolean);
    container.innerHTML = favoriteDestinations.length ? travelStyleProfileHTML(favoriteDestinations) + favoriteDestinations.map(destination => destinationCard(destination)).join("") : `<div class="empty-state">${t("Henüz favori destinasyon eklemediniz.")}</div>`;
    updateDestinationCardRatings();
}

function travelStyleProfileHTML(destinations) {
    const tags = destinations.flatMap(destination => destination.tags || []).map(tag => normalizeText(tag));
    const count = needle => tags.filter(tag => tag.includes(needle)).length;
    const profileParts = [ {
        label: "Kultur",
        value: count("kultur") + count("tarih") + count("muze")
    }, {
        label: "Doga",
        value: count("doga") + count("manzara")
    }, {
        label: "Lezzet",
        value: count("gastronomi") + count("yemek") + count("lezzet")
    }, {
        label: "Sahil",
        value: count("deniz") + count("plaj") + count("ada")
    } ].sort((a, b) => b.value - a.value);
    const primary = profileParts[0]?.value ? t(profileParts[0].label) : t("Dengeli");
    const avgDaily = destinations.reduce((sum, destination) => sum + destinationTravelProfile(destination).dailyTry, 0) / Math.max(1, destinations.length);
    const budget = avgDaily < 2800 ? t("ekonomik") : avgDaily < 5200 ? t("dengeli") : t("konforlu");
    return `
    <section class="travel-profile-card full-width">
      <div>
        <p class="eyebrow">${t("Favori Profili")}</p>
        <h2>${t("Seyahat tarzın:")} ${escapeHtml(primary)} + ${escapeHtml(budget)}</h2>
        <p class="muted">${t("Favorilerine gore rota onerileri ve hesaplama tercihleri daha isabetli siralanir.")}</p>
      </div>
      <div class="travel-profile-bars">
        ${profileParts.map(part => `<span><strong>${escapeHtml(t(part.label))}</strong><i style="width:${Math.min(100, part.value * 28)}%"></i></span>`).join("")}
      </div>
    </section>
  `;
}


function isValidPersonName(name) {
    return /^\p{L}+(?:\s+\p{L}+)*$/u.test(String(name || "").trim());
}

function ensureFirebaseAvailable() {
    if (auth && db) return true;
    toast("Giriş ve kayıt servisi şu anda kullanılamıyor. Seyahat araçlarını üye olmadan kullanabilirsiniz.", "warning");
    return false;
}

async function handleProfileSubmit(event) {
    event.preventDefault();
    const user = auth.currentUser;
    const nextName = qs("#profileName").value.trim();
    const photoFile = qs("#profilePhotoInput")?.files[0];
    if (!user || !nextName) return;
    if (!isValidPersonName(nextName)) {
        toast("Ad Soyad sadece harf ve bosluk icermeli.", "warning");
        return;
    }
    try {
        let nextPhotoURL = state.currentUserProfile?.photoURL || user.photoURL || "";
        if (photoFile) {
            try {
                nextPhotoURL = await compressImage(photoFile, 200, 200);
            } catch (e) {
                console.error("Fotoğraf işleme hatası:", e);
                toast("Fotoğraf işlenirken bir hata oluştu.");
                return;
            }
        }
        if (user.displayName !== nextName) {
            try {
                await user.updateProfile({
                    displayName: nextName
                });
            } catch (e) {
                console.error("Auth profile update error:", e);
            }
        }
        await db.collection("users").doc(user.uid).set({
            name: nextName,
            email: user.email || state.currentUserProfile?.email || "",
            photoURL: nextPhotoURL
        }, {
            merge: true
        });
        if (state.currentUserProfile) {
            state.currentUserProfile.name = nextName;
            state.currentUserProfile.email = user.email || state.currentUserProfile.email || "";
            state.currentUserProfile.photoURL = nextPhotoURL;
        }
        await syncPublicProfile({
            uid: user.uid,
            name: nextName,
            photoURL: nextPhotoURL
        });
        refreshAuthUI();
        renderSavedArea();
        toast("Profil güncellendi.");
    } catch (err) {
        console.error("Genel profil güncelleme hatası:", err);
        toast("Profil güncellenirken bir hata oluştu: " + (err.message || "Bilinmeyen hata"));
    }
}

function compressImage(file, maxWidth, maxHeight) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader;
        reader.readAsDataURL(file);
        reader.onload = event => {
            const img = new Image;
            img.src = event.target.result;
            img.onload = () => {
                const canvas = document.createElement("canvas");
                let width = img.width;
                let height = img.height;
                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL("image/jpeg", .7));
            };
            img.onerror = reject;
        };
        reader.onerror = reject;
    });
}

async function deletePlan(id) {
    const user = getCurrentUser();
    if (!user) return;
    await db.collection("plans").doc(id).delete();
    renderSavedArea();
    toast("Plan silindi.");
}

async function toggleFavorite(destinationId) {
    const user = getCurrentUser();
    if (!user) {
        showPage("auth");
        toast("Favorilere eklemek için giriş yap.");
        return;
    }
    const current = new Set(state.favorites);
    const wasFavorite = current.has(destinationId);
    if (wasFavorite) {
        current.delete(destinationId);
    } else {
        current.add(destinationId);
    }
    const previousFavorites = [ ...state.favorites ];
    state.favorites = [ ...current ];
    renderFeaturedDestinations();
    renderDestinations();
    await renderBudgetResults();
    await renderSavedArea();
    try {
        await db.collection("favorites").doc(user.uid).set({
            ids: state.favorites,
            updatedAt: (new Date).toISOString()
        }, {
            merge: true
        });
        toast(wasFavorite ? "Favorilerden çıkarıldı." : "Favorilere eklendi.");
    } catch (err) {
        console.error("Favori güncelleme hatası:", err);
        state.favorites = previousFavorites;
        renderFeaturedDestinations();
        renderDestinations();
        await renderBudgetResults();
        await renderSavedArea();
        toast("Favori kaydedilemedi. Lütfen tekrar deneyin.", "error");
    }
}

function isFavorite(destinationId) {
    return state.favorites.includes(destinationId);
}

function getFavoriteIds() {
    return state.favorites;
}

function handleLogin(event) {
    event.preventDefault();
    if (!ensureFirebaseAvailable()) return;
    loginAs(qs("#loginEmail").value.trim().toLowerCase(), qs("#loginPassword").value);
}

function handleForgotPasswordSubmit(event) {
    event.preventDefault();
    if (!ensureFirebaseAvailable()) return;
    const email = qs("#forgotPasswordEmail").value.trim().toLowerCase();
    if (!email) return;
    const submitBtn = event.target.querySelector("button[type='submit']");
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Gönderiliyor...";
    }
    auth.sendPasswordResetEmail(email)
        .then(() => {
            toast("Şifre sıfırlama e-postası gönderildi. Lütfen e-postanızı (ve spam/gereksiz klasörünü) kontrol edin.", "success");
            qs("#backToLoginBtn")?.click();
        })
        .catch(err => {
            console.error("Şifre sıfırlama hatası:", err);
            const code = err.code || "";
            if (code.includes("user-not-found")) {
                toast("Bu e-posta adresiyle kayıtlı bir kullanıcı bulunamadı.", "error");
            } else if (code.includes("invalid-email")) {
                toast("Geçersiz bir e-posta adresi girdiniz.", "error");
            } else {
                toast("Sıfırlama e-postası gönderilemedi: " + (err.message || "Bilinmeyen hata"), "error");
            }
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Sıfırlama Bağlantısı Gönder";
            }
        });
}

function handleConfirmResetPasswordSubmit(event) {
    event.preventDefault();
    if (!ensureFirebaseAvailable()) return;
    const oobCode = qs("#resetOobCode").value;
    const newPassword = qs("#newPasswordInput").value;
    const newPasswordConfirm = qs("#newPasswordConfirmInput").value;
    if (!ensureAcceptablePassword(newPassword)) {
        updatePasswordStrength(qs("#newPasswordInput"));
        return;
    }
    if (newPassword !== newPasswordConfirm) {
        toast("Şifreler uyuşmuyor.", "warning");
        return;
    }
    const submitBtn = event.target.querySelector("button[type='submit']");
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Güncelleniyor...";
    }
    auth.confirmPasswordReset(oobCode, newPassword)
        .then(() => {
            toast("Şifreniz başarıyla güncellendi! Yeni şifrenizle giriş yapabilirsiniz.", "success");
            window.history.replaceState({}, document.title, window.location.pathname);
            qs(".auth-tabs")?.classList.remove("is-hidden");
            qsa("[data-auth-panel]").forEach(panel => {
                panel.classList.add("is-hidden");
            });
            qs("#loginForm")?.classList.remove("is-hidden");
            qsa("[data-auth-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.authTab === "login"));
        })
        .catch(err => {
            console.error("Şifre güncelleme hatası:", err);
            toast("Şifre güncellenemedi: " + (err.message || "Bağlantı geçersiz veya süresi dolmuş olabilir."), "error");
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Şifreyi Güncelle";
            }
        });
}

function showResetPasswordForm(oobCode) {
    showPage("auth", false, false);
    qs(".auth-tabs")?.classList.add("is-hidden");
    qsa("[data-auth-panel]").forEach(panel => {
        panel.classList.add("is-hidden");
    });
    const form = qs("#confirmResetPasswordForm");
    if (form) {
        form.classList.remove("is-hidden");
        const codeInput = qs("#resetOobCode");
        if (codeInput) codeInput.value = oobCode;
    }
}

async function ensureSignedInUserProfile(firebaseUser) {
    if (!firebaseUser) return;
    const email = firebaseUser.email || "";
    const name = firebaseUser.displayName || (email ? email.split("@")[0] : "Gezgin");
    const userRef = db.collection("users").doc(firebaseUser.uid);
    const userDoc = await userRef.get();
    const existingProfile = userDoc.exists ? userDoc.data() : {};
    const payload = {
        name,
        email,
        photoURL: firebaseUser.photoURL || "",
        role: isDesignatedAdminEmail(email) ? "admin" : "member",
        subscription: existingProfile.subscription || {
            planId: "free",
            provider: "none",
            status: "active"
        },
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (userDoc.exists) {
        await userRef.set(payload, { merge: true });
    } else {
        await userRef.set({
            ...payload,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    }
    if (typeof syncPublicProfile === "function") {
        await syncPublicProfile({
            uid: firebaseUser.uid,
            name,
            photoURL: firebaseUser.photoURL || ""
        });
    }
}

async function handleGoogleAuth() {
    if (!ensureFirebaseAvailable()) return;
    try {
        await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
        const result = await auth.signInWithPopup(googleProvider);
        await ensureSignedInUserProfile(result.user);
        toast("Google ile giris yapildi.", "success");
        showPage("home");
    } catch (err) {
        if (err?.code === "auth/popup-closed-by-user") return;
        toast("Google giris hatasi: " + (err.message || "Tekrar deneyin."), "error");
    }
}

async function loginAs(email, password) {
    if (!ensureFirebaseAvailable()) return;
    try {
        const rememberMe = qs("#rememberMe")?.checked;
        const persistence = rememberMe
            ? firebase.auth.Auth.Persistence.LOCAL
            : firebase.auth.Auth.Persistence.SESSION;
        await auth.setPersistence(persistence);
        await auth.signInWithEmailAndPassword(email, password);
        if (auth.currentUser) {
            const userDoc = await db.collection("users").doc(auth.currentUser.uid).get();
            if (!userDoc.exists) {
                await db.collection("users").doc(auth.currentUser.uid).set({
                    name: auth.currentUser.displayName || email.split('@')[0],
                    email: email,
                    role: "member",
                    subscription: {
                        planId: "free",
                        provider: "none",
                        status: "active"
                    },
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                if (typeof syncPublicProfile === "function") {
                    await syncPublicProfile({
                        uid: auth.currentUser.uid,
                        name: auth.currentUser.displayName || email.split('@')[0],
                        photoURL: auth.currentUser.photoURL || ""
                    });
                }
            }
            await ensureSignedInUserProfile(auth.currentUser);
        }

        if (rememberMe) {
            localStorage.setItem("wayg_remembered_email", email);
        } else {
            localStorage.removeItem("wayg_remembered_email");
        }
        toast("Giriş yapıldı.");
        showPage("home");
    } catch (err) {
        const code = err.code || "";
        if (code.includes("user-not-found") || code.includes("wrong-password") || code.includes("invalid-credential")) {
            toast("E-posta veya şifre hatalı.");
        } else {
            toast("Giriş hatası: " + err.message);
        }
    }
}

async function handleRegister(event) {
    event.preventDefault();
    if (!ensureFirebaseAvailable()) return;
    const name = qs("#registerName").value.trim();
    const email = qs("#registerEmail").value.trim().toLowerCase();
    const password = qs("#registerPassword").value;
    if (!name || !email || !password) return;
    if (!ensureAcceptablePassword(password)) {
        updatePasswordStrength(qs("#registerPassword"));
        return;
    }
    try {
        const {user: user} = await auth.createUserWithEmailAndPassword(email, password);
        await user.updateProfile({
            displayName: name
        });
        
        await user.sendEmailVerification();
        
        await auth.signOut();
        toast("Sadece bir adım kaldı! Lütfen e-postanıza gelen bağlantıyla hesabınızı doğrulayın.", "success");
        
        const tabs = qs(".auth-tabs");
        if(tabs) tabs.classList.remove("is-hidden");
        qsa("[data-auth-panel]").forEach(panel => panel.classList.add("is-hidden"));
        const loginForm = qs("#loginForm");
        if(loginForm) loginForm.classList.remove("is-hidden");
        qsa("[data-auth-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.authTab === "login"));

        event.target.reset();
    } catch (err) {
        if (err.code === "auth/email-already-in-use") toast("Bu e-posta zaten kayıtlı."); else if (err.code === "auth/weak-password") toast("Şifre en az 6 karakter olmalı."); else toast("Kayıt hatası: " + err.message);
    }
}

async function logout() {
    if (!ensureFirebaseAvailable()) return;
    await auth.signOut();
    showPage("home");
    toast("Çıkış yapıldı.");
}

function refreshAuthUI() {
    const user = getCurrentUser();
    qsa(".auth-only").forEach(item => item.classList.toggle("is-hidden", !user));
    qsa(".guest-only").forEach(item => item.classList.toggle("is-hidden", Boolean(user)));
    qsa(".admin-only").forEach(item => item.classList.toggle("is-hidden", !isAdmin()));
    qsa(".main-nav .admin-only, .mobile-nav-links .admin-only").forEach(item => item.remove());
    const userDropdown = qs("#userDropdown");
    qsa("#userDropdown .admin-only").forEach(item => item.classList.toggle("is-hidden", !isAdmin()));
    const badge = qs("#userBadge");
    if (badge) badge.textContent = user ? `${user.name}` : "";
    if (userDropdown) userDropdown.classList.add("is-hidden");
    qs("#userMenuBtn")?.setAttribute("aria-expanded", "false");
    const headerImg = qs("#headerAvatarImg");
    const headerSvg = qs("#headerAvatarSvg");
    if (headerImg && headerSvg) {
        if (user && user.photoURL) {
            headerImg.src = user.photoURL;
            headerImg.classList.remove("is-hidden");
            headerSvg.classList.add("is-hidden");
        } else {
            headerImg.classList.add("is-hidden");
            headerSvg.classList.remove("is-hidden");
        }
    }
}

async function renderModerationPage() {
    const page = qs("#moderationList");
    if (!page) return;
    if (!isAdmin()) {
        page.innerHTML = `<p class="muted">Sadece admin görebilir.</p>`;
        return;
    }
    page.innerHTML = `<p class="muted">Yükleniyor...</p>`;
    await loadAdminModerationQueue();
}

function fillContactFromUser() {
    const user = getCurrentUser();
    const nameInput = qs("#contactName");
    const emailInput = qs("#contactEmail");
    if (!nameInput || !emailInput) return;
    if (!user) {
        nameInput.readOnly = false;
        emailInput.readOnly = false;
        return;
    }
    if (!nameInput.value.trim()) nameInput.value = user.name || "";
    if (!emailInput.value.trim()) emailInput.value = user.email || "";
    nameInput.readOnly = true;
    emailInput.readOnly = true;
}

function getCurrentUser() {
    if (!state.currentUser) return null;
    const email = state.currentUserProfile?.email || state.currentUser.email || "";
    let name = state.currentUserProfile?.name || state.currentUser.displayName;
    if (!name && email) {
        name = email.split("@")[0];
    }
    return {
        uid: state.currentUser.uid,
        email: email,
        name: name || "Kullanıcı",
        photoURL: state.currentUserProfile?.photoURL || state.currentUser.photoURL || "",
        role: state.currentUserProfile?.role || "member"
    };
}

function isAdmin() {
    return isDesignatedAdminEmail(state.currentUser?.email);
}

async function handleAdminSubmit(event) {
    event.preventDefault();
    if (!isAdmin()) {
        toast("Bu işlem için admin girişi gerekli.");
        return;
    }
    const id = qs("#adminDestinationId").value || slugify(`${qs("#adminCity").value}-${qs("#adminCountry").value}`);
    const existing = state.destinations.find(d => d.id === id);
    const city = qs("#adminCity").value.trim();
    const country = qs("#adminCountry").value.trim();
    const destination = normalizeDestination({
        id: id,
        city: city,
        country: country,
        currency: qs("#adminCurrency").value,
        image: existing?.image || getImageForCity(city),
        summary: qs("#adminSummary").value.trim(),
        tags: existing?.tags || [ "yeni rota" ],
        transport: {
            plane: Number(qs("#adminPlane").value),
            bus: Number(qs("#adminBus").value),
            train: Number(qs("#adminTrain").value)
        },
        stay: {
            economy: Number(qs("#adminStayEconomy").value),
            standard: Number(qs("#adminStayStandard").value),
            luxury: Number(qs("#adminStayLuxury").value)
        },
        foodBase: Number(qs("#adminFoodMid").value),
        foodBudget: {
            budget: Number(qs("#adminFoodBudget").value),
            mid: Number(qs("#adminFoodMid").value),
            luxury: Number(qs("#adminFoodLuxury").value),
            currency: qs("#adminCurrency").value,
            source: qs("#adminFoodSource").value.trim() || "manual",
            confidence: Number(qs("#adminFoodConfidence").value || .55),
            updatedAt: (new Date).toISOString()
        },
        local: Number(qs("#adminLocal").value),
        extra: Number(qs("#adminExtra").value)
    });
    await db.collection("destinations").doc(id).set(destination);
    await loadDestinations();
    toast(existing ? "Destinasyon güncellendi." : "Destinasyon eklendi.");
    resetAdminForm();
    populateDestinationSelect();
    renderAll();
    calculateAndRender();
}

function renderAdminTable() {
    qs("#adminTable").innerHTML = state.destinations.map(destination => `\n        <tr>\n          <td><strong>${escapeHtml(destination.city)}, ${escapeHtml(destination.country)}</strong><br><span class="muted">${escapeHtml(destination.currency)}</span></td>\n          <td>${formatTRY(destination.transport.plane || 0)}</td>\n          <td>${formatCurrency(destination.stay.standard, destination.currency)}</td>\n          <td>\n            <div class="inline-actions">\n              <button class="ghost-btn" type="button" data-admin-edit="${escapeAttribute(destination.id)}">Düzenle</button>\n              <button class="ghost-btn" type="button" data-admin-delete="${escapeAttribute(destination.id)}">Sil</button>\n            </div>\n          </td>\n        </tr>\n      `).join("");
}

function renderAdminTable() {
    qs("#adminTable").innerHTML = state.destinations.map(destination => {
        const snapshot = getRestaurantPriceSnapshot(destination);
        const food = destination.foodBudget || normalizeFoodBudget(null, destination.foodBase, destination.currency);
        const googleText = snapshot?.restaurantPriceLevelAvg ? `${Number(snapshot.restaurantPriceLevelAvg).toFixed(2)} / ${snapshot.sampleCount || 0} mekan` : "Yok";
        return `\n        <tr>\n          <td><strong>${escapeHtml(destination.city)}, ${escapeHtml(destination.country)}</strong><br><span class="muted">${escapeHtml(destination.currency)}</span></td>\n          <td>${formatTRY(destination.transport.plane || 0)}</td>\n          <td>${formatCurrency(destination.stay.standard, destination.currency)}</td>\n          <td>${formatCurrency(food.mid || destination.foodBase || 0, food.currency || destination.currency)}</td>\n          <td>${escapeHtml(googleText)}<br><span class="muted">Conf: ${Number(snapshot?.confidence || 0).toFixed(2)}</span></td>\n          <td>\n            <div class="inline-actions">\n              <button class="ghost-btn" type="button" data-admin-edit="${escapeAttribute(destination.id)}">Düzenle</button>\n              <button class="ghost-btn" type="button" data-admin-google-update="${escapeAttribute(destination.id)}">Google</button>\n              <button class="ghost-btn" type="button" data-admin-delete="${escapeAttribute(destination.id)}">Sil</button>\n            </div>\n          </td>\n        </tr>\n      `;
    }).join("");
}

async function loadAdminModerationQueue() {
    const container = qs("#moderationList");
    if (!container) return;
    if (!isAdmin()) {
        container.innerHTML = `<p class="muted">Sadece admin görebilir.</p>`;
        return;
    }
    container.innerHTML = `<p class="muted">Yükleniyor...</p>`;
    try {
        const [reviewSnap, topicSnap] = await Promise.all([ db.collection("reviews").orderBy("createdAt", "desc").limit(20).get(), db.collection("topics").orderBy("createdAt", "desc").limit(20).get() ]);
        const rows = [];
        reviewSnap.forEach(doc => {
            const d = doc.data() || {};
            rows.push({
                type: "review",
                id: doc.id,
                user: d.userName || "Kullanıcı",
                text: d.text || "",
                photo: d.photoURL || "",
                userPhoto: d.userPhotoURL || "",
                status: d.status || "published",
                createdAt: getReviewTime(d.createdAt)
            });
        });
        topicSnap.forEach(doc => {
            const d = doc.data() || {};
            rows.push({
                type: "topic",
                id: doc.id,
                user: d.userName || "Kullanıcı",
                text: `${d.title || ""} ${d.body || ""}`.trim(),
                photo: d.photoURL || "",
                userPhoto: d.userPhotoURL || "",
                status: d.status || "published",
                createdAt: getReviewTime(d.createdAt)
            });
        });
        for (const topicDoc of topicSnap.docs) {
            const repliesSnap = await db.collection("topics").doc(topicDoc.id).collection("replies").orderBy("createdAt", "desc").limit(10).get();
            repliesSnap.forEach(r => {
                const d = r.data() || {};
                rows.push({
                    type: "reply",
                    id: `${topicDoc.id}::${r.id}`,
                    user: d.userName || "Kullanıcı",
                    text: d.body || "",
                    photo: d.photoURL || "",
                    userPhoto: d.userPhotoURL || "",
                    status: d.status || "published",
                    createdAt: getReviewTime(d.createdAt)
                });
            });
        }
        rows.sort((a, b) => b.createdAt - a.createdAt);
        const limited = rows.slice(0, 30);
        if (!limited.length) {
            container.innerHTML = `<p class="muted">İçerik bulunamadı.</p>`;
            return;
        }
        container.innerHTML = limited.map(item => `\n      <div class="mini-item" style="align-items:flex-start; gap:10px; flex-direction:column;">\n        <div style="display:flex; gap:10px; width: 100%;">\n          ${item.userPhoto ? `<img src="${escapeAttribute(item.userPhoto)}" alt="Profil" style="width:40px;height:40px;border-radius:50%;object-fit:cover;" />` : `<span class="review-avatar review-avatar-fallback">${escapeHtml(getInitials(item.user))}</span>`}\n        <div style="flex:1;">\n          <strong>${escapeHtml(item.user)} · ${item.type === "review" ? "Yorum" : item.type === "topic" ? "Topluluk" : "Yanıt"}</strong>\n          ${item.status === "pending" ? `<span class="topic-badge" style="margin-left:8px;">Onay bekliyor</span>` : ""}\n          <div class="muted" style="font-size:0.78rem;">${formatReviewDate(item.createdAt)}</div>\n          <p style="margin:6px 0 0;">${escapeHtml((item.text || "").slice(0, 220))}</p>\n        </div>\n        <div class="inline-actions">\n          ${item.status === "pending" ? `<button class="primary-btn" type="button" data-mod-approve="${escapeAttribute(item.id)}" data-mod-type="${escapeAttribute(item.type)}">Onayla</button>` : ""}\n          <button class="ghost-btn" type="button" data-mod-delete="${escapeAttribute(item.id)}" data-mod-type="${escapeAttribute(item.type)}">Kaldır</button>\n        </div>\n        </div>\n        ${item.photo ? `<div class="moderation-photo-preview"><div class="muted" style="font-size:0.78rem;font-weight:800;margin-bottom:6px;">Eklenen fotograf</div><img class="content-photo content-photo-wide" src="${escapeAttribute(item.photo)}" alt="İçerik fotoğrafı" data-lightbox-src="${escapeAttribute(item.photo)}" /></div>` : ""}\n      </div>\n    `).join("");
    } catch (err) {
        console.error("Admin moderation load error:", err);
        container.innerHTML = `<p class="muted">Moderasyon verileri yüklenemedi.</p>`;
    }
}

async function approveModerationItem(type, id) {
    if (!isAdmin() || !type || !id) return;
    try {
        if (type === "review") await db.collection("reviews").doc(id).update({
            status: "published"
        });
        if (type === "topic") await db.collection("topics").doc(id).update({
            status: "published"
        });
        if (type === "reply") {
            const [topicId, replyId] = String(id).split("::");
            if (topicId && replyId) await db.collection("topics").doc(topicId).collection("replies").doc(replyId).update({
                status: "published"
            });
        }
        toast("İçerik onaylandı.", "success");
        await loadAdminModerationQueue();
    } catch (err) {
        console.error("Approve moderation item error:", err);
        toast("İçerik onaylanamadı.", "error");
    }
}

async function deleteModerationItem(type, id) {
    if (!isAdmin() || !type || !id) return;
    if (!window.confirm("Bu içeriği kaldırmak istiyor musun?")) return;
    try {
        if (type === "review") await db.collection("reviews").doc(id).delete();
        if (type === "topic") await db.collection("topics").doc(id).delete();
        if (type === "reply") {
            const [topicId, replyId] = String(id).split("::");
            if (topicId && replyId) await db.collection("topics").doc(topicId).collection("replies").doc(replyId).delete();
        }
        toast("İçerik kaldırıldı.", "success");
        await loadAdminModerationQueue();
    } catch (err) {
        console.error("Delete moderation item error:", err);
        toast("İçerik kaldırılamadı.", "error");
    }
}

function loadAdminForm(id) {
    const destination = state.destinations.find(item => item.id === id);
    if (!destination) return;
    qs("#adminDestinationId").value = destination.id;
    qs("#adminCity").value = destination.city;
    qs("#adminCountry").value = destination.country;
    qs("#adminCurrency").value = destination.currency;
    qs("#adminPlane").value = destination.transport.plane || 0;
    qs("#adminBus").value = destination.transport.bus || 0;
    qs("#adminTrain").value = destination.transport.train || 0;
    qs("#adminStayEconomy").value = destination.stay.economy || 0;
    qs("#adminStayStandard").value = destination.stay.standard || 0;
    qs("#adminStayLuxury").value = destination.stay.luxury || 0;
    const food = destination.foodBudget || normalizeFoodBudget(null, destination.foodBase, destination.currency);
    qs("#adminFoodBudget").value = food.budget || 0;
    qs("#adminFoodMid").value = food.mid || destination.foodBase || 0;
    qs("#adminFoodLuxury").value = food.luxury || 0;
    qs("#adminFoodSource").value = food.source || "manual";
    qs("#adminFoodConfidence").value = food.confidence ?? .55;
    qs("#adminLocal").value = destination.local || 0;
    qs("#adminExtra").value = destination.extra || 0;
    qs("#adminSummary").value = destination.summary;
    renderAdminGoogleSnapshotFields(destination);
}

function renderAdminGoogleSnapshotFields(destination) {
    const snapshot = getRestaurantPriceSnapshot(destination);
    if (qs("#adminGooglePriceLevel")) qs("#adminGooglePriceLevel").value = snapshot?.restaurantPriceLevelAvg ? Number(snapshot.restaurantPriceLevelAvg).toFixed(2) : "";
    if (qs("#adminGoogleSampleCount")) qs("#adminGoogleSampleCount").value = snapshot?.sampleCount || "";
    if (qs("#adminGoogleConfidence")) qs("#adminGoogleConfidence").value = snapshot?.confidence !== undefined ? Number(snapshot.confidence || 0).toFixed(2) : "";
    if (qs("#adminGoogleUpdatedAt")) qs("#adminGoogleUpdatedAt").value = snapshot?.googleUpdatedAt || snapshot?.updatedAt || "";
}

async function updateRestaurantPriceSnapshot(destinationId) {
    if (!isAdmin()) {
        toast("Bu islem icin admin girisi gerekli.", "error");
        return;
    }
    const destination = destinationId
        ? state.destinations.find(item => item.id === destinationId)
        : state.destinations.find(item => item.id === qs("#adminDestinationId")?.value) || state.destinations.find(item => normalizeText(item.city) === normalizeText(qs("#adminCity")?.value));
    if (!destination) {
        toast("Once bir destinasyon sec.", "warning");
        return;
    }
    const coords = DESTINATION_COORDS[destination.id];
    if (!coords) {
        toast("Bu sehir icin merkez koordinati bulunamadi.", "warning");
        return;
    }
    const button = qs("#adminUpdateGooglePlacesBtn");
    if (button) {
        button.disabled = true;
        button.textContent = "Google verisi aliniyor...";
    }
    try {
        const idToken = await auth.currentUser.getIdToken();
        const response = await fetch(RESTAURANT_PRICE_SNAPSHOT_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${idToken}`
            },
            body: JSON.stringify({
                destinationId: destination.id,
                city: destination.city,
                country: destination.country,
                lat: coords[0],
                lng: coords[1],
                force: true
            })
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload?.error || `HTTP ${response.status}`);
        await loadRestaurantPriceSnapshots();
        renderAdminGoogleSnapshotFields(destination);
        renderAdminTable();
        if (state.currentResult?.destination?.id === destination.id) {
            state.currentResult = await calculateTrip({
                destinationId: destination.id,
                originCity: state.currentResult.originCity,
                days: state.currentResult.days,
                people: state.currentResult.people,
                style: state.currentResult.styleKey,
                transport: state.currentResult.transport,
                tripType: "roundTrip"
            });
            renderResult(state.currentResult, qs("#resultCurrency")?.value || "TRY");
        }
        toast(payload.cacheHit ? "Google snapshot cache'den yuklendi." : "Google restoran fiyat seviyesi guncellendi.", "success");
    } catch (err) {
        console.error("Restaurant price snapshot update error:", err);
        toast("Google Places guncellemesi basarisiz: " + (err.message || "Bilinmeyen hata"), "error");
    } finally {
        if (button) {
            button.disabled = false;
            button.textContent = "Google Places ile guncelle";
        }
    }
}

async function deleteDestination(id) {
    if (!isAdmin()) return;
    if (state.destinations.length <= 1) {
        toast("En az bir destinasyon kalmalı.");
        return;
    }
    const destination = state.destinations.find(item => item.id === id);
    if (!destination) return;
    if (!window.confirm(`${destination.city} silinsin mi?`)) return;
    await db.collection("destinations").doc(id).delete();
    await loadDestinations();
    populateDestinationSelect();
    renderAll();
    calculateAndRender();
    toast("Destinasyon silindi.");
}

function resetAdminForm() {
    qs("#adminDestinationForm").reset();
    qs("#adminDestinationId").value = "";
    if (qs("#adminFoodSource")) qs("#adminFoodSource").value = "manual";
    if (qs("#adminFoodConfidence")) qs("#adminFoodConfidence").value = .55;
    [ "#adminGooglePriceLevel", "#adminGoogleSampleCount", "#adminGoogleConfidence", "#adminGoogleUpdatedAt" ].forEach(selector => {
        const el = qs(selector);
        if (el) el.value = "";
    });
}

async function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector("button[type='submit']");
    const status = qs("#contactStatus");
    const messageData = {
        name: qs("#contactName").value.trim(),
        email: qs("#contactEmail").value.trim(),
        message: qs("#contactMessage").value.trim(),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (!messageData.name || !messageData.email || !messageData.message) {
        toast("Lütfen tüm iletişim alanlarını doldurun.", "warning");
        return;
    }
    const contactModeration = await moderateText(messageData.message, "contact_message");
    if (!contactModeration?.ok) {
        toast("Mesajınız içerik kurallarına takıldı. Lütfen düzenleyip tekrar deneyin.", "error");
        return;
    }
    if (button) {
        button.disabled = true;
        button.textContent = "Gönderiliyor...";
    }
    if (status) status.textContent = "";
    try {
        await db.collection("messages").add(messageData);
        if (CONTACT_API_ENDPOINT) {
            await submitContactEmail(messageData);
        }
        form.reset();
        if (status) {
            status.textContent = CONTACT_API_ENDPOINT ? "Mesaj gönderildi. E-posta kutunuza düşecek." : "Mesaj kaydedildi. E-posta servisi ayarlanınca e-posta da gönderilecek.";
        }
        toast(CONTACT_API_ENDPOINT ? "Mesaj gönderildi." : "Mesaj kaydedildi.");
    } catch (err) {
        console.error("Contact submit error:", err);
        if (status) status.textContent = "Mesaj gönderilemedi. Lütfen tekrar deneyin.";
        toast("Mesaj gönderilemedi: " + (err.message || "Bilinmeyen hata"), "error");
    } finally {
        if (button) {
            button.disabled = false;
            button.textContent = "Gönder";
        }
    }
}

function submitContactEmail(messageData) {
    return fetch(CONTACT_API_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: messageData.name,
            email: messageData.email,
            message: messageData.message,
            createdAt: messageData.createdAt
        })
    }).then(response => {
        if (!response.ok) throw new Error(`Contact API HTTP ${response.status}`);
        return response.json();
    });
}

function normalizeDestination(destination) {
    const cData = typeof cityDataMap !== "undefined" && destination.city ? cityDataMap[destination.city] : null;
    const legacyFoodBase = Number(destination.foodBase || destination.foodBudget?.mid || destination.dailyFoodCost || 0);
    const foodBudget = normalizeFoodBudget(destination.foodBudget, legacyFoodBase, destination.currency || "TRY");
    return {
        id: destination.id || slugify(`${destination.city}-${destination.country}`),
        city: destination.city || "Yeni Şehir",
        country: destination.country || "Yeni Ülke",
        currency: destination.currency || "TRY",
        image: destination.image || "assets/wayg-map.svg",
        summary: destination.summary || "Kısa seyahat özeti eklenmedi.",
        tags: Array.isArray(destination.tags) ? destination.tags : [ "rota" ],
        transport: {
            plane: Number(destination.transport?.plane || 0),
            bus: Number(destination.transport?.bus || 0),
            train: Number(destination.transport?.train || 0)
        },
        stay: {
            economy: Number(destination.stay?.economy || 0),
            standard: Number(destination.stay?.standard || 0),
            luxury: Number(destination.stay?.luxury || 0)
        },
        foodBase: legacyFoodBase,
        foodBudget: foodBudget,
        local: Number(destination.local || 0),
        extra: Number(destination.extra || 0),
        hardcodedEvents: cData?.events || [],
        hardcodedAttractions: cData?.attractions || [],
        hardcodedTips: cData?.tips || ""
    };
}

function normalizeFoodBudget(foodBudget, fallbackFoodBase = 0, currency = "TRY") {
    const mid = Number(foodBudget?.mid || fallbackFoodBase || 0);
    const budget = Number(foodBudget?.budget || (mid ? mid * .85 : 0));
    const luxury = Number(foodBudget?.luxury || (mid ? mid * 1.85 : 0));
    return {
        budget: Math.round(budget),
        mid: Math.round(mid),
        luxury: Math.round(luxury),
        currency: foodBudget?.currency || currency || "TRY",
        source: foodBudget?.source || (foodBudget ? "manual" : "legacy-foodBase"),
        confidence: Number(foodBudget?.confidence ?? (mid ? .55 : .25)),
        updatedAt: foodBudget?.updatedAt || null
    };
}

function getAvailableTransport(destination, requested) {
    if (destination.transport[requested]) return requested;
    return getCheapestTransport(destination);
}

function getCheapestTransport(destination) {
    const available = Object.entries(destination.transport).filter(([, value]) => value > 0);
    if (!available.length) return "plane";
    return available.sort((a, b) => a[1] - b[1])[0][0];
}

function getTransportLabel(key) {
    if (state.lang === "en") {
        return {
            plane: "Flight",
            bus: "Bus",
            train: "Train"
        }[key] || "Transit";
    }
    return {
        plane: "Uçak",
        bus: "Otobüs",
        train: "Tren"
    }[key] || "Ulaşım";
}


function getImageForCity(city) {
    const normalized = normalizeText(city);
    const map = {
        paris: "assets/city-paris.svg",
        tokyo: "assets/city-tokyo.svg",
        roma: "assets/city-rome.svg",
        dubai: "assets/city-dubai.svg",
        kapadokya: "assets/city-cappadocia.svg",
        amsterdam: "assets/city-amsterdam.svg"
    };
    return map[normalized] || "assets/wayg-map.svg";
}

function toTry(amount, currency) {
    const rate = rates[currency]?.rate || 1;
    return amount * rate;
}

function formatTRY(value) {
    return new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: "TRY",
        maximumFractionDigits: 0
    }).format(Number(value) || 0);
}

function formatCurrency(value, currency) {
    return new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: currency,
        maximumFractionDigits: currency === "JPY" ? 0 : 0
    }).format(Number(value) || 0);
}

function clampNumber(value, min, max) {
    const clean = Number.isFinite(value) ? value : min;
    return Math.min(Math.max(clean, min), max);
}

function readStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : cloneValue(fallback);
    } catch {
        return cloneValue(fallback);
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function normalizeText(value) {
    return String(value || "").toLowerCase().replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function slugify(value) {
    return normalizeText(value).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
    return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
    return escapeHtml(value).replace(/`/g, "&#096;");
}

function cloneValue(value) {
    if (typeof structuredClone === "function") {
        return structuredClone(value);
    }
    return JSON.parse(JSON.stringify(value));
}

function makeId() {
    return globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

function toggleExploreSearchPanel(visible) {
    const form = qs("#exploreForm");
    const panel = form?.closest(".tool-panel");
    if (!panel) return;
    panel.style.display = visible ? "" : "none";
}

function renderExplorePage(filterDate) {
    toggleExploreSearchPanel(true);
    const results = qs("#exploreResults");
    const isShowingDetails = !!results.querySelector(".explore-results-layout");
    const isShowingList = !!results.querySelector(".upcoming-events-default");
    const lastDate = results.dataset.lastDate;
    if (isShowingDetails || !isShowingList || lastDate !== filterDate || !results.innerHTML.trim() || results.querySelector(".empty-state")) {
        results.dataset.lastDate = filterDate || "";
        const citiesWithEvents = state.destinations.filter(d => d.hardcodedEvents && d.hardcodedEvents.length > 0);
        const monthNames = [ "", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık" ];
        const seasonMap = {
            "İlkbahar": [ 3, 4, 5 ],
            Sonbahar: [ 9, 10, 11 ],
            Yaz: [ 6, 7, 8 ],
            "Kış": [ 12, 1, 2 ]
        };
        function eventMatchesDate(ev, dateVal) {
            if (!dateVal) return true;
            const [year, monthStr] = dateVal.split("-");
            const month = parseInt(monthStr, 10);
            const monthName = monthNames[month];
            const when = (ev.date?.when || "").toLowerCase();
            if (when.includes(monthName.toLowerCase())) return true;
            for (const [season, months] of Object.entries(seasonMap)) {
                if (when.includes(season.toLowerCase()) && months.includes(month)) return true;
            }
            return false;
        }
        const filteredCities = citiesWithEvents.map(dest => ({
            ...dest,
            filteredEvents: dest.hardcodedEvents.filter(ev => eventMatchesDate(ev, filterDate))
        })).filter(dest => dest.filteredEvents.length > 0);
        const label = filterDate ? `📅 ${monthNames[parseInt(filterDate.split("-")[1], 10)]} Ayında Etkinlikler` : "🔎 Yaklaşan Etkinliklerle Öne Çıkan Şehirler";
        const subLabel = filterDate ? `Seçilen ay için etkinliği olan şehirler listeleniyor.` : "Keşfetmek istediğiniz bir şehri yukarıdaki arama kutusundan arayın veya aşağıdaki şehirlerden birine tıklayın.";
        const emptyMsg = filterDate && filteredCities.length === 0 ? `<div class="empty-state">Seçilen tarihte etkinlik bulunamadı. Farklı bir ay deneyin!</div>` : "";
        results.innerHTML = `\n      <div class="upcoming-events-default">\n        <div class="explore-section-header">\n          <h3>${label}</h3>\n          <p class="muted">${subLabel}</p>\n        </div>\n        ${emptyMsg}\n        <div class="upcoming-cities-grid">\n          ${filteredCities.map(dest => `\n            <div class="upcoming-city-card" onclick="renderExploreResults('${escapeAttribute(dest.city)}')" style="cursor:pointer;">\n              <div class="upcoming-city-img" style="background-image:url('${escapeAttribute(dest.image)}')"></div>\n              <div class="upcoming-city-body">\n                <div class="upcoming-city-title">\n                  <span class="upcoming-flag">🌍</span>\n                  <strong>${escapeHtml(dest.city)}</strong>\n                  ${state.ratingCache?.[dest.id]?.avg ? `<span class="rating">★ ${state.ratingCache[dest.id].avg}</span>` : ""}\n                  <span class="upcoming-country muted">${escapeHtml(dest.country)}</span>\n                </div>\n                <ul class="upcoming-events-list">\n                  ${dest.filteredEvents.slice(0, 2).map(ev => `\n                    <li>\n                      <span class="event-dot">🎪</span>\n                      <span>${escapeHtml(ev.title)}</span>\n                      <span class="event-when muted">${escapeHtml(ev.date?.when || "")}</span>\n                    </li>\n                  `).join("")}\n                </ul>\n                <button class="ghost-btn explore-city-btn" type="button">Şehri Keşfet →</button>\n              </div>\n            </div>\n          `).join("")}\n        </div>\n      </div>\n    `;
        const missingRatings = filteredCities.some(dest => !state.ratingCache?.[dest.id]);
        if (missingRatings) {
            Promise.all(filteredCities.slice(0, 12).map(async dest => {
                state.ratingCache[dest.id] = await getAverageRating(dest.id);
            })).then(() => renderExplorePage(filterDate)).catch(() => {});
        }
    }
}

function getExploreCitySuggestions(query) {
    const term = normalizeText(query || "");
    if (term.length < 2) return [];
    return state.destinations.filter(dest => normalizeText(`${dest.city} ${dest.country}`).includes(term)).slice(0, 8);
}

function handleExploreCityInput() {
    const input = qs("#exploreCityInput");
    const panel = qs("#exploreCitySuggestions");
    if (!input || !panel) return;
    const suggestions = getExploreCitySuggestions(input.value);
    if (!suggestions.length) {
        panel.classList.add("is-hidden");
        panel.innerHTML = "";
        return;
    }
    panel.innerHTML = suggestions.map(dest => `\n    <button class="explore-suggestion-item" type="button" data-explore-city="${escapeAttribute(dest.city)}" role="option">\n      <span>\n        <strong>${escapeHtml(dest.city)}</strong>\n        <small>${escapeHtml(dest.country)}</small>\n      </span>\n    </button>\n  `).join("");
    panel.classList.remove("is-hidden");
}

function selectExploreCity(city) {
    const input = qs("#exploreCityInput");
    const panel = qs("#exploreCitySuggestions");
    if (input) input.value = city;
    if (panel) panel.classList.add("is-hidden");
    input?.focus();
}

async function handleExploreSubmit(event) {
    event.preventDefault();
    const city = qs("#exploreCityInput").value.trim();
    const dateInput = qs("#exploreDateInput");
    const dateVal = dateInput?.value || "";
    if (dateInput?.min && dateVal && dateVal < dateInput.min) {
        toast("Geçmiş ay seçilemez.");
        dateInput.value = dateInput.min;
        return;
    }
    if (city) {
        await renderExploreResults(city, dateVal);
    } else {
        renderExplorePage(dateVal);
    }
}

async function renderExploreResults(city, filterDate) {
    toggleExploreSearchPanel(false);
    const container = qs("#exploreResults");
    container.innerHTML = `<div class="loading-shimmer" style="height: 400px; border-radius: var(--radius-md);"></div>`;
    try {
        const destObj = state.destinations.find(d => d.city.toLowerCase() === city.toLowerCase());
        let allEvents = destObj?.hardcodedEvents || [];
        let attractions = destObj?.hardcodedAttractions || [];
        let tips = destObj?.hardcodedTips || "";
        const monthNames = [ "", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık" ];
        const seasonMap = {
            "İlkbahar": [ 3, 4, 5 ],
            Sonbahar: [ 9, 10, 11 ],
            Yaz: [ 6, 7, 8 ],
            "Kış": [ 12, 1, 2 ]
        };
        function eventMatchesDate(ev, dateVal) {
            if (!dateVal) return true;
            const [year, monthStr] = dateVal.split("-");
            const month = parseInt(monthStr, 10);
            const monthName = monthNames[month];
            const when = (ev.date?.when || "").toLowerCase();
            if (when.includes(monthName.toLowerCase())) return true;
            for (const [season, months] of Object.entries(seasonMap)) {
                if (when.includes(season.toLowerCase()) && months.includes(month)) return true;
            }
            return false;
        }
        let events = allEvents.filter(ev => eventMatchesDate(ev, filterDate));
        const dateLabel = filterDate ? ` – ${monthNames[parseInt(filterDate.split("-")[1], 10)]} Filtresi` : "";
        const costs = await fetchTeleportCosts(city);
        const [exploreReviews, exploreRating] = await Promise.all([ destObj?.id ? loadReviews(destObj.id) : Promise.resolve([]), destObj?.id ? getAverageRating(destObj.id) : Promise.resolve({
            avg: null,
            count: 0
        }) ]);
        container.innerHTML = `\n      <div class="explore-results-layout">\n        <div class="explore-header-card">\n          <button class="ghost-btn" type="button" onclick="renderExplorePage(qs('#exploreDateInput')?.value || '')" style="margin-bottom:10px;">Keşfe Geri Dön</button>\n          <h2>${escapeHtml(city)} Hakkında Bilgiler${escapeHtml(dateLabel)}</h2>\n          <p class="muted">${filterDate ? "Seçilen aya göre etkinlikler filtrelendi." : "Tüm etkinlikler ve gezilecek yerler listeleniyor."}</p>\n          ${exploreRating?.avg ? `<div class="review-avg" style="margin-top:8px;">★ ${exploreRating.avg} <span class="muted">(${exploreRating.count} yorum)</span></div>` : ""}\n\n        <div class="explore-grid">\n          <div class="explore-card">\n            <h4>📅 Yaklaşan Etkinlikler</h4>\n            <div class="mini-list">\n              ${events.length ? events.map(e => `\n                <div class="mini-item">\n                  <strong>${escapeHtml(e.title)}</strong>\n                  <span class="date">${escapeHtml(e.date?.when || "Belirsiz")}</span>\n                </div>\n              `).join("") : `<p class="muted">Yakın zamanda etkinlik bulunamadı.</p>`}\n            </div>\n          </div>\n\n          <div class="explore-card">\n            <h4>📍 Görülmesi Gereken Yerler</h4>\n            <div class="mini-list">\n              ${attractions.length ? attractions.map(a => `\n                <div class="mini-item">\n                  <strong>${escapeHtml(a.title || a.name)}</strong>\n                  <span class="rating">⭐ ${a.rating || "N/A"}</span>\n                </div>\n              `).join("") : `<p class="muted">Bilgi bulunamadı.</p>`}\n            </div>\n          </div>\n\n          <div class="explore-card full-width">\n            <h4>💡 Şehir İpuçları & Öneriler</h4>\n            <p class="tips-text">${tips || "Şehir hakkında güncel ipucu bulunamadı."}</p>\n          </div>\n        </div>\n      </div>\n    `;
        if (destObj?.id) {
            container.insertAdjacentHTML("beforeend", reviewsHTML(exploreReviews, destObj.id));
            const reviewForm = qs(`#reviewForm-${destObj.id}`, container);
            if (reviewForm) {
                reviewForm.addEventListener("submit", async e => {
                    e.preventDefault();
                    const ratingInput = reviewForm.querySelector(`input[name="rrating-${destObj.id}"]:checked`);
                    const textInput = reviewForm.querySelector("textarea");
                    const rating = ratingInput ? Number(ratingInput.value) : 0;
                    const text = textInput?.value?.trim();
                    if (!rating) {
                        toast("L?tfen y?ld?z se?in.", "warning");
                        return;
                    }
                    if (!text || text.length < 3) {
                        toast("Yorum en az 3 karakter olmal?.", "warning");
                        return;
                    }
                    const photoFile = reviewForm.querySelector('input[name="photo"]')?.files?.[0];
                    const photoURL = photoFile ? await compressImage(photoFile, 900, 900) : "";
                    const result = await saveReview(destObj.id, rating, text, photoURL);
                    if (result.success) {
                        delete state.ratingCache[destObj.id];
                        updateLikedDestinationPreference(destObj.id, rating);
                        renderPersonalizedRecommendations();
                        await renderExploreResults(city, filterDate);
                    } else {
                        toast(result.error || "Yorum g?nderilemedi.", "error");
                    }
                });
            }
        }
    } catch (err) {
        console.error("Explore error:", err);
        container.innerHTML = `\n      <div class="empty-state">\n        <p>Şehir bilgileri çekilirken bir hata oluştu.</p>\n        <p class="muted" style="font-size:0.8rem; margin-top:8px;">Hata detayı: ${escapeHtml(err.message)}</p>\n        <button class="ghost-btn" onclick="renderExploreResults('${escapeAttribute(city)}')" style="margin-top:12px;">Tekrar Dene</button>\n      </div>\n    `;
    }
}

async function renderCommunity(category = "all") {
    const list = qs("#topicList");
    if (!list) return;
    qsa(".cat-link").forEach(btn => btn.classList.toggle("is-active", btn.dataset.cat === category));
    list.innerHTML = `<div class="loading-shimmer" style="height:100px; margin-bottom:12px; border-radius:12px;"></div>`.repeat(3);
    try {
        let query = db.collection("topics").where("status", "==", "published");
        if (category !== "all") query = query.where("category", "==", category);
        const snapshot = await query.get();
        let topics = snapshot.docs.map(d => ({
            id: d.id,
            ...d.data()
        }));
        topics.sort((a, b) => {
            const dateA = a.createdAt?.seconds || 0;
            const dateB = b.createdAt?.seconds || 0;
            return dateB - dateA;
        });
        if (topics.length === 0) {
            list.innerHTML = `<div class="empty-state" style="padding:40px; text-align:center;">\n        <p class="muted">Henüz bu kategoride başlık yok. İlkini sen başlat!</p>\n      </div>`;
        } else {
            list.innerHTML = topics.map(t => `\n        <div class="topic-card" onclick="openTopicDetail('${t.id}')">\n          <div class="topic-header">\n            <span class="topic-badge">${escapeHtml(t.category)}</span>\n            <span class="muted" style="font-size:0.75rem;">${t.createdAt ? new Date(t.createdAt.seconds * 1e3).toLocaleDateString("tr-TR") : "Yeni"}</span>\n          </div>\n          <div class="topic-title">${escapeHtml(t.title)}</div>\n          <div class="topic-meta">\n            <span>👤 ${escapeHtml(t.userName || "Gezgin")}</span>\n            <span>💬 ${t.replyCount || 0} Yanıt</span>\n          </div>\n        </div>\n      `).join("");
        }
    } catch (err) {
        console.error("Community load error:", err);
        list.innerHTML = `<p class="error">Topluluk verileri yüklenemedi.</p>`;
    }
}

window.filterCommunity = cat => renderCommunity(cat);

async function openTopicDetail(topicId) {
    toast("Başlık detayları yakında eklenecek! Şimdilik sadece liste aktif.", "info");
}

document.addEventListener("click", e => {
    const exploreCityBtn = e.target.closest("[data-explore-city]");
    if (exploreCityBtn) {
        selectExploreCity(exploreCityBtn.dataset.exploreCity);
        return;
    }
    if (!e.target.closest("#exploreCityInput") && !e.target.closest("#exploreCitySuggestions")) {
        qs("#exploreCitySuggestions")?.classList.add("is-hidden");
    }
    const categoryBtn = e.target.closest("[data-topic-category]");
    if (categoryBtn) {
        const form = categoryBtn.closest("form");
        const input = form?.querySelector("input[name='category']");
        if (input) input.value = categoryBtn.dataset.topicCategory;
        qsa("[data-topic-category]", form).forEach(btn => {
            const isActive = btn === categoryBtn;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-checked", String(isActive));
        });
        return;
    }
    const catBtn = e.target.closest(".cat-link");
    if (false && catBtn) renderCommunity(catBtn.dataset.cat);
    if (false && e.target.id === "newTopicBtn") {
        const user = getCurrentUser();
        if (!user) {
            toast("Başlık açmak için giriş yapmalısınız.", "warning");
            return;
        }
        toast("Yeni başlık oluşturma formu yakında aktif edilecek!", "info");
    }
});

function findAssistantDestination(city) {
    if (!city || !String(city).trim()) return null;
    const normalized = normalizeText(city);
    return state.destinations.find(destination => normalizeText(destination.city) === normalized || normalizeText(`${destination.city} ${destination.country}`).includes(normalized) || normalized.includes(normalizeText(destination.city))) || state.destinations.find(destination => normalizeText(destination.city).includes(normalized) || normalizeText(destination.country).includes(normalized));
}

function getAssistantIntent(question) {
    const text = normalizeText(question);
    if (/^(selam|merhaba|hello|hi|hey|naber|nasilsin|nasilsin\\??|iyi misin)/.test(text)) return "chat";
    if (/(vize|pasaport|evrak|schengen)/.test(text)) return "vize";
    if (/(butce|para|maliyet|pahali|ucuz|harca|fiyat)/.test(text)) return "budget";
    if (/(ulasim|metro|tren|otobus|havaalani|kart|taksi)/.test(text)) return "transport";
    if (/(gez|rota|plan|gun|nereleri|gorme|aktivite)/.test(text)) return "plan";
    if (/(otel|konak|kal|mahalle|bolge)/.test(text)) return "stay";
    if (/(yemek|restoran|kahve|market)/.test(text)) return "food";
    return "general";
}

function destinationDailyCost(destination) {
    const stay = destination.stay?.standard || destination.stay?.economy || 0;
    const dailyBase = stay + (destination.foodBase || 0) + (destination.local || 0) + (destination.extra || 0);
    return destination.currency === "TRY" ? dailyBase : toTry(dailyBase, destination.currency);
}

function generateLocalAssistantAnswer(city, question) {
    const destination = findAssistantDestination(city);
    const intent = getAssistantIntent(question);
    const isEn = state.lang === "en";
    
    if (intent === "chat") {
        if (destination) {
            const d = getTranslatedDestination(destination);
            return {
                city: d.city,
                answer: isEn 
                    ? [ `Hello! I can help you with the route, budget, visa, accommodation, or food for ${d.city}.`, "What are you curious about?" ]
                    : [ `Merhaba! ${destination.city} için rota, bütçe, vize, konaklama veya yemek konusunda sana yardımcı olabilirim.`, "Neyi merak ediyorsun?" ]
            };
        } else {
            return {
                city: "WAYG AI",
                answer: isEn
                    ? [ "Hello, I'm doing well; ready to talk about travel plans.", "Feel free to ask questions even without selecting a city. I can help with budget, route, visa, transport, or accommodation." ]
                    : [ "Merhaba, iyiyim; seyahat planı konuşmaya hazırım.", "İstersen şehir seçmeden de sorabilirsin. Bütçe, rota, vize, ulaşım veya konaklama konusunda yardımcı olurum." ]
            };
        }
    }
    if (!destination) {
        const suggestions = state.destinations.slice(0, 5).map(d => {
            const trans = getTranslatedDestination(d);
            return trans.city;
        }).join(", ");
        return {
            city: city || (isEn ? "General" : "Genel"),
            answer: isEn
                ? [ `This city is not matched in WAYG destination data currently.`, `For now, if you select one of the registered cities like ${suggestions}, I can give more precise answers.`, `Still, a general tip: if you write travel duration, budget, season, and interest together, the route recommendation will be more accurate.` ]
                : [ `Bu şehir şu an WAYG destinasyon verilerinde net eşleşmedi.`, `Şimdilik ${suggestions} gibi kayıtlı şehirlerden birini seçersen daha nokta atışı cevap verebilirim.`, `Yine de genel öneri: seyahat süresi, bütçe, mevsim ve ilgi alanını birlikte yazarsan rota daha sağlıklı çıkar.` ]
        };
    }
    const d = getTranslatedDestination(destination);
    const dailyTRY = destinationDailyCost(destination);
    const tags = d.tags?.length ? d.tags.join(", ") : (isEn ? "city exploration" : "şehir keşfi");
    const transportOptions = Object.entries(destination.transport || {})
        .filter(([, value]) => Number(value) > 0)
        .map(([key]) => {
            if (isEn) {
                return key === "plane" ? "flight" : key === "bus" ? "bus" : "train";
            }
            return getTransportLabel(key);
        }).join(", ") || (isEn ? "flight" : "uçak");
        
    const base = isEn
        ? [ `${d.city}, ${d.country} profile: ${d.summary}`, `Featured styles: ${tags}. Available transport modes: ${transportOptions}.` ]
        : [ `${destination.city}, ${destination.country} için profil: ${destination.summary}`, `Öne çıkan tarzlar: ${tags}. Ulaşım tarafında uygun seçenekler: ${transportOptions}.` ];
        
    const byIntent = isEn ? {
        vize: [ "The final decision on visas and passports depends on your citizenship, passport type, and length of stay; check the official consulate pages.", "Quick checklist: passport validity, accommodation booking, return ticket, travel insurance, and proof of daily funds." ],
        budget: [ `You can estimate a standard daily cost of around ${formatTRY(dailyTRY)}; flights/main transit are not included.`, "To save money, choose accommodation close to transit but slightly outside the main tourist hubs, check for local transit cards, and book restaurants in advance during peak hours." ],
        transport: [ "For local transit, public transport cards or multi-trip tickets are usually the best choice; walking short distances saves a lot.", `For main transit, WAYG data shows ${transportOptions} options; choose the cheapest for budget, or flights if time is limited.` ],
        plan: [ "Dedicate your first day to the city center and iconic highlights; spend the second on museum and neighborhood exploration, and the third on relaxed local experiences.", d.hardcodedTips || "Avoid overpacking your days; leave some free time and focus on one main area per day." ],
        stay: [ "For accommodation, choosing areas with easy transit connections to the center usually offers the best balance.", "For budget trips, search for hostels or apartments; for comfortable trips, look for hotels with strong transit links and breakfast included." ],
        food: [ "For dining, target spots a street or two away from tourist squares; price and quality are usually better.", `Daily food budget starts around ${formatCurrency(destination.foodBase || 0, destination.currency)} based on WAYG data, and goes up based on style.` ],
        general: [ d.hardcodedTips || "The best approach for this route is to plan your budget, duration, and interests together.", "If you clarify your question (like asking about daily route, budget, or transit), I can give a more specific answer." ]
    } : {
        vize: [ `Vize/pasaport konusunda kesin karar ülke, pasaport türü ve kalış süresine göre değişir; resmi konsolosluk sayfasından kontrol etmelisin.`, `Pratik liste: pasaport geçerlilik süresi, konaklama rezervasyonu, gidiş-dönüş ulaşım kanıtı, seyahat sigortası ve günlük bütçe kanıtı.` ],
        budget: [ `Orta seviye günlük tahmin yaklaşık ${formatTRY(dailyTRY)} civarında düşünebilirsin; uçuş/ana ulaşım buna dahil değil.`, `Tasarruf için konaklamayı merkeze yakın ama ana turistik bölgenin bir tık dışında seç, toplu taşıma kartı bak ve popüler saatlerde restoran rezervasyonu yap.` ],
        transport: [ `Şehir içi için ilk tercih toplu taşıma kartı/çoklu bilet olmalı; kısa mesafelerde yürüyüş çoğu rotada maliyeti ciddi düşürür.`, `Ana ulaşımda WAYG verisine göre ${transportOptions} seçenekleri görünüyor; bütçeye göre en ucuzunu, zaman kısıtlıysa uçağı seç.` ],
        plan: [ `İlk günü merkeze ve simge noktalara ayır; ikinci günü müze/mahalle keşfi, üçüncü günü daha sakin yerel deneyim şeklinde planla.`, destination.hardcodedTips || `Günleri çok doldurma; her gün bir ana bölge ve bir esnek aktivite bırakmak daha rahat olur.` ],
        stay: [ `Konaklamada merkeze ulaşımı kolay, toplu taşıma hattına yakın bölgeleri seçmek genelde en iyi dengeyi verir.`, `Ekonomik seyahatte oda yerine apart/hostel, konfor odaklı seyahatte kahvaltı ve ulaşım bağlantısı güçlü oteller daha mantıklı.` ],
        food: [ `Yemek için turistik meydanların hemen içi yerine bir iki sokak dışını hedefle; fiyat/kalite genelde daha iyi olur.`, `Günlük yemek bütçesi için WAYG tabanı ${formatCurrency(destination.foodBase || 0, destination.currency)} civarında başlıyor, seyahat tarzına göre artar.` ],
        general: [ destination.hardcodedTips || `Bu rota için en iyi yaklaşım bütçe, süre ve ilgi alanını birlikte planlamak.`, `Sorunu biraz daha netleştirirsen günlük rota, bütçe veya ulaşım özelinde daha kesin bir cevap çıkarabilirim.` ]
    };
    return {
        city: d.city,
        answer: [ ...base, ...byIntent[intent] || byIntent.general ]
    };
}

function renderMarkdown(text) {
    if (!text) return "";
    const lines = text.split("\n");
    const result = [];
    let inList = false;
    const processInline = str => str.replace(/\*\*(.+?)\*\*|__(.+?)__/g, (_, a, b) => `<strong>${a || b}</strong>`).replace(/\*([^*]+)\*|_([^_]+)_/g, (_, a, b) => `<em>${a || b}</em>`).replace(/`([^`]+)`/g, (_, c) => `<code>${escapeHtml(c)}</code>`);
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();
        if (!trimmed) {
            if (inList) {
                result.push("</ul>");
                inList = false;
            }
            continue;
        }
        if (/^#{1,3}\s/.test(trimmed)) {
            if (inList) {
                result.push("</ul>");
                inList = false;
            }
            const level = (trimmed.match(/^(#{1,3})/)?.[1] || "#").length;
            const headingText = processInline(escapeHtml(trimmed.replace(/^#{1,3}\s*/, "")));
            result.push(`<h${Math.min(level + 2, 5)} class="ai-md-heading">${headingText}</h${Math.min(level + 2, 5)}>`);
            continue;
        }
        if (/^[-*•]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed)) {
            if (!inList) {
                result.push('<ul class="ai-md-list">');
                inList = true;
            }
            const itemText = processInline(escapeHtml(trimmed.replace(/^[-*•\d.]+\s*/, "")));
            result.push(`<li>${itemText}</li>`);
            continue;
        }
        if (inList) {
            result.push("</ul>");
            inList = false;
        }
        result.push(`<p>${processInline(escapeHtml(trimmed))}</p>`);
    }
    if (inList) result.push("</ul>");
    return result.join("\n");
}

function assistantAnswerHTML(result) {
    let rawText;
    if (Array.isArray(result.answer)) {
        rawText = result.answer.join("\n\n");
    } else {
        rawText = String(result.answer || "");
    }
    return renderMarkdown(rawText);
}

function appendAssistantMessage(role, html, extraClass = "") {
    const answerBox = qs("#aiAssistantAnswer");
    if (!answerBox) return null;
    answerBox.classList.remove("is-hidden");
    const row = document.createElement("div");
    row.className = `ai-chat-row ${role === "user" ? "is-user" : "is-ai"} ${extraClass}`.trim();
    row.innerHTML = `\n    <div class="ai-chat-avatar">${role === "user" ? "Sen" : "AI"}</div>\n    <div class="ai-chat-bubble">${html}</div>\n  `;
    answerBox.appendChild(row);
    answerBox.scrollTop = answerBox.scrollHeight;
    return row;
}

function typingBubbleHTML() {
    return `<span class="ai-typing"><i></i><i></i><i></i></span>`;
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function toggleAssistantPanel(forceOpen) {
    const panel = qs("#aiAssistantPanel");
    const toggle = qs("#aiAssistantToggle");
    if (!panel || !toggle) return;
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : panel.classList.contains("is-hidden");
    panel.classList.toggle("is-hidden", !shouldOpen);
    toggle.classList.toggle("is-active", shouldOpen);
    toggle.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) {
        setTimeout(() => qs("#aiQuestionInput")?.focus(), 80);
        initAIPanelControls();
    }
}

function initAIPanelControls() {
    const panel = qs("#aiAssistantPanel");
    if (!panel || panel._controlsInited) return;
    panel._controlsInited = true;
    const expandBtn = qs("#aiAssistantExpand");
    if (expandBtn) {
        expandBtn.addEventListener("click", () => {
            const isExpanded = panel.classList.toggle("is-expanded");
            expandBtn.setAttribute("aria-label", isExpanded ? "Paneli küçült" : "Paneli büyüt");
            expandBtn.title = isExpanded ? "Küçült" : "Büyüt";
            panel.style.width = "";
            panel.style.maxHeight = "";
        });
    }
    const handle = qs("#aiPanelResizeHandle");
    if (!handle) return;
    let startX, startY, startW, startH;
    handle.addEventListener("mousedown", e => {
        e.preventDefault();
        startX = e.clientX;
        startY = e.clientY;
        startW = panel.offsetWidth;
        startH = panel.offsetHeight;
        const onMove = ev => {
            const dw = startX - ev.clientX;
            const dh = startY - ev.clientY;
            const newW = Math.max(280, Math.min(startW + dw, window.innerWidth - 32));
            const newH = Math.max(320, Math.min(startH + dh, window.innerHeight - 110));
            panel.style.width = newW + "px";
            panel.style.maxHeight = newH + "px";
            panel.classList.remove("is-expanded");
        };
        const onUp = () => {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseup", onUp);
        };
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
    });
    handle.addEventListener("touchstart", e => {
        const touch = e.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        startW = panel.offsetWidth;
        startH = panel.offsetHeight;
        const onMove = ev => {
            const t = ev.touches[0];
            const dw = startX - t.clientX;
            const dh = startY - t.clientY;
            const newW = Math.max(280, Math.min(startW + dw, window.innerWidth - 20));
            const newH = Math.max(320, Math.min(startH + dh, window.innerHeight - 100));
            panel.style.width = newW + "px";
            panel.style.maxHeight = newH + "px";
            panel.classList.remove("is-expanded");
        };
        const onEnd = () => {
            handle.removeEventListener("touchmove", onMove);
            handle.removeEventListener("touchend", onEnd);
        };
        handle.addEventListener("touchmove", onMove, {
            passive: true
        });
        handle.addEventListener("touchend", onEnd);
    }, {
        passive: true
    });
}

async function askCommunityAssistant(city, question) {
    if (!AI_ASSISTANT_ENDPOINT) throw new Error("assistant-unavailable");
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
        throw new Error("auth-required");
    }
    const idToken = await firebaseUser.getIdToken();
    try {
        const res = await fetch(AI_ASSISTANT_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${idToken}`
            },
            body: JSON.stringify({
                city: city,
                question: question,
                history: state.assistantHistory.slice(-8)
            })
        });
        if (res.status === 429) {
            const limitData = await res.json().catch(() => ({}));
            return {
                city: "WAYG AI",
                answer: [ `Bugünkü ${limitData.limit || 15} AI mesaj hakkını doldurdun.`, "İstersen yarın tekrar devam edebilirsin. İleride pro üyelikle bu limiti artıracağız." ]
            };
        }
        if (!res.ok) {
            if (res.status === 401) throw new Error("auth-required");
            if (res.status === 503) throw new Error("assistant-temporary-unavailable");
            throw new Error(`assistant-http-${res.status}`);
        }
        const data = await res.json();
        if (!data?.answer) throw new Error("assistant response missing");
        return {
            city: data.city || city,
            answer: Array.isArray(data.answer) ? data.answer : [ String(data.answer) ]
        };
    } catch (error) {
        if (error.message === "auth-required") throw error;
        throw error;
    }
}

async function handleCommunityAssistantSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const question = String(new FormData(form).get("question") || "").trim();
    if (!question) {
        qs("#aiQuestionInput")?.focus();
        return;
    }
    if (!getCurrentUser()) {
        showPage("auth");
        toast("WAYG AI kullanmak icin giris yapmalisiniz.", "warning");
        return;
    }
    const sendBtn = form.querySelector(".ai-send-btn");
    if (sendBtn) {
        sendBtn.disabled = true;
    }
    const welcome = qs(".ai-chat-welcome");
    if (welcome) welcome.remove();
    appendAssistantMessage("user", escapeHtml(question));
    state.assistantHistory.push({
        role: "user",
        text: question
    });
    const textarea = form.querySelector("[name=question]");
    if (textarea) {
        textarea.value = "";
        textarea.style.height = "auto";
    }
    const typingRow = appendAssistantMessage("ai", typingBubbleHTML(), "is-typing");
    try {
        await wait(750);
        const result = await askCommunityAssistant("", question);
        if (typingRow) typingRow.remove();
        appendAssistantMessage("ai", assistantAnswerHTML(result));
        state.assistantHistory.push({
            role: "model",
            text: Array.isArray(result.answer) ? result.answer.join("\n") : String(result.answer || "")
        });
        state.assistantHistory = state.assistantHistory.slice(-12);
    } catch (err) {
        console.error("Community assistant error:", err);
        if (typingRow) typingRow.remove();
        const msg = err?.message === "auth-required" ? "Oturum gerekli. Lütfen tekrar giriş yapın." : err?.message === "assistant-temporary-unavailable" ? "AI servisi geçici olarak kullanılamıyor. Lütfen biraz sonra tekrar deneyin." : "AI asistan şu an cevap veremedi.";
        appendAssistantMessage("ai", `<p class="error">${escapeHtml(msg)}</p>`);
    } finally {
        const sendBtn = form.querySelector(".ai-send-btn");
        if (sendBtn) sendBtn.disabled = false;
    }
}

const COMMUNITY_CATEGORIES = {
    all: "Hepsi",
    vize: "Vize & Pasaport",
    konaklama: "Konaklama",
    ulasim: "Ulaşım",
    oneriler: "Tavsiyeler"
};

function formatCommunityDate(value) {
    const time = getReviewTime(value);
    if (!time) return state.lang === "tr" ? "Yeni" : "New";
    const locale = state.lang === "tr" ? "tr-TR" : "en-US";
    return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(new Date(time));
}

function openCommunityModal(html) {
    const modal = qs("#destinationModal");
    const body = qs("#modalBody");
    if (!modal || !body) return;
    body.innerHTML = html;
    modal.classList.remove("is-hidden");
}

function communityTrustHTML(item, replies = null) {
    const chips = [];
    const isEn = state.lang === "en";
    if (item.userId) chips.push(isEn ? "Member" : "Üye");
    if (item.photoURL) chips.push(isEn ? "With Photo" : "Fotoğraflı");
    const replyCount = replies == null ? Number(item.replyCount || 0) : replies.length;
    if (replyCount >= 3) chips.push(isEn ? "Active discussion" : "Aktif tartışma");
    if (getReviewTime(item.createdAt)) chips.push(isEn ? "Date verified" : "Tarih doğrulandı");
    return chips.length ? `<div class="trust-chip-row">${chips.map(chip => `<span class="trust-chip">${escapeHtml(chip)}</span>`).join("")}</div>` : "";
}

async function renderCommunity(category = state.communityCategory || "all") {
    const list = qs("#topicList");
    if (!list) return;
    state.communityCategory = category;
    qsa(".cat-link").forEach(btn => btn.classList.toggle("is-active", btn.dataset.cat === category));
    list.innerHTML = `<div class="loading-shimmer" style="height:100px; margin-bottom:12px; border-radius:12px;"></div>`.repeat(3);
    try {
        let query = db.collection("topics").where("status", "==", "published");
        if (category !== "all") query = query.where("category", "==", category);
        const snapshot = await query.get();
        const topics = snapshot.docs.map(d => ({
            id: d.id,
            ...d.data()
        })).filter(item => !item.status || item.status === "published").sort((a, b) => getReviewTime(b.createdAt) - getReviewTime(a.createdAt));
        if (!topics.length) {
            list.innerHTML = `<div class="empty-state community-empty">\n        <p class="muted">${state.lang === "tr" ? "Henüz bu kategoride başlık yok. İlkini sen başlat!" : "No topics in this category yet. Start the first one!"}</p>\n      </div>`;
            return;
        }
        list.innerHTML = topics.map(topic => `\n      <article class="topic-card" data-topic-id="${escapeAttribute(topic.id)}">\n        <div class="topic-header">\n          <span class="topic-badge">${escapeHtml(t(COMMUNITY_CATEGORIES[topic.category] || topic.category))}</span>\n          <span class="muted" style="font-size:0.75rem;">${formatCommunityDate(topic.createdAt)}</span>\n        </div>\n        <div class="topic-title">${escapeHtml(topic.title)}</div>\n        ${topic.body ? `<p class="topic-excerpt">${escapeHtml(topic.body).slice(0, 150)}${String(topic.body).length > 150 ? "..." : ""}</p>` : ""}\n        ${topic.photoURL ? `<img class="content-photo" src="${escapeAttribute(topic.photoURL)}" alt="Topluluk fotoğrafı" data-lightbox-src="${escapeAttribute(topic.photoURL)}" />` : ""}\n        <div class="topic-meta">\n          <span>👤 ${escapeHtml(topic.userName || (state.lang === "tr" ? "Gezgin" : "Traveler"))}</span>\n          <span>💬 ${Number(topic.replyCount || 0)} ${state.lang === "tr" ? "Yanıt" : (Number(topic.replyCount) === 1 ? "Reply" : "Replies")}</span>\n        </div>\n        ${communityTrustHTML(topic)}\n      </article>\n    `).join("");
    } catch (err) {
        console.error("Community load error:", err);
        const message = err?.code === "permission-denied" ? "Topluluk verileri için Firestore izni eksik. Güncel firestore.rules dosyasını Firebase'e deploy etmelisin." : "Topluluk verileri yüklenemedi. Bağlantıyı kontrol edip tekrar deneyebilirsin.";
        list.innerHTML = `<div class="empty-state community-empty">\n      <p class="error">${escapeHtml(message)}</p>\n      <button class="ghost-btn" type="button" data-community-retry style="margin-top:12px;">Tekrar Dene</button>\n    </div>`;
    }
}

function openNewTopicModal() {
    const user = getCurrentUser();
    if (!user) {
        showPage("auth");
        toast("Başlık açmak için giriş yapmalısınız.", "warning");
        return;
    }
    openCommunityModal(`\n    <div class="topic-modal-content">\n      <p class="eyebrow">Topluluk</p>\n      <h2 style="margin:0 0 16px;color:var(--navy);">Yeni Başlık Aç</h2>\n      <form id="newTopicForm" class="community-form">\n        <fieldset class="community-category-picker">\n          <legend>Kategori</legend>\n          <input type="hidden" name="category" value="vize" />\n          <div class="community-category-options" role="radiogroup" aria-label="Kategori secimi">\n            <button class="community-category-option is-active" type="button" data-topic-category="vize" role="radio" aria-checked="true">Vize & Pasaport</button>\n            <button class="community-category-option" type="button" data-topic-category="konaklama" role="radio" aria-checked="false">Konaklama</button>\n            <button class="community-category-option" type="button" data-topic-category="ulasim" role="radio" aria-checked="false">Ulasim</button>\n            <button class="community-category-option" type="button" data-topic-category="oneriler" role="radio" aria-checked="false">Tavsiyeler</button>\n          </div>\n        </fieldset>\n        <label>\n          Başlık\n          <input name="title" type="text" maxlength="90" placeholder="Örn. Amsterdam için ulaşım kartı önerisi" required />\n        </label>\n        <label>\n          Mesaj\n          <textarea name="body" rows="6" maxlength="1200" placeholder="Sorunu veya deneyimini yaz..." required></textarea>\n        </label>\n        <label class="content-photo-field">\n          <span>Fotoğraf ekle</span>\n          <input name="photo" type="file" accept="image/*" />\n        </label>\n        <div class="community-form-actions">\n          <button class="ghost-btn" type="button" id="modalCancelBtn">Vazgeç</button>\n          <button class="primary-btn" type="submit">Yayınla</button>\n        </div>\n      </form>\n    </div>\n  `);
}

async function handleNewTopicSubmit(event) {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) {
        showPage("auth");
        toast("Başlık açmak için giriş yapmalısınız.", "warning");
        return;
    }
    const form = event.target;
    const data = new FormData(form);
    const title = String(data.get("title") || "").trim();
    const body = String(data.get("body") || "").trim();
    const category = String(data.get("category") || "oneriler");
    const photoFile = form.querySelector('input[name="photo"]')?.files?.[0];
    if (title.length < 4 || body.length < 8) {
        toast("Başlık ve mesaj biraz daha açıklayıcı olmalı.", "warning");
        return;
    }
    const topicModeration = await moderateText(`${title}\n${body}`, "community_topic");
    if (!topicModeration?.ok) {
        toast("İçerik kurallarına takıldığı için başlık yayınlanamadı.", "error");
        return;
    }
    const btn = form.querySelector("button[type=submit]");
    if (btn) {
        btn.disabled = true;
        btn.textContent = "Yayınlanıyor...";
    }
    try {
        await db.collection("topics").add({
            title: title,
            body: body,
            category: category,
            photoURL: photoFile ? await compressImage(photoFile, 1e3, 1e3) : "",
            userId: user.uid,
            userName: user.name,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            lastReplyAt: firebase.firestore.FieldValue.serverTimestamp(),
            replyCount: 0,
            status: photoFile ? "pending" : "published"
        });
        qs("#destinationModal")?.classList.add("is-hidden");
        await renderCommunity(category);
        toast("Başlık yayınlandı.", "success");
    } catch (err) {
        console.error("Topic create error:", err);
        toast(err?.code === "permission-denied" ? "Firestore izinleri güncellenmeden başlık açılamaz." : "Başlık oluşturulamadı, tekrar deneyin.", "error");
        if (btn) {
            btn.disabled = false;
            btn.textContent = "Yayınla";
        }
    }
}

async function openTopicDetail(topicId) {
    state.activeTopicId = topicId;
    state.activeDestinationId = null;
    openCommunityModal(`<div class="loading-shimmer" style="height:260px; border-radius:var(--radius-md);"></div>`);
    try {
        const topicRef = db.collection("topics").doc(topicId);
        const topicDoc = await topicRef.get();
        if (!topicDoc.exists) {
            openCommunityModal(`<div class="empty-state">${state.lang === "tr" ? "Başlık bulunamadı." : "Topic not found."}</div>`);
            return;
        }
        const topic = {
            id: topicDoc.id,
            ...topicDoc.data()
        };
        const repliesSnap = await topicRef.collection("replies").where("status", "==", "published").get();
        const replies = repliesSnap.docs.map(d => ({
            id: d.id,
            ...d.data()
        })).filter(item => !item.status || item.status === "published").sort((a, b) => getReviewTime(a.createdAt) - getReviewTime(b.createdAt));
        const user = getCurrentUser();
        openCommunityModal(`\n      <div class="topic-modal-content">\n        <div class="topic-header">\n          <span class="topic-badge">${escapeHtml(t(COMMUNITY_CATEGORIES[topic.category] || topic.category))}</span>\n          <span class="muted" style="font-size:0.8rem;">${formatCommunityDate(topic.createdAt)}</span>\n        </div>\n        <h2 style="margin:8px 0;color:var(--navy);">${escapeHtml(topic.title)}</h2>\n        <div class="topic-meta" style="margin-bottom:16px;">\n          <span>👤 ${escapeHtml(topic.userName || (state.lang === "tr" ? "Gezgin" : "Traveler"))}</span>\n          <span>💬 ${replies.length} ${state.lang === "tr" ? "Yanıt" : (replies.length === 1 ? "Reply" : "Replies")}</span>\n        </div>\n        ${communityTrustHTML(topic, replies)}\n        <p class="topic-body">${escapeHtml(topic.body || "")}</p>\n        ${topic.photoURL ? `<img class="content-photo content-photo-wide" src="${escapeAttribute(topic.photoURL)}" alt="Başlık fotografi" data-lightbox-src="${escapeAttribute(topic.photoURL)}" />` : ""}\n\n        <div class="topic-replies">\n          ${replies.length ? replies.map(reply => `\n            <div class="topic-reply">\n              <div class="topic-meta" style="justify-content:space-between;">\n                <span>👤 ${escapeHtml(reply.userName || (state.lang === "tr" ? "Gezgin" : "Traveler"))}</span>\n                <span>${formatCommunityDate(reply.createdAt)}</span>\n              </div>\n              ${communityTrustHTML(reply)}\n              <p>${escapeHtml(reply.body)}</p>\n              ${reply.photoURL ? `<img class="content-photo" src="${escapeAttribute(reply.photoURL)}" alt="Yanıt fotoğrafı" data-lightbox-src="${escapeAttribute(reply.photoURL)}" />` : ""}\n            </div>\n          `).join("") : `<p class="muted" style="margin-top:18px;">${t("Henüz yanıt yok.")}</p>`}\n        </div>\n\n        ${user ? `\n          <form id="topicReplyForm" class="community-form" data-topic-reply="${escapeAttribute(topic.id)}">\n            <label>\n              ${t("Yanıtın")}\n              <textarea name="body" rows="4" maxlength="900" placeholder="${t("Yanıtını yaz...")}" required></textarea>\n            </label>\n            <label class="content-photo-field"><span>${t("Fotoğraf ekle")}</span><input name="photo" type="file" accept="image/*" /></label>\n            <button class="primary-btn" type="submit">${t("Yanıt Gönder")}</button>\n          </form>\n        ` : `<button class="ghost-btn" type="button" data-route="auth" style="margin-top:18px;">${t("Yanıt vermek için giriş yap")}</button>`}\n      </div>\n    `);
    } catch (err) {
        console.error("Topic detail error:", err);
        openCommunityModal(`<div class="empty-state">${state.lang === "tr" ? "Başlık detayları yüklenemedi." : "Failed to load topic details."}</div>`);
    }
}

async function handleTopicReplySubmit(event) {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) {
        showPage("auth");
        toast("Yanıt vermek için giriş yapmalısınız.", "warning");
        return;
    }
    const form = event.target;
    const topicId = form.dataset.topicReply;
    const body = String(new FormData(form).get("body") || "").trim();
    const photoFile = form.querySelector('input[name="photo"]')?.files?.[0];
    if (body.length < 3) {
        toast("Yanıt en az 3 karakter olmalı.", "warning");
        return;
    }
    const replyModeration = await moderateText(body, "community_reply");
    if (!replyModeration?.ok) {
        toast("İçerik kurallarına takıldığı için yanıt gönderilemedi.", "error");
        return;
    }
    const btn = form.querySelector("button[type=submit]");
    if (btn) {
        btn.disabled = true;
        btn.textContent = "Gönderiliyor...";
    }
    try {
        const topicRef = db.collection("topics").doc(topicId);
        const replyRef = topicRef.collection("replies").doc();
        const batch = db.batch();
        batch.set(replyRef, {
            body: body,
            userId: user.uid,
            userName: user.name,
            photoURL: photoFile ? await compressImage(photoFile, 900, 900) : "",
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            status: photoFile ? "pending" : "published"
        });
        batch.update(topicRef, {
            replyCount: firebase.firestore.FieldValue.increment(1),
            lastReplyAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        await batch.commit();
        await openTopicDetail(topicId);
        await renderCommunity(state.communityCategory);
        toast("Yanıt gönderildi.", "success");
    } catch (err) {
        console.error("Reply create error:", err);
        toast(err?.code === "permission-denied" ? "Firestore izinleri güncellenmeden yanıt gönderilemez." : "Yanıt gönderilemedi, tekrar deneyin.", "error");
        if (btn) {
            btn.disabled = false;
            btn.textContent = "Yanıt Gönder";
        }
    }
}

window.filterCommunity = cat => renderCommunity(cat);

window.openTopicDetail = openTopicDetail;

document.addEventListener("click", e => {
    const exploreCityBtn = e.target.closest("[data-explore-city]");
    if (exploreCityBtn) {
        selectExploreCity(exploreCityBtn.dataset.exploreCity);
        return;
    }
    if (!e.target.closest("#exploreCityInput") && !e.target.closest("#exploreCitySuggestions")) {
        qs("#exploreCitySuggestions")?.classList.add("is-hidden");
    }
    const categoryBtn = e.target.closest("[data-topic-category]");
    if (categoryBtn) {
        const form = categoryBtn.closest("form");
        const input = form?.querySelector("input[name='category']");
        if (input) input.value = categoryBtn.dataset.topicCategory;
        qsa("[data-topic-category]", form).forEach(btn => {
            const isActive = btn === categoryBtn;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-checked", String(isActive));
        });
        return;
    }
    if (e.target.closest("#newTopicBtn")) {
        openNewTopicModal();
        return;
    }
    if (e.target.closest("#modalCancelBtn")) {
        qs("#destinationModal")?.classList.add("is-hidden");
        return;
    }
    if (e.target.closest("[data-community-retry]")) {
        renderCommunity(state.communityCategory);
        return;
    }
    const catBtn = e.target.closest(".cat-link");
    if (catBtn) {
        renderCommunity(catBtn.dataset.cat || "all");
        return;
    }
    const topicCard = e.target.closest("[data-topic-id]");
    if (topicCard) {
        openTopicDetail(topicCard.dataset.topicId);
    }
});

document.addEventListener("submit", e => {
    if (e.target.id === "newTopicForm") {
        handleNewTopicSubmit(e);
        return;
    }
    if (e.target.id === "topicReplyForm") {
        handleTopicReplySubmit(e);
    }
});

window.openImageViewer = function(src) {
    const modal = document.getElementById("imageViewerModal");
    const img = document.getElementById("imageViewerImg");
    if (modal && img) {
        img.src = src;
        modal.classList.remove("is-hidden");
        document.body.style.overflow = "hidden";
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const viewerClose = document.getElementById("imageViewerClose");
    const viewerModal = document.getElementById("imageViewerModal");
    if (viewerClose) {
        viewerClose.addEventListener("click", () => {
            viewerModal.classList.add("is-hidden");
            document.body.style.overflow = "";
        });
    }
    if (viewerModal) {
        viewerModal.addEventListener("click", e => {
            if (e.target === viewerModal) {
                viewerModal.classList.add("is-hidden");
                document.body.style.overflow = "";
            }
        });
    }
});


// ==========================================================================
// MULTI-STOP ROUTE PLANNER CORE FUNCTIONS
// ==========================================================================

function getCityCoords(cityName) {
    const norm = normalizeText(cityName || "istanbul");
    const originsCoords = {
        istanbul: [ 41.0082, 28.9784 ],
        ankara: [ 39.9334, 32.8597 ],
        izmir: [ 38.4192, 27.1287 ],
        antalya: [ 36.8969, 30.7133 ],
        bursa: [ 40.1885, 29.0610 ],
        adana: [ 36.9914, 35.3308 ],
        trabzon: [ 41.0027, 39.7168 ],
        gaziantep: [ 37.0662, 37.3833 ],
        baku: [ 40.4093, 49.8671 ]
    };
    if (originsCoords[norm]) return originsCoords[norm];
    
    const dest = state.destinations.find(d => normalizeText(d.city) === norm);
    if (dest && DESTINATION_COORDS[dest.id]) {
        return DESTINATION_COORDS[dest.id];
    }
    
    return [ 41.0082, 28.9784 ];
}

function getHaversineDistance(coords1, coords2) {
    if (!coords1 || !coords2) return 0;
    const [lat1, lon1] = coords1;
    const [lat2, lon2] = coords2;
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function estimateTransportPrice(originCoords, destCoords, transportType) {
    const dist = getHaversineDistance(originCoords, destCoords);
    if (dist <= 0) return 0;

    let baseUSD = 0;
    let perKmUSD = 0;

    if (transportType === "plane") {
        baseUSD = 45;
        perKmUSD = 0.09;
    } else if (transportType === "train") {
        baseUSD = 12;
        perKmUSD = 0.05;
    } else if (transportType === "bus") {
        baseUSD = 6;
        perKmUSD = 0.035;
    }

    const priceUSD = baseUSD + (dist * perKmUSD);
    const tryRate = rates["USD"]?.rate || 40.1;
    return priceUSD * tryRate;
}

let multiRouteMapInstance = null;
let multiRouteMapInitialized = false;

window.initMultiRoutePage = function() {
    const container = qs("#multiRouteMap");
    if (!container || typeof L === "undefined") return;

    populateMultiRouteSelects();

    if (!state.multiRouteStops) state.multiRouteStops = [];

    renderMultiRouteStops();

    if (multiRouteMapInitialized && multiRouteMapInstance) {
        setTimeout(() => {
            multiRouteMapInstance.invalidateSize();
        }, 100);
    } else {
        multiRouteMapInstance = L.map("multiRouteMap", {
            center: [ 48.0, 10.0 ],
            zoom: 3,
            minZoom: 2,
            maxZoom: 14
        });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(multiRouteMapInstance);
        multiRouteMapInitialized = true;
    }

    // Arayüz tetikleyiciler
    const addBtn = qs("#multiRouteAddBtn");
    if (addBtn) {
        addBtn.onclick = () => {
            const select = qs("#multiRouteAddSelect");
            if (select && select.value) {
                state.multiRouteStops.push({
                    id: select.value,
                    days: 3,
                    transport: "plane"
                });
                renderMultiRouteStops();
                clearMultiRoutePreview();
            }
        };
    }

    const styleSelect = qs("#multiRouteStyle");
    if (styleSelect) styleSelect.onchange = clearMultiRoutePreview;

    const peopleInput = qs("#multiRoutePeople");
    if (peopleInput) peopleInput.oninput = clearMultiRoutePreview;

    const currencySelect = qs("#multiRouteCurrency");
    if (currencySelect) currencySelect.onchange = () => {
        if (state.multiRouteResult) {
            renderMultiRouteResult(state.multiRouteResult, qs("#multiRouteCurrency")?.value || "TRY");
            drawMultiRouteMap(state.multiRouteResult);
        } else {
            clearMultiRoutePreview();
        }
    };

    const clearBtn = qs("#clearAllStopsBtn");
    if (clearBtn) {
        clearBtn.onclick = () => {
            state.multiRouteStops = [];
            renderMultiRouteStops();
            clearMultiRoutePreview();
        };
    }
    clearMultiRoutePreview();
};

function populateMultiRouteSelects() {
    const originSelect = qs("#multiRouteOrigin");
    const addSelect = qs("#multiRouteAddSelect");

    if (originSelect && originSelect.children.length <= 1) {
        originSelect.innerHTML = originCities.map(city => `<option value="${escapeAttribute(city)}">${escapeHtml(city)}</option>`).join("");
        originSelect.value = "İstanbul";
        originSelect.onchange = clearMultiRoutePreview;
    }

    if (addSelect) {
        addSelect.innerHTML = state.destinations.map(dest => `<option value="${escapeAttribute(dest.id)}">${escapeHtml(dest.city)}, ${escapeHtml(dest.country)}</option>`).join("");
    }
}

function renderMultiRouteStops() {
    const list = qs("#multiRouteStopsList");
    if (!list) return;

    if (state.multiRouteStops.length === 0) {
        list.innerHTML = `<div class="empty-state" style="padding:16px;">${t("Henüz durak eklenmedi.")}</div>`;
        return;
    }

    const labelPlane = state.lang === "tr" ? "Uçak" : "Flight";
    const labelTrain = state.lang === "tr" ? "Tren" : "Train";
    const labelBus = state.lang === "tr" ? "Otobüs" : "Bus";
    const labelDays = state.lang === "tr" ? "Gün" : "Days";
    const labelTransport = state.lang === "tr" ? "Ulaşım" : "Transit";
    const labelDelete = state.lang === "tr" ? "Sil" : "Delete";
    const labelMoveUp = state.lang === "tr" ? "Yukarı Taşı" : "Move up";
    const labelMoveDown = state.lang === "tr" ? "Aşağı Taşı" : "Move down";

    list.innerHTML = state.multiRouteStops.map((stop, index) => {
        const dest = state.destinations.find(d => d.id === stop.id);
        if (!dest) return "";

        const dTrans = getTranslatedDestination(dest);

        const transportOptions = [
            { key: "plane", label: labelPlane },
            { key: "train", label: labelTrain },
            { key: "bus", label: labelBus }
        ].map(opt => `<option value="${opt.key}" ${stop.transport === opt.key ? "selected" : ""}>${opt.label}</option>`).join("");

        const isFirst = index === 0;
        const isLast = index === state.multiRouteStops.length - 1;

        return `
            <article class="stop-row" data-index="${index}">
                <span class="stop-row-badge">${index + 1}</span>
                <div class="stop-item">
                    <div class="stop-details">
                        <div class="stop-title-line">
                            <span class="stop-name">${escapeHtml(dTrans.city)}, ${escapeHtml(dTrans.country)}</span>
                            <span class="stop-chip">${index + 1}. ${state.lang === "tr" ? "Durak" : "Stop"}</span>
                        </div>
                        <div class="stop-controls">
                            <label>
                                ${labelDays}
                                <input type="number" class="stop-days-input" min="1" max="45" value="${stop.days}" data-index="${index}" />
                            </label>
                            <label>
                                ${labelTransport}
                                <select class="stop-transport-select" data-index="${index}">
                                    ${transportOptions}
                                </select>
                            </label>
                        </div>
                    </div>
                    <div class="stop-actions">
                        <div class="stop-reorder-actions">
                            <button class="stop-move-btn stop-move-up-btn" type="button" data-index="${index}" ${isFirst ? "disabled" : ""} aria-label="${labelMoveUp}" title="${labelMoveUp}">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
                            </button>
                            <button class="stop-move-btn stop-move-down-btn" type="button" data-index="${index}" ${isLast ? "disabled" : ""} aria-label="${labelMoveDown}" title="${labelMoveDown}">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                            </button>
                        </div>
                        <button class="stop-delete-btn" type="button" data-index="${index}" aria-label="${labelDelete}" title="${labelDelete}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");


    // Olayları bağla
    list.querySelectorAll(".stop-days-input").forEach(input => {
        input.onchange = (e) => {
            const idx = parseInt(e.target.dataset.index);
            const val = parseInt(e.target.value) || 1;
            state.multiRouteStops[idx].days = Math.max(1, val);
            clearMultiRoutePreview();
        };
    });

    list.querySelectorAll(".stop-transport-select").forEach(select => {
        select.onchange = (e) => {
            const idx = parseInt(e.target.dataset.index);
            state.multiRouteStops[idx].transport = e.target.value;
            clearMultiRoutePreview();
        };
    });

    list.querySelectorAll(".stop-delete-btn").forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.closest("button").dataset.index);
            state.multiRouteStops.splice(idx, 1);
            renderMultiRouteStops();
            clearMultiRoutePreview();
        };
    });

    list.querySelectorAll(".stop-move-up-btn").forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.closest("button").dataset.index);
            if (idx > 0) {
                const temp = state.multiRouteStops[idx];
                state.multiRouteStops[idx] = state.multiRouteStops[idx - 1];
                state.multiRouteStops[idx - 1] = temp;
                renderMultiRouteStops();
                clearMultiRoutePreview();
            }
        };
    });

    list.querySelectorAll(".stop-move-down-btn").forEach(btn => {
        btn.onclick = (e) => {
            const idx = parseInt(e.target.closest("button").dataset.index);
            if (idx < state.multiRouteStops.length - 1) {
                const temp = state.multiRouteStops[idx];
                state.multiRouteStops[idx] = state.multiRouteStops[idx + 1];
                state.multiRouteStops[idx + 1] = temp;
                renderMultiRouteStops();
                clearMultiRoutePreview();
            }
        };
    });
}

window.calculateAndRenderMultiRoute = function() {
    const result = calculateMultiRouteCosts();
    if (!result) {
        state.multiRouteResult = null;
        renderMultiRouteResult(null);
        clearMultiRouteMap();
        toast("Rota hesaplamak için en az bir durak ekleyin.", "warning");
        return;
    }
    const displayCurrency = qs("#multiRouteCurrency")?.value || "TRY";
    state.multiRouteResult = result;
    renderMultiRouteResult(result, displayCurrency);
    drawMultiRouteMap(result);
};

function clearMultiRoutePreview() {
    state.multiRouteResult = null;
    renderMultiRouteResult(null);
    clearMultiRouteMap();
    qs("#toast")?.classList.remove("is-visible");
}

function clearMultiRouteMap() {
    if (!multiRouteMapInstance || !multiRouteMapInitialized) return;
    multiRouteMapInstance.eachLayer(layer => {
        if (layer instanceof L.Marker || layer instanceof L.Polyline) {
            multiRouteMapInstance.removeLayer(layer);
        }
    });
}

function calculateMultiRouteCosts() {
    const originCity = qs("#multiRouteOrigin")?.value || "İstanbul";
    const styleKey = qs("#multiRouteStyle")?.value || "standard";
    const people = parseInt(qs("#multiRoutePeople")?.value) || 1;
    const style = styleConfig[styleKey] || styleConfig.standard;

    if (!state.multiRouteStops || state.multiRouteStops.length === 0) return null;

    let totalTransport = 0;
    let totalStay = 0;
    let totalFood = 0;
    let totalLocal = 0;
    let totalExtra = 0;
    let totalDays = 0;

    const timeline = [];
    let currentCoords = getCityCoords(originCity);
    let currentCityName = originCity;

    for (let i = 0; i < state.multiRouteStops.length; i++) {
        const stop = state.multiRouteStops[i];
        const dest = state.destinations.find(d => d.id === stop.id);
        if (!dest) continue;

        const destCoords = DESTINATION_COORDS[dest.id];
        if (!destCoords) continue;

        const days = stop.days;
        const nights = Math.max(days - 1, 1);
        totalDays += days;

        let transportPrice = 0;
        let isEstimated = false;

        const directPrice = getRouteTransportPrice(currentCityName, dest.id, stop.transport);
        if (directPrice !== null) {
            transportPrice = directPrice;
        } else {
            transportPrice = estimateTransportPrice(currentCoords, destCoords, stop.transport);
            isEstimated = true;
        }

        const transMultiplier = directPrice !== null ? 1 : style.transportMultiplier;
        const stopTransportTotal = transportPrice * people * transMultiplier;
        totalTransport += stopTransportTotal;

        const stayDaily = dest.stay[styleKey] ?? dest.stay.standard ?? dest.stay.economy ?? 0;
        const stopStayTotal = toTry(stayDaily * nights * people, dest.currency);
        totalStay += stopStayTotal;

        const foodDailyRaw = dest.foodBase;
        const localDailyRaw = dest.local || dest.foodBase * 0.3;

        const stopFoodTotal = toTry(foodDailyRaw * style.foodMultiplier * days * people, dest.currency);
        const stopLocalTotal = toTry(localDailyRaw * style.localMultiplier * days * people, dest.currency);
        const stopExtraTotal = toTry(dest.extra * style.extraMultiplier * days * people, dest.currency);

        totalFood += stopFoodTotal;
        totalLocal += stopLocalTotal;
        totalExtra += stopExtraTotal;

        timeline.push({
            type: "stop",
            city: dest.city,
            country: dest.country,
            days: days,
            nights: nights,
            transport: stop.transport,
            transportCost: stopTransportTotal,
            isEstimated: isEstimated,
            stayCost: stopStayTotal,
            dailyCost: stopFoodTotal + stopLocalTotal + stopExtraTotal,
            totalCost: stopTransportTotal + stopStayTotal + stopFoodTotal + stopLocalTotal + stopExtraTotal,
            tags: dest.tags,
            summary: dest.summary,
            image: dest.image
        });

        currentCoords = destCoords;
        currentCityName = dest.city;
    }

    const lastStop = state.multiRouteStops[state.multiRouteStops.length - 1];
    const lastDest = state.destinations.find(d => d.id === lastStop.id);
    const returnTransportType = lastStop.transport;

    let returnTransportPrice = 0;
    const directReturnPrice = getRouteTransportPrice(lastDest.city, originCity, returnTransportType) || getRouteTransportPrice(originCity, lastDest.id, returnTransportType);
    if (directReturnPrice !== null) {
        returnTransportPrice = directReturnPrice;
    } else {
        returnTransportPrice = estimateTransportPrice(currentCoords, getCityCoords(originCity), returnTransportType);
    }
    const returnTransportTotal = returnTransportPrice * people * (directReturnPrice !== null ? 1 : style.transportMultiplier);
    totalTransport += returnTransportTotal;

    timeline.push({
        type: "return",
        originCity: originCity,
        transport: returnTransportType,
        transportCost: returnTransportTotal
    });

    const total = totalTransport + totalStay + totalFood + totalLocal + totalExtra;

    return {
        originCity: originCity,
        styleKey: styleKey,
        styleLabel: style.label,
        people: people,
        total: total,
        perPerson: total / people,
        totalDays: totalDays,
        stops: JSON.parse(JSON.stringify(state.multiRouteStops)),
        timeline: timeline,
        breakdown: [
            { label: "Ulaşım", value: totalTransport },
            { label: "Konaklama", value: totalStay },
            { label: "Yeme-İçme", value: totalFood },
            { label: "Şehir İçi", value: totalLocal },
            { label: "Ekstra", value: totalExtra }
        ]
    };
}

function renderMultiRouteResult(result, displayCurrency = "TRY") {
    const panel = qs("#multiRouteResultsPanel");
    if (!panel) return;

    if (!result) {
        panel.style.display = "none";
        return;
    }

    panel.style.display = "block";

    const tryRate = rates[displayCurrency]?.rate || 1;
    const convert = tryAmount => tryAmount / tryRate;
    const fmt = tryAmount => formatCurrency(convert(tryAmount), displayCurrency);
    const maxValue = Math.max(...result.breakdown.map(item => item.value), 1);

    let timelineHTML = `<div class="multi-route-timeline">`;

    const labelStart = state.lang === "tr" ? "Başlangıç Noktası" : "Starting Point";
    const labelStartDesc = state.lang === "tr" ? "Çoklu seyahat rotanız buradan başlıyor." : "Your multi-stop travel route starts here.";
    const labelSchengen = state.lang === "tr" ? "⚠️ Schengen Vizesi Gerekli" : "⚠️ Schengen Visa Required";
    const labelVisaFree = state.lang === "tr" ? "✅ Vizesiz / Kolay Giriş" : "✅ Visa-Free / Easy Entry";
    const labelTransit = state.lang === "tr" ? "ile geçiş" : "transit";
    const labelEstimated = state.lang === "tr" ? "(tahmini)" : "(estimated)";
    const labelStay = state.lang === "tr" ? "Kalış:" : "Stay:";
    const labelNights = state.lang === "tr" ? "gece" : "nights";
    const labelDays = state.lang === "tr" ? "gün" : "days";
    const labelAccommodation = state.lang === "tr" ? "Konaklama:" : "Accommodation:";
    const labelDailyExtra = state.lang === "tr" ? "Günlük & Ekstra:" : "Daily & Extra:";
    const labelReturn = state.lang === "tr" ? "Dönüş:" : "Return:";
    const labelReturnDesc = state.lang === "tr" ? "Seyahat başlangıç noktasında sona eriyor." : "The trip ends at the starting point.";
    const labelTitle = state.lang === "tr" ? "Çoklu Rota Toplam Maliyeti" : "Multi-Route Total Cost";
    const labelTitleSub = state.lang === "tr" ? "Başlangıçlı Rota" : "Route Starting From";
    const labelDaysTravel = state.lang === "tr" ? "gün seyahat" : "days travel";
    const labelPeople = state.lang === "tr" ? "kişi" : "people";
    const labelStyle = state.lang === "tr" ? "tarzı" : "style";
    const labelPerPerson = state.lang === "tr" ? "Kişi başı" : "Per person";
    const labelCity = state.lang === "tr" ? "Şehir" : "Cities";
    const labelCopy = state.lang === "tr" ? "Panoya Kopyala" : "Copy to Clipboard";
    const labelTimeline = state.lang === "tr" ? "Seyahat Zaman Tüneli" : "Travel Timeline";

    timelineHTML += `
        <div class="timeline-step origin-node">
            <span class="timeline-icon">🏁</span>
            <div class="timeline-content">
                <h4>${labelStart}: ${escapeHtml(result.originCity)}</h4>
                <p class="timeline-desc">${labelStartDesc}</p>
            </div>
        </div>
    `;

    result.timeline.forEach((step, idx) => {
        if (step.type === "stop") {
            const transportLabel = getTransportLabel(step.transport);
            const visaNotice = step.tags.includes("schengen")
                ? `<span style="color:#ef4444; font-weight:700; font-size:0.75rem;">${labelSchengen}</span>`
                : `<span style="color:#22c55e; font-weight:700; font-size:0.75rem;">${labelVisaFree}</span>`;

            const dTrans = getTranslatedDestination(step);

            timelineHTML += `
                <div class="timeline-step transit-node">
                    <span class="timeline-icon">▼</span>
                    <div class="timeline-transit-info">
                        ${state.lang === "tr" ? `${transportLabel} ${labelTransit}` : `${labelTransit} via ${transportLabel}`} (~${fmt(step.transportCost)})
                        ${step.isEstimated ? `<span style="font-size:0.7rem; color:var(--muted); font-weight:normal;">${labelEstimated}</span>` : ''}
                    </div>
                </div>
                <div class="timeline-step">
                    <span class="timeline-icon">${idx + 1}</span>
                    <div class="timeline-content">
                        <h4>
                            ${escapeHtml(dTrans.city)}, ${escapeHtml(dTrans.country)}
                            ${visaNotice}
                        </h4>
                        <div class="timeline-meta">
                            <span>📅 ${labelStay} <strong>${step.days} ${labelDays}</strong> (${step.nights} ${labelNights})</span>
                            <span>🏨 ${labelAccommodation} <strong>${fmt(step.stayCost)}</strong></span>
                            <span>🍽️ ${labelDailyExtra} <strong>${fmt(step.dailyCost)}</strong></span>
                        </div>
                        <p class="timeline-desc">${escapeHtml(dTrans.summary)}</p>
                    </div>
                </div>
            `;
        } else if (step.type === "return") {
            const transportLabel = getTransportLabel(step.transport);
            timelineHTML += `
                <div class="timeline-step transit-node">
                    <span class="timeline-icon">▼</span>
                    <div class="timeline-transit-info">
                        ${state.lang === "tr" ? `${labelReturn} ${transportLabel} ${labelTransit}` : `${labelReturn} ${labelTransit} via ${transportLabel}`} (~${fmt(step.transportCost)})
                    </div>
                </div>
                <div class="timeline-step origin-node">
                    <span class="timeline-icon">🏁</span>
                    <div class="timeline-content">
                        <h4>${labelReturn} ${escapeHtml(result.originCity)}</h4>
                        <p class="timeline-desc">${labelReturnDesc}</p>
                    </div>
                </div>
            `;
        }
    });

    timelineHTML += `</div>`;

    const user = getCurrentUser();
    const saveBtnHTML = user
        ? `<button id="saveMultiRoutePlanBtn" class="primary-btn" type="button" style="flex:1;">💾 ${t("Rotayı Kaydet")}</button>`
        : `<button class="ghost-btn" type="button" onclick="document.querySelector('[data-route=auth]').click();" style="flex:1;">${state.lang === "tr" ? "Giriş Yap ve Rotayı Kaydet" : "Login and Save Route"}</button>`;

    panel.innerHTML = `
        <div class="result-total">
            <div>
                <p class="eyebrow">${labelTitle}</p>
                <h2>${state.lang === "tr" ? `${escapeHtml(result.originCity)} ${labelTitleSub}` : `${labelTitleSub} ${escapeHtml(result.originCity)}`}</h2>
                <p class="muted">${result.totalDays} ${labelDaysTravel}, ${result.people} ${labelPeople}, ${t(result.styleLabel)} ${labelStyle}</p>
            </div>
            <strong class="result-total-amount" data-target="${Math.round(convert(result.total))}">${fmt(result.total)}</strong>
        </div>

        <div class="breakdown" style="margin-top:20px;">
            ${result.breakdown.map(item => {
                const width = Math.max(7, Math.round(item.value / maxValue * 100));
                return `
                    <div class="breakdown-row">
                        <span>${t(item.label)}</span>
                        <div class="bar" aria-hidden="true"><span style="width: 0%" data-width="${width}"></span></div>
                        <strong>${fmt(item.value)}</strong>
                    </div>
                `;
            }).join("")}
        </div>

        <div class="summary-strip" style="margin-top:18px">
            <span class="summary-pill">${labelPerPerson} ${fmt(result.perPerson)}</span>
            <span class="summary-pill">${result.totalDays} ${state.lang === "tr" ? "Gün" : "Days"}</span>
            <span class="summary-pill">${state.multiRouteStops.length} ${labelCity}</span>
        </div>

        <div style="margin-top: 24px; display:flex; gap:10px;">
            ${saveBtnHTML}
            <button id="copyMultiRoutePlanTxtBtn" class="ghost-btn" type="button">${labelCopy}</button>
        </div>

        <h3 style="margin-top:32px; color:var(--navy); font-weight:800; font-size:1.15rem;">${labelTimeline}</h3>
        ${timelineHTML}
    `;

    requestAnimationFrame(() => {
        panel.querySelectorAll(".bar span[data-width]").forEach(bar => {
            const w = bar.dataset.width;
            requestAnimationFrame(() => {
                bar.style.width = w + "%";
            });
        });
        const amountEl = panel.querySelector(".result-total-amount");
        if (amountEl) animateCounter(amountEl, 0, Number(amountEl.dataset.target), displayCurrency);
    });

    const saveBtn = qs("#saveMultiRoutePlanBtn");
    if (saveBtn) {
        saveBtn.onclick = () => saveMultiRoutePlan(result);
    }

    const copyBtn = qs("#copyMultiRoutePlanTxtBtn");
    if (copyBtn) {
        copyBtn.onclick = () => copyMultiRoutePlanTxt(result);
    }
}

function drawMultiRouteMap(result) {
    if (!multiRouteMapInstance || !multiRouteMapInitialized) return;

    multiRouteMapInstance.eachLayer(layer => {
        if (layer instanceof L.Marker || layer instanceof L.Polyline) {
            multiRouteMapInstance.removeLayer(layer);
        }
    });

    const originCity = result.originCity;
    const originCoords = getCityCoords(originCity);

    function makeMarker(label, color, isOrigin = false) {
        return L.divIcon({
            className: "",
            html: `<div class="map-marker ${isOrigin ? 'origin-marker' : ''}" style="background:${color}; display:flex; align-items:center; justify-content:center; border:2px solid white; border-radius:50%; width:22px; height:22px; color:white; font-size:0.7rem; font-weight:bold; box-shadow:var(--shadow-sm);">${label}</div>`,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
            popupAnchor: [0, -11]
        });
    }

    const bounds = L.latLngBounds();

    const labelStart = state.lang === "tr" ? "Başlangıç" : "Start";
    const labelStop = state.lang === "tr" ? "Durak" : "Stop";
    const labelDays = state.lang === "tr" ? "gün kalış" : "days stay";

    L.marker(originCoords, {
        icon: makeMarker('<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="margin-top:-1px;"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>', "#1b2b6b", true)
    }).addTo(multiRouteMapInstance)
      .bindPopup(`<strong>${labelStart}: ${escapeHtml(originCity)}</strong>`);

    bounds.extend(originCoords);

    const pathCoords = [originCoords];

    state.multiRouteStops.forEach((stop, index) => {
        const dest = state.destinations.find(d => d.id === stop.id);
        if (!dest) return;

        const coords = DESTINATION_COORDS[dest.id];
        if (!coords) return;

        const dTrans = getTranslatedDestination(dest);

        L.marker(coords, {
            icon: makeMarker(String(index + 1), "#2563eb")
        }).addTo(multiRouteMapInstance)
          .bindPopup(`<strong>${index + 1}. ${labelStop}: ${escapeHtml(dTrans.city)}</strong><br><span class="muted">${stop.days} ${labelDays}</span>`);

        pathCoords.push(coords);
        bounds.extend(coords);
    });

    pathCoords.push(originCoords);

    L.polyline(pathCoords, {
        color: "#2563eb",
        weight: 3.5,
        opacity: 0.8,
        className: "route-path-line"
    }).addTo(multiRouteMapInstance);

    if (pathCoords.length > 1) {
        setTimeout(() => {
            multiRouteMapInstance.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 10
            });
        }, 150);
    }
}

async function saveMultiRoutePlan(result) {
    const user = getCurrentUser();
    if (!user) {
        toast("Lütfen plan kaydetmek için giriş yapın.", "warning");
        showPage("auth");
        return;
    }
    const saveBtn = qs("#saveMultiRoutePlanBtn");
    if (saveBtn) {
        saveBtn.textContent = state.lang === "tr" ? "Kaydediliyor... ⏳" : "Saving... ⏳";
        saveBtn.disabled = true;
    }
    try {
        await db.collection("plans").add({
            isMultiRoute: true,
            originCity: result.originCity,
            styleKey: result.styleKey,
            styleLabel: result.styleLabel,
            people: result.people,
            total: result.total,
            perPerson: result.perPerson,
            totalDays: result.totalDays,
            stops: result.stops,
            currency: qs("#multiRouteCurrency")?.value || "TRY",
            createdAt: new Date().toISOString(),
            ownerUid: user.uid,
            ownerEmail: user.email
        });
        localStorage.setItem("wayg_saved_plan_count", String(Number(localStorage.getItem("wayg_saved_plan_count") || 0) + 1));
        renderSavedArea();
        toast("✅ Çoklu rota planınız başarıyla kaydedildi!", "success");
        if (saveBtn) {
            saveBtn.textContent = state.lang === "tr" ? "✅ Kaydedildi" : "✅ Saved";
        }
    } catch (err) {
        console.error("Çoklu rota kaydetme hatası:", err);
        toast("Plan kaydedilirken bir hata oluştu.");
        if (saveBtn) {
            saveBtn.textContent = state.lang === "tr" ? "💾 Rotayı Kaydet" : "💾 Save Route";
            saveBtn.disabled = false;
        }
    }
}

function copyMultiRoutePlanTxt(result) {
    const isEn = state.lang === "en";
    let txt = isEn ? `WAYG TRAVEL PLAN - MULTI-ROUTE\n` : `WAYG SEYAHAT PLANI - ÇOKLU ROTA\n`;
    txt += `===================================\n`;
    txt += (isEn ? `Starting Point: ` : `Başlangıç: `) + `${result.originCity}\n`;
    txt += (isEn ? `Duration: ` : `Süre: `) + `${result.totalDays} ` + (isEn ? `Days\n` : `Gün\n`);
    txt += (isEn ? `Number of People: ` : `Kişi Sayısı: `) + `${result.people} ` + (isEn ? `People\n` : `Kişi\n`);
    txt += (isEn ? `Travel Style: ` : `Seyahat Tarzı: `) + `${t(result.styleLabel)}\n`;
    txt += (isEn ? `Total Budget: ` : `Toplam Bütçe: `) + `${formatTRY(result.total)} ` + (isEn ? `(Per Person: ` : `(Kişi Başı: `) + `${formatTRY(result.perPerson)})\n\n`;

    txt += isEn ? `TIMELINE & STOPS:\n` : `ZAMAN TÜNELİ & DURAKLAR:\n`;
    txt += `-----------------------------------\n`;

    result.timeline.forEach((step, idx) => {
        if (step.type === "stop") {
            const dTrans = getTranslatedDestination(step);
            txt += `${idx + 1}. ` + (isEn ? `Stop: ` : `Durak: `) + `${dTrans.city}, ${dTrans.country}\n`;
            txt += `   - ` + (isEn ? `Transit: ` : `Ulaşım: `) + `${getTransportLabel(step.transport)} (~${formatTRY(step.transportCost)})\n`;
            txt += `   - ` + (isEn ? `Duration of Stay: ` : `Kalış Süresi: `) + `${step.days} ` + (isEn ? `Days ` : `Gün `) + `(${step.nights} ` + (isEn ? `Nights)\n` : `Gece)\n`);
            txt += `   - ` + (isEn ? `Accommodation Cost: ` : `Konaklama Maliyeti: `) + `${formatTRY(step.stayCost)}\n`;
            txt += `   - ` + (isEn ? `Daily & Extra Cost: ` : `Günlük & Ekstra Maliyet: `) + `${formatTRY(step.dailyCost)}\n`;
            txt += `   - ` + (isEn ? `Stop Total: ` : `Durak Toplamı: `) + `${formatTRY(step.totalCost)}\n\n`;
        } else if (step.type === "return") {
            txt += isEn ? `Return Journey:\n` : `Dönüş Yolculuğu:\n`;
            txt += `   - ` + (isEn ? `Transit: ` : `Ulaşım: `) + `${getTransportLabel(step.transport)} (~${formatTRY(step.transportCost)})\n`;
            txt += `   - ` + (isEn ? `End Point: ` : `Bitiş: `) + `${result.originCity}\n`;
        }
    });

    navigator.clipboard.writeText(txt).then(() => {
        toast("📋 Rota planı panoya kopyalandı!", "success");
    }).catch(err => {
        console.error("Panoya kopyalama hatası:", err);
        toast("Kopyalanırken hata oluştu.");
    });
}


window.loadSavedMultiRoutePlan = function(plan) {
    showPage("multi-route");

    setTimeout(() => {
        const originSelect = qs("#multiRouteOrigin");
        const styleSelect = qs("#multiRouteStyle");
        const peopleInput = qs("#multiRoutePeople");

        if (originSelect) originSelect.value = plan.originCity;
        if (styleSelect) styleSelect.value = plan.styleKey;
        if (peopleInput) peopleInput.value = plan.people;

        state.multiRouteStops = plan.stops || [];

        renderMultiRouteStops();
        calculateAndRenderMultiRoute();

        toast(`✅ ${plan.originCity} başlangıçlı rota geri yüklendi.`);
    }, 150);
};



// ==========================================
// TRANSLATION ENGINE & DICTIONARIES
// ==========================================

const DESTINATION_TRANSLATIONS = {
    en: {
    "paris-fransa": {
        "city": "Paris",
        "summary": "A busy but easy-to-plan European route for museums, cafes, and city walks."
    },
    "tokyo-japonya": {
        "city": "Tokyo",
        "summary": "A fast-paced long-haul route for technology, temples, and fast city life."
    },
    "roma-italya": {
        "city": "Rome",
        "summary": "A balanced-cost route for historical sites, squares, and exploration on foot."
    },
    "dubai-birlesik-arap-emirlikleri": {
        "city": "Dubai",
        "summary": "An option with clear costs for modern city experiences, shopping, and short vacation plans."
    },
    "kapadokya-turkiye": {
        "city": "Cappadocia",
        "summary": "A budget-friendly domestic route with balloon views, valleys, and local accommodation options."
    },
    "adiyaman-turkiye": {
        "city": "Adiyaman",
        "summary": "A strong domestic route for cultural discovery with Mount Nemrut, Commagene heritage, and Southeastern flavors."
    },
    "mardin-turkiye": {
        "city": "Mardin",
        "summary": "A culture-oriented strong domestic route with stone houses, narrow streets, and Mesopotamian views."
    },
    "diyarbakir-turkiye": {
        "city": "Diyarbakir",
        "summary": "A history and gastronomy route with its walls, Hevsel gardens, and rich cuisine."
    },
    "trabzon-turkiye": {
        "city": "Trabzon",
        "summary": "A nature-oriented route with Uzungol, Sumela, and Black Sea highlands."
    },
    "gaziantep-turkiye": {
        "city": "Gaziantep",
        "summary": "An ideal route for gastronomy and culture travel focusing on baklava, kebabs, and Zeugma."
    },
    "van-turkiye": {
        "city": "Van",
        "summary": "A remote but special Eastern Anatolian route with Lake Van, Akdamar Island, and breakfast culture."
    },
    "konya-turkiye": {
        "city": "Konya",
        "summary": "An economical domestic route with Mevlana, Seljuk heritage, and a peaceful city experience."
    },
    "kayseri-turkiye": {
        "city": "Kayseri",
        "summary": "A winter and culture route with Erciyes, pastirma, and Cappadocia connections."
    },
    "bodrum-turkiye": {
        "city": "Bodrum",
        "summary": "A popular summer route for bays, nightlife, and Aegean holidays."
    },
    "fethiye-turkiye": {
        "city": "Fethiye",
        "summary": "A nature and beach holiday route with Oludeniz, boat tours, and the Lycian Way."
    },
    "canakkale-turkiye": {
        "city": "Canakkale",
        "summary": "A beautiful route for history and Aegean discovery with Gallipoli, Troy, and Bozcaada connections."
    },
    "amsterdam-hollanda": {
        "city": "Amsterdam",
        "summary": "A mid-to-high budget European route for canals, museums, and cycling city tours."
    },
    "londra-ingiltere": {
        "city": "London",
        "summary": "A high-budget but unforgettable experience filled with culture, history, and iconic landmarks."
    },
    "berlin-almanya": {
        "city": "Berlin",
        "summary": "The heart of modern art, history, and nightlife; a dynamic European capital."
    },
    "barselona-ispanya": {
        "city": "Barcelona",
        "summary": "The most colorful city on the Mediterranean with architectural masterpieces, beaches, and unique cuisine."
    },
    "prag-cek-cumhuriyeti": {
        "city": "Prague",
        "summary": "One of the most romantic routes in Europe with its medieval atmosphere and fairytale streets."
    },
    "atina-yunanistan": {
        "city": "Athens",
        "summary": "A neighboring destination with ancient history, delicious food, and vibrant street life."
    },
    "viyana-avusturya": {
        "city": "Vienna",
        "summary": "An aristocratic European experience with classical music, palaces, and coffee culture."
    },
    "new-york-abd": {
        "city": "New York",
        "summary": "The city that never sleeps; a global giant offering skyscrapers, museums, and endless activity options."
    },
    "lizbon-portekiz": {
        "city": "Lisbon",
        "summary": "A charming coastal city built on seven hills, famous for its nostalgic trams and fado music."
    },
    "bangkok-tayland": {
        "city": "Bangkok",
        "summary": "The pearl of the Far East with magnificent temples, exotic street food, and lively night markets."
    },
    "seul-guney-kore": {
        "city": "Seoul",
        "summary": "Perfect harmony of traditional palaces and futuristic technology; a dynamic Asian metropolis."
    },
    "milano-italya": {
        "city": "Milan",
        "summary": "The capital of fashion, design, and commerce; the most elegant city in northern Italy."
    },
    "munih-almanya": {
        "city": "Munich",
        "summary": "A wealthy German city with Bavarian culture, beer gardens, and technology museums."
    },
    "zurih-isvicre": {
        "city": "Zurich",
        "summary": "A luxury stop with Alpine views, lake shores, and high living standards."
    },
    "bruksel-belcika": {
        "city": "Brussels",
        "summary": "Famous for chocolates, waffles, and the heart of the European Union; renowned for its historical squares."
    },
    "kopenhag-danimarka": {
        "city": "Copenhagen",
        "summary": "The pearl of Scandinavia with its colorful harbor, cycling culture, and design-oriented life."
    },
    "stokholm-isvec": {
        "city": "Stockholm",
        "summary": "A northern capital built on islands, where modern and historical textures blend."
    },
    "varsova-polonya": {
        "city": "Warsaw",
        "summary": "A dynamic and economical European city rising from the ashes of its history."
    },
    "budapeste-macaristan": {
        "city": "Budapest",
        "summary": "The historical capital famous for its grand buildings along the Danube River and its thermal baths."
    },
    "bukres-romanya": {
        "city": "Bucharest",
        "summary": "The city known as the 'Paris of the East' with its wide boulevards and massive architecture."
    },
    "sofya-bulgaristan": {
        "city": "Sofia",
        "summary": "The capital of a neighboring country; budget-friendly with historical churches and mountain views."
    },
    "belgrad-sirbistan": {
        "city": "Belgrade",
        "summary": "A visa-free travel route famous for its nightlife and historical fortress."
    },
    "saraybosna-bosna-hersek": {
        "city": "Sarajevo",
        "summary": "An impressive Balkan stop with Ottoman traces, visa-free entry, and a poignant history."
    },
    "zagreb-hirvatistan": {
        "city": "Zagreb",
        "summary": "A quiet European capital experience with its museums and historic streets."
    },
    "dubrovnik-hirvatistan": {
        "city": "Dubrovnik",
        "summary": "The pearl of the Adriatic; enchanting with its walled old town and sea."
    },
    "venedik-italya": {
        "city": "Venice",
        "summary": "The most romantic city in the world with its canals, gondolas, and unique atmosphere."
    },
    "floransa-italya": {
        "city": "Florence",
        "summary": "The birthplace of the Renaissance; an open-air museum with its art galleries and historical architecture."
    },
    "nice-fransa": {
        "city": "Nice",
        "summary": "The heart of the French Riviera; famous for its deep blue sea and luxurious lifestyle."
    },
    "lyon-fransa": {
        "city": "Lyon",
        "summary": "The capital of French gastronomy; known for its historical texture and culinary tours."
    },
    "madrid-ispanya": {
        "city": "Madrid",
        "summary": "The heart of Spain with its spacious parks, museums, and vibrant street culture."
    },
    "porto-portekiz": {
        "city": "Porto",
        "summary": "A nostalgic coastal city famous for its riverside historic houses and wine."
    },
    "singapur-singapur": {
        "city": "Singapore",
        "summary": "A comfortable Asian route with modern architecture, street flavors, and tropical city planning."
    },
    "doha-katar": {
        "city": "Doha",
        "summary": "A relaxed Gulf city for short vacations with museums, modern waterfront, and desert experiences."
    },
    "marakes-fas": {
        "city": "Marrakesh",
        "summary": "A colorful North African route with its markets, riad stays, and desert gateway atmosphere."
    },
    "kahire-misir": {
        "city": "Cairo",
        "summary": "A strong history-focused route with pyramids, Nile banks, and dense city texture."
    },
    "cape-town-guney-afrika": {
        "city": "Cape Town",
        "summary": "A remote route combining nature and city experiences with Table Mountain, beaches, and wine routes."
    },
    "sydney-avustralya": {
        "city": "Sydney",
        "summary": "A high-budget but iconic Oceania route with its opera house, beaches, and harbor views."
    },
    "melbourne-avustralya": {
        "city": "Melbourne",
        "summary": "A quiet yet rich city experience with coffee culture, street art, and coastal getaways."
    },
    "toronto-kanada": {
        "city": "Toronto",
        "summary": "A practical North American route with multicultural neighborhoods, lakefront, and Niagara connection."
    },
    "vancouver-kanada": {
        "city": "Vancouver",
        "summary": "A nature-oriented Canadian route offering mountains, ocean, and city life in one."
    },
    "los-angeles-abd": {
        "city": "Los Angeles",
        "summary": "A popular US stop requiring a car plan with Hollywood, beaches, and extensive city routes."
    },
    "san-francisco-abd": {
        "city": "San Francisco",
        "summary": "An expensive but strong city experience with the Golden Gate, hilly streets, and tech culture."
    },
    "meksiko-meksika": {
        "city": "Mexico City",
        "summary": "A large and economical American route with museums, street food, and historical squares."
    },
    "rio-de-janeiro-brezilya": {
        "city": "Rio de Janeiro",
        "summary": "An energetic South American route with beaches, hills, and a lively culture."
    },
    "buenos-aires-arjantin": {
        "city": "Buenos Aires",
        "summary": "A culture and food-focused South American city with tango, cafes, and wide boulevards."
    },
    "hong-kong-hong-kong": {
        "city": "Hong Kong",
        "summary": "A fast-paced Asian metropolis with skyscrapers, harbor views, and street flavors."
    },
    "kuala-lumpur-malezya": {
        "city": "Kuala Lumpur",
        "summary": "An accessible Asian route with the Petronas towers, affordable food, and easy city transit."
    },
    "hanoi-vietnam": {
        "city": "Hanoi",
        "summary": "A strong start for Southeast Asia with old town, street food, and budget-friendly exploration."
    },
    "bali-endonezya": {
        "city": "Bali",
        "summary": "A popular island route for long vacations with rice terraces, beaches, and wellness experiences."
    },
    "delhi-hindistan": {
        "city": "Delhi",
        "summary": "A culture-oriented South Asian route with historical buildings, busy markets, and budget costs."
    },
    "reykjavik-izlanda": {
        "city": "Reykjavik",
        "summary": "A high-budget but unique route with northern lights, thermal pools, and nature tours."
    }
}
};

const TRANSLATIONS = {
    tr: {
        "Sonuç": "Sonuç",
        "gün": "gün",
        "kişi": "kişi",
        "Kişi başı": "Kişi başı",
        "gece konaklama": "gece konaklama",
        "Ekonomik": "Ekonomik",
        "Orta seviye": "Standart",
        "Lüks": "Lüks",
        "Ulaşım": "Ulaşım",
        "Konaklama": "Konaklama",
        "Yeme-içme": "Yeme-İçme",
        "Yeme-İçme": "Yeme-İçme",
        "Şehir içi": "Şehir İçi",
        "Şehir İçi": "Şehir İçi",
        "Ekstra": "Ekstra",
        "Uçak": "Uçak",
        "Otobüs": "Otobüs",
        "Tren": "Tren",
        "Gidiş-Dönüş": "Gidiş-Dönüş",
        "Sadece Gidiş": "Sadece Gidiş",
        
        // Navigation / Header
        "Ana Sayfa": "Ana Sayfa",
        "Bütçeme Göre": "Bütçeme Göre",
        "Keşfet": "Keşfet",
        "Harita": "Harita",
        "Topluluk": "Topluluk",
        "Döviz Kurları": "Döviz Kurları",
        "Çoklu Rota": "Çoklu Rota",
        "Giriş Yap / Kayıt Ol": "Giriş Yap / Kayıt Ol",
        "Giriş Yap": "Giriş Yap",
        "Kayıt Ol": "Kayıt Ol",
        "Profil": "Profil",
        "Planlarım": "Planlarım",
        "Favorilerim": "Favorilerim",
        "Çıkış Yap": "Çıkış Yap",
        "Profilimi Gör": "Profilimi Gör →",
        "Kullanıcı": "Kullanıcı",
        
        // Home
        "Nereye Gidiyorsun?": "Nereye Gidiyorsun?",
        "Seyahat maliyetinizi hesaplayın, bütçenize uygun destinasyonları keşfedin": "Seyahat maliyetinizi hesaplayın, bütçenize uygun destinasyonları keşfedin",
        "Nereden": "Nereden",
        "Nereye": "Nereye",
        "Ulaşım Yöntemi": "Ulaşım Yöntemi",
        "Ulaşım Yönü": "Ulaşım Yönü",
        "Tarih(ler)": "Tarih(ler)",
        "Seyahat Süresi": "Seyahat Süresi",
        "Kişi Sayısı": "Kişi Sayısı",
        "Seyahat Türü": "Seyahat Türü",
        "Sonuç Para Birimi": "Sonuç Para Birimi",
        "Maliyeti Hesapla": "Maliyeti Hesapla",
        
        "Öne Çıkanlar": "Öne Çıkanlar",
        "Hızlı destinasyon seçimi": "Hızlı destinasyon seçimi",
        "Sana Göre": "Sana Göre",
        "Kişi özel rota önerileri": "Kişisel rota önerileri",
        "Mini Test": "Mini Test",
        "Bana uygun şehir bul": "Bana uygun şehir bul",
        "5 soruda seyahat tarzini cikaralim": "5 soruda seyahat tarzını çıkaralım",
        "Bütçe, tempo, ilgi alani ve mevsime gore en uygun rotalari onerir.": "Bütçe, tempo, ilgi alanı ve mevsime göre en uygun rotaları önerir.",
        "Teste Basla": "Teste Başla",
        
        // Explore Page
        "Gidilecek yerler listesi": "Gidilecek yerler listesi",
        "Şehir veya ülke ara...": "Şehir veya ülke ara...",
        "Tümü": "Tümü",
        "Ege & Akdeniz": "Ege & Akdeniz",
        "Kültür & Tarih": "Kültür & Tarih",
        "Doğa & Macera": "Doğa & Macera",
        "Vizesiz Rotalar": "Vizesiz Rotalar",
        "Uzak Rotalar": "Uzak Rotalar",
        
        // Budget Page
        "Bütçene sığan rotaları bul": "Bütçene Sığan Rotaları Bul",
        
        // Map Page
        "Destinasyonları Haritada Keşfet": "Destinasyonları Haritada Keşfet",
        
        // Live Explore Page
        "Şehirleri Canlı Verilerle Keşfet": "Şehirleri Canlı Verilerle Keşfet",
        "Şehir adı girin (Örn: Berlin, New York, Londra)": "Şehir adı girin (Örn: Berlin, New York, Londra)",
        "Tarih Seçin (opsiyonel)": "Tarih Seçin (opsiyonel)",
        
        // Currency Rates Page
        "Seyahat masrafları için kur tablosu": "Seyahat Masrafları İçin Kur Tablosu",
        "Para Dönüştür": "Para Dönüştür",
        
        // Multi-Route Page
        "Çoklu Rota & Interrail Planlayıcı": "Çoklu Rota & Interrail Planlayıcı",
        "Duraklar ve Detaylar Belirleyin": "Durakları ve Detayları Belirleyin",
        "Başlangıç Noktası": "Başlangıç Noktası",
        "Duraklar": "Duraklar",
        "Yeni Durak Ekle": "Yeni Durak Ekle",
        "Genel Seyahat Tarzı": "Genel Seyahat Tarzı",
        "Rotayı Hesapla": "Rotayı Hesapla",
        "Durak Ekle": "Durak Ekle",
        
        // Buttons & Modals
        "Planı Kaydet": "Planı Kaydet",
        "Planı Düzenle": "Planı Düzenle",
        "Takvime Ekle": "Takvime Ekle",
        "Gezi Notlari": "Gezi Notları",
        "Fiyat Alarmi": "Fiyat Alarmı",
        "Karşılaştırmaya Ekle": "Karşılaştırmaya Ekle",
        "Paylaş / İndir": "Paylaş / İndir",
        
        // Profile & Saved Plans
        "Profil Bilgilerim": "Profil Bilgilerim",
        "Planlarım": "Planlarım",
        "Favorilerim": "Favorilerim",
        "Henüz kaydedilmiş bir seyahat planınız bulunmuyor.": "Henüz kaydedilmiş bir seyahat planınız bulunmuyor.",
        
        // About / FAQ / Contact
        "WAYG seyahat öncesi bütçe belirsizliğini azaltır": "WAYG seyahat öncesi bütçe belirsizliğini azaltır",
        "Sıkça Sorulan Sorular": "Sıkça Sorulan Sorular",
        "Görüş ve öneri formu": "Görüş ve öneri formu",
        "Ad Soyad": "Ad Soyad",
        "E-posta": "E-posta",
        "Mesaj": "Mesaj",
        
        // Detailed insights
        "Rota Özeti": "Rota Özeti",
        "İdeal süre": "İdeal süre",
        "En iyi dönem": "En iyi dönem",
        "Tempo": "Tempo",
        "Odak": "Odak",
        "Günlük Bütçe Bandı": "Günlük Bütçe Bandı",
        "Seçili stile göre öneri:": "Seçili stile göre öneri:",
        "Gitmeden Önce": "Gitmeden Önce",
        
        // Toasts & Achievements
        "Kullanıcı paneli için giriş yap.": "Kullanıcı paneli için giriş yap.",
        "Fotoğraf Değiştir": "Fotoğraf Değiştir",
        "Profili Güncelle": "Profili Güncelle",
        "Boş Rota": "Boş Rota",
        "Sil": "Sil",
        "Karşılaştırmada": "Karşılaştırmada",
        "Karşılaştır": "Karşılaştır",
        "Kaydedilmiş plan bulunmuyor.": "Kaydedilmiş plan bulunmuyor.",
        "Henüz favori destinasyon eklemediniz.": "Henüz favori destinasyon eklemediniz.",
        "Kultur": "Kültür",
        "Doga": "Doğa",
        "Lezzet": "Lezzet",
        "Sahil": "Sahil",
        "Dengeli": "Dengeli",
        "ekonomik": "ekonomik",
        "dengeli": "dengeli",
        "konforlu": "konforlu",
        "Favori Profili": "Favori Profili",
        "Seyahat tarzın:": "Seyahat tarzın:",
        "Favorilerine gore rota onerileri ve hesaplama tercihleri daha isabetli siralanir.": "Favorilerine göre rota önerileri ve hesaplama tercihleri daha isabetli sıralanır.",
        "Rozetler": "Rozetler",
        "Profil ilerlemesi": "Profil ilerlemesi",
        "Rota Kurucu": "Rota Kurucu",
        "Ilk planini kaydet": "İlk planını kaydet",
        "Favori Avcisi": "Favori Avcısı",
        "3 favori rota sec": "3 favori rota seç",
        "Fiyat Takipcisi": "Fiyat Takipçisi",
        "Bir fiyat alarmi kur": "Bir fiyat alarmı kur",
        "Plan Ustasi": "Plan Ustası",
        "3 plan kaydet": "3 plan kaydet",
        "Henüz durak eklenmedi.": "Henüz durak eklenmedi.",
        
        "Lütfen plan kaydetmek için giriş yapın.": "Lütfen plan kaydetmek için giriş yapın.",
        "Plan kaydetmek için giriş yap.": "Plan kaydetmek için giriş yap.",
        "Plan başarıyla kaydedildi!": "Plan başarıyla kaydedildi!",
        "Plan kaydedilirken bir hata oluştu.": "Plan kaydedilirken bir hata oluştu.",
        "Ad Soyad sadece harf ve bosluk icermeli.": "Ad Soyad sadece harf ve boşluk içermeli.",
        "Profil güncellendi.": "Profil güncellendi.",
        "Profil güncellenirken bir hata oluştu: ": "Profil güncellenirken bir hata oluştu: ",
        "Plan silindi.": "Plan silindi.",
        "Favorilere eklemek için giriş yap.": "Favorilere eklemek için giriş yap.",
        "Favorilerden çıkarıldı.": "Favorilerden çıkarıldı.",
        "Favorilere eklendi.": "Favorilere eklendi.",
        "Giriş yapıldı.": "Giriş yapıldı.",
        "E-posta veya şifre hatalı.": "E-posta veya şifre hatalı.",
        "Giriş hatası: ": "Giriş hatası: ",
        "Kayıt tamamlandı, hoş geldin!": "Kayıt tamamlandı, hoş geldin!",
        "Bu e-posta zaten kayıtlı.": "Bu e-posta zaten kayıtlı.",
        "Çıkış yapıldı.": "Çıkış yapıldı.",
        "Çoklu rota planınız başarıyla kaydedildi!": "Çoklu rota planınız başarıyla kaydedildi!",
        "Rota planı panoya kopyalandı!": "Rota planı panoya kopyalandı!",
        "Kopyalanırken hata oluştu.": "Kopyalanırken hata oluştu.",
        "Tarih seçin...": "Tarih seçin...",
        "Kaç gün?": "Kaç gün?",
        "1 Kişi": "1 Kişi",
        "Paris, Japonya, müze...": "Paris, Japonya, müze...",
        "Bir şey sor...": "Bir şey sor...",
        "Yanıtını yaz...": "Yanıtını yaz...",
        "AI asistanınız burada": "AI asistanınız burada",
        "Seyahat asistanın": "Seyahat asistanın",
        "Merhaba! Seyahat rotası, bütçe, vize veya konaklama hakkında bir şeyler sorabilirsin.": "Merhaba! Seyahat rotası, bütçe, vize veya konaklama hakkında bir şeyler sorabilirsin.",
        "Hepsi": "Hepsi",
        "Vize & Pasaport": "Vize & Pasaport",
        "Konaklama": "Konaklama",
        "Ulaşım": "Ulaşım",
        "Tavsiyeler": "Tavsiyeler",
        "Kategoriler": "Kategoriler",
        "Kategori": "Kategori",
        "+ Yeni Başlık Aç": "+ Yeni Başlık Aç",
        "Başlık": "Başlık",
        "Mesaj": "Mesaj",
        "Vazgeç": "Vazgeç",
        "Yayınla": "Yayınla",
        "Yanıtın": "Yanıtın",
        "Fotoğraf ekle": "Fotoğraf ekle",
        "Yanıt Gönder": "Yanıt Gönder",
        "Yanıt vermek için giriş yap": "Yanıt vermek için giriş yap",
        "Seyahat Topluluğu": "Seyahat Topluluğu",
        "Bilgi paylaş, sorularını sor, diğer gezginlerle tanış.": "Bilgi paylaş, sorularını sor, diğer gezginlerle tanış.",
        "Birden fazla destinasyonu sırasıyla ekleyin, seyahatinizin toplam bütçesini ve haritasını çıkarın.": "Birden fazla destinasyonu sırasıyla ekleyin, seyahatinizin toplam bütçesini ve haritasını çıkarın.",
        "+ Yeni Durak Ekle": "+ Yeni Durak Ekle",
        "Ekle": "Ekle",
        "Seyahat Durakları": "Seyahat Durakları",
        "Seyahat Stili": "Seyahat Stili",
        "Rota Haritası": "Rota Haritası",
        "Durakları ve Detayları Belirleyin": "Durakları ve Detayları Belirleyin",
        "Son Çevirmeler": "Son Çevirmeler",
        "Temizle": "Temizle",
        "Para Dönüştür": "Para Dönüştür",
        "Para birimi": "Para birimi",
        "TRY karşılığı": "TRY karşılığı",
        "Destinasyon Detayı": "Destinasyon Detayı",
        "yorum": "yorum",
        "Güncel Hava Durumu": "Güncel Hava Durumu",
        "Popüler Noktalar": "Popüler Noktalar",
        "Bilgi bulunamadı.": "Bilgi bulunamadı.",
        "Yaklaşan Etkinlikler": "Yaklaşan Etkinlikler",
        "Belirsiz": "Belirsiz",
        "Yakın zamanda etkinlik yok.": "Yakın zamanda etkinlik yok.",
        "Gezi İpuçları": "Gezi İpuçları",
        "Şehir hakkında güncel ipuçları yüklenemedi.": "Şehir hakkında güncel ipuçları yüklenemedi.",
        "Anlık Hava": "Anlık Hava",
        "tamamlandı": "tamamlandı",
        "Seyahat Checklist": "Seyahat Checklist",
        "Gezgin": "Gezgin",
        "Yanıt": "Yanıt",
        "Yanıtlar": "Yanıtlar",
        "Üye": "Üye",
        "Fotoğraflı": "Fotoğraflı",
        "Aktif tartışma": "Aktif tartışma",
        "Tarih doğrulandı": "Tarih doğrulandı",
        "Henüz yanıt yok.": "Henüz yanıt yok.",
        "Tekrar Dene": "Tekrar Dene",
        "Önce bir hesaplama yapın.": "Önce bir hesaplama yapın.",
        "Önce bir plan hesaplayın.": "Önce bir plan hesaplayın.",
        "Once bir hesaplama yapin.": "Önce bir hesaplama yapın.",
        "⚠️ Bu destinasyon zaten karşılaştırma listesinde!": "⚠️ Bu destinasyon zaten karşılaştırma listesinde!",
        "⚠️ En fazla 4 destinasyon karşılaştırabilirsiniz. Birini çıkarın.": "⚠️ En fazla 4 destinasyon karşılaştırabilirsiniz. Birini çıkarın.",
        "Link kopyalandı! 📋": "Link kopyalandı! 📋",
        "Plan metni kopyalandı.": "Plan metni kopyalandı.",
        "Kopyalama desteklenmiyor.": "Kopyalama desteklenmiyor.",
        "Lütfen hesaplama yapmak için eksik alanları (Nereden, Süre vb.) doldurun.": "Lütfen hesaplama yapmak için eksik alanları (Nereden, Süre vb.) doldurun.",
        "Lütfen bir yıldız derecelendirmesi seçin. ⭐": "Lütfen bir yıldız derecelendirmesi seçin. ⭐",
        "Lütfen en az 3 karakter yorum yazın. ✍️": "Lütfen en az 3 karakter yorum yazın. ✍️",
        "Yorumunuz başarıyla kaydedildi! ✅": "Yorumunuz başarıyla kaydedildi! ✅",
        "Sistem hatası oluştu, lütfen tekrar deneyin.": "Sistem hatası oluştu, lütfen tekrar deneyin.",
        "Plan silindi.": "Plan silindi.",
        "Favorilerden çıkarıldı.": "Favorilerden çıkarıldı.",
        "Favorilere eklendi.": "Favorilere eklendi.",
        "Giriş yapıldı.": "Giriş yapıldı.",
        "E-posta veya şifre hatalı.": "E-posta veya şifre hatalı.",
        "Çıkış yapıldı.": "Çıkış yapıldı.",
        "Başlık açmak için giriş yapmalısınız.": "Başlık açmak için giriş yapmalısınız.",
        "WAYG AI kullanmak icin giris yapmalisiniz.": "WAYG AI kullanmak için giriş yapmalısınız.",
        "Yanıt en az 3 karakter olmalı.": "Yanıt en az 3 karakter olmalı.",
        "Yanıt gönderildi.": "Yanıt gönderildi.",
        "📋 Rota planı panoya kopyalandı!": "📋 Rota planı panoya kopyalandı!"
    },
    en: {
        "Sonuç": "Result",
        "gün": "day(s)",
        "kişi": "person(s)",
        "Kişi başı": "Per person",
        "gece konaklama": "night(s) stay",
        "Ekonomik": "Economy",
        "Orta seviye": "Standard",
        "Lüks": "Luxury",
        "Ulaşım": "Transportation",
        "Konaklama": "Accommodation",
        "Yeme-içme": "Food & Dining",
        "Yeme-İçme": "Food & Dining",
        "Şehir içi": "Local Transit",
        "Şehir İçi": "Local Transit",
        "Ekstra": "Extra",
        "Uçak": "Flight",
        "Otobüs": "Bus",
        "Tren": "Train",
        "Gidiş-Dönüş": "Round-Trip",
        "Sadece Gidiş": "One-Way",
        
        // Navigation / Header
        "Ana Sayfa": "Home",
        "Bütçeme Göre": "By Budget",
        "Keşfet": "Explore",
        "Harita": "Map",
        "Topluluk": "Community",
        "Döviz Kurları": "Currencies",
        "Çoklu Rota": "Multi-Route",
        "Giriş Yap / Kayıt Ol": "Login / Sign Up",
        "Giriş Yap": "Login",
        "Kayıt Ol": "Sign Up",
        "Profil": "Profile",
        "Planlarım": "My Plans",
        "Favorilerim": "My Favorites",
        "Çıkış Yap": "Logout",
        "Profilimi Gör": "View Profile →",
        "Kullanıcı": "User",
        
        // Home
        "Nereye Gidiyorsun?": "Where Are You Going?",
        "Seyahat maliyetinizi hesaplayın, bütçenize uygun destinasyonları keşfedin": "Calculate your travel costs and discover destinations that fit your budget",
        "Nereden": "From",
        "Nereye": "To",
        "Ulaşım Yöntemi": "Transportation Mode",
        "Ulaşım Yönü": "Route Direction",
        "Tarih(ler)": "Date(s)",
        "Seyahat Süresi": "Duration",
        "Kişi Sayısı": "Number of People",
        "Seyahat Türü": "Travel Style",
        "Sonuç Para Birimi": "Target Currency",
        "Maliyeti Hesapla": "Calculate Cost",
        
        "Öne Çıkanlar": "Featured",
        "Hızlı destinasyon seçimi": "Quick Destination Choices",
        "Sana Göre": "For You",
        "Kişi özel rota önerileri": "Personalized Recommendations",
        "Mini Test": "Mini Quiz",
        "Bana uygun şehir bul": "Find a City for Me",
        "5 soruda seyahat tarzini cikaralim": "Find your travel style in 5 questions",
        "Bütçe, tempo, ilgi alani ve mevsime gore en uygun rotalari onerir.": "Suggests the best routes based on budget, pace, interest, and season.",
        "Teste Basla": "Start Quiz",
        
        // Explore Page
        "Gidilecek yerler listesi": "Explore Cities",
        "Şehir veya ülke ara...": "Search city or country...",
        "Tümü": "All",
        "Ege & Akdeniz": "Aegean & Med",
        "Kültür & Tarih": "Culture & History",
        "Doğa & Macera": "Nature & Adventure",
        "Vizesiz Rotalar": "Visa-Free",
        "Uzak Rotalar": "Long-Haul",
        
        // Budget Page
        "Bütçene sığan rotaları bul": "Find Routes Within Budget",
        
        // Map Page
        "Destinasyonları Haritada Keşfet": "Discover Destinations on Map",
        
        // Live Explore Page
        "Şehirleri Canlı Verilerle Keşfet": "Discover Cities with Live Data",
        "Şehir adı girin (Örn: Berlin, New York, Londra)": "Enter city name (e.g. Berlin, New York, London)",
        "Tarih Seçin (opsiyonel)": "Select Date (optional)",
        
        // Currency Rates Page
        "Seyahat masrafları için kur tablosu": "Exchange Rates for Travel Expenses",
        "Para Dönüştür": "Convert Currency",
        
        // Multi-Route Page
        "Çoklu Rota & Interrail Planlayıcı": "Multi-Route & Interrail Planner",
        "Duraklar ve Detaylar Belirleyin": "Set Stops and Details",
        "Başlangıç Noktası": "Starting Point",
        "Duraklar": "Stops",
        "Yeni Durak Ekle": "Add New Stop",
        "Genel Seyahat Tarzı": "Overall Travel Style",
        "Rotayı Hesapla": "Calculate Route",
        "Durak Ekle": "Add Stop",
        
        // Buttons & Modals
        "Planı Kaydet": "Save Plan",
        "Planı Düzenle": "Edit Plan",
        "Takvime Ekle": "Add to Calendar",
        "Gezi Notlari": "Travel Notes",
        "Fiyat Alarmi": "Price Alert",
        "Karşılaştırmaya Ekle": "Add to Compare",
        "Paylaş / İndir": "Share / Download",
        
        // Profile & Saved Plans
        "Profil Bilgilerim": "My Profile Information",
        "Planlarım": "My Plans",
        "Favorilerim": "My Favorites",
        "Henüz kaydedilmiş bir seyahat planınız bulunmuyor.": "You have no saved travel plans yet.",
        
        // About / FAQ / Contact
        "WAYG seyahat öncesi bütçe belirsizliğini azaltır": "WAYG reduces budget uncertainty before travel",
        "Sıkça Sorulan Sorular": "Frequently Asked Questions",
        "Görüş ve öneri formu": "Feedback & Suggestion Form",
        "Ad Soyad": "Full Name",
        "E-posta": "Email Address",
        "Mesaj": "Message",
        
        // Detailed insights
        "Rota Özeti": "Route Summary",
        "İdeal süre": "Ideal duration",
        "En iyi dönem": "Best season",
        "Tempo": "Pace",
        "Odak": "Focus",
        "Günlük Bütçe Bandı": "Daily Budget Range",
        "Seçili stile göre öneri:": "Recommendation based on style:",
        "Gitmeden Önce": "Before You Go",
        
        // Toasts & Achievements
        "Kullanıcı paneli için giriş yap.": "Please log in to access the profile panel.",
        "Fotoğraf Değiştir": "Change Photo",
        "Profili Güncelle": "Update Profile",
        "Boş Rota": "Empty Route",
        "Sil": "Delete",
        "Karşılaştırmada": "In Comparison",
        "Karşılaştır": "Compare",
        "Karşılaştırmayı Gör": "View Comparison",
        "Kaydedilmiş plan bulunmuyor.": "No saved plans found.",
        "Henüz favori destinasyon eklemediniz.": "You haven't added any favorite destinations yet.",
        "Kultur": "Culture",
        "Doga": "Nature",
        "Lezzet": "Gastronomy",
        "Sahil": "Beach",
        "Dengeli": "Balanced",
        "ekonomik": "economy",
        "dengeli": "balanced",
        "konforlu": "luxury",
        "Favori Profili": "Favorite Profile",
        "Seyahat tarzın:": "Your travel style:",
        "Favorilerine gore rota onerileri ve hesaplama tercihleri daha isabetli siralanir.": "Route recommendations and calculations are more accurately sorted based on your favorites.",
        "Rozetler": "Badges",
        "Profil ilerlemesi": "Profile Progress",
        "Rota Kurucu": "Route Builder",
        "Ilk planini kaydet": "Save your first plan",
        "Favori Avcisi": "Favorite Hunter",
        "3 favori rota sec": "Select 3 favorite routes",
        "Fiyat Takipcisi": "Price Tracker",
        "Bir fiyat alarmi kur": "Set a price alert",
        "Plan Ustasi": "Plan Master",
        "3 plan kaydet": "Save 3 plans",
        "Henüz durak eklenmedi.": "No stops added yet.",
        
        "Lütfen plan kaydetmek için giriş yapın.": "Please log in to save your plan.",
        "Plan kaydetmek için giriş yap.": "Please log in to save your plan.",
        "Plan başarıyla kaydedildi!": "Plan saved successfully!",
        "Plan kaydedilirken bir hata oluştu.": "An error occurred while saving the plan.",
        "Ad Soyad sadece harf ve bosluk icermeli.": "Full Name must only contain letters and spaces.",
        "Profil güncellendi.": "Profile updated.",
        "Profil güncellenirken bir hata oluştu: ": "An error occurred while updating the profile: ",
        "Plan silindi.": "Plan deleted.",
        "Favorilere eklemek için giriş yap.": "Please log in to add to favorites.",
        "Favorilerden çıkarıldı.": "Removed from favorites.",
        "Favorilere eklendi.": "Added to favorites.",
        "Giriş yapıldı.": "Logged in.",
        "E-posta veya şifre hatalı.": "Invalid email or password.",
        "Giriş hatası: ": "Login error: ",
        "Kayıt tamamlandı, hoş geldin!": "Registration complete, welcome!",
        "Bu e-posta zaten kayıtlı.": "This email is already registered.",
        "Çıkış yapıldı.": "Logged out.",
        "Çoklu rota planınız başarıyla kaydedildi!": "Your multi-route plan has been saved successfully!",
        "Rota planı panoya kopyalandı!": "Route plan copied to clipboard!",
        "Kopyalanırken hata oluştu.": "An error occurred while copying.",
        "Tarih seçin...": "Select date...",
        "Kaç gün?": "How many days?",
        "1 Kişi": "1 Person",
        "Paris, Japonya, müze...": "Paris, Japan, museum...",
        "Bir şey sor...": "Ask anything...",
        "Yanıtını yaz...": "Write your reply...",
        "AI asistanınız burada": "AI assistant is here",
        "Seyahat asistanın": "Your travel assistant",
        "Merhaba! Seyahat rotası, bütçe, vize veya konaklama hakkında bir şeyler sorabilirsin.": "Hello! You can ask anything about travel routes, budget, visa, or accommodation.",
        "Hepsi": "All",
        "Vize & Pasaport": "Visa & Passport",
        "Konaklama": "Accommodation",
        "Ulaşım": "Transportation",
        "Tavsiyeler": "Recommendations",
        "Kategoriler": "Categories",
        "Kategori": "Category",
        "+ Yeni Başlık Aç": "+ Open New Topic",
        "Başlık": "Title",
        "Mesaj": "Message",
        "Vazgeç": "Cancel",
        "Yayınla": "Publish",
        "Yanıtın": "Your reply",
        "Fotoğraf ekle": "Add photo",
        "Yanıt Gönder": "Send Reply",
        "Yanıt vermek için giriş yap": "Log in to reply",
        "Seyahat Topluluğu": "Travel Community",
        "Bilgi paylaş, sorularını sor, diğer gezginlerle tanış.": "Share information, ask questions, and meet other travelers.",
        "Birden fazla destinasyonu sırasıyla ekleyin, seyahatinizin toplam bütçesini ve haritasını çıkarın.": "Add multiple destinations in order, map out your journey and calculate the total budget.",
        "+ Yeni Durak Ekle": "+ Add New Stop",
        "Ekle": "Add",
        "Seyahat Durakları": "Travel Stops",
        "Seyahat Stili": "Travel Style",
        "Rota Haritası": "Route Map",
        "Durakları ve Detayları Belirleyin": "Set Stops and Details",
        "Son Çevirmeler": "Recent Conversions",
        "Temizle": "Clear",
        "Para Dönüştür": "Convert",
        "Para birimi": "Currency",
        "TRY karşılığı": "TRY Equivalent",
        "Destinasyon Detayı": "Destination Details",
        "yorum": "reviews",
        "Güncel Hava Durumu": "Current Weather",
        "Popüler Noktalar": "Popular Spots",
        "Bilgi bulunamadı.": "No information found.",
        "Yaklaşan Etkinlikler": "Upcoming Events",
        "Belirsiz": "TBD",
        "Yakın zamanda etkinlik yok.": "No upcoming events.",
        "Gezi İpuçları": "Travel Tips",
        "Şehir hakkında güncel ipuçları yüklenemedi.": "Could not load travel tips.",
        "Anlık Hava": "Current Weather",
        "tamamlandı": "completed",
        "Seyahat Checklist": "Travel Checklist",
        "Gezgin": "Traveler",
        "Yanıt": "Reply",
        "Yanıtlar": "Replies",
        "Üye": "Member",
        "Fotoğraflı": "With Photo",
        "Aktif tartışma": "Active discussion",
        "Tarih doğrulandı": "Date verified",
        "Henüz yanıt yok.": "No replies yet.",
        "Tekrar Dene": "Retry",
        "Önce bir hesaplama yapın.": "Please calculate a budget first.",
        "Önce bir plan hesaplayın.": "Please calculate a plan first.",
        "Once bir hesaplama yapin.": "Please calculate a budget first.",
        "⚠️ Bu destinasyon zaten karşılaştırma listesinde!": "⚠️ This destination is already in the comparison list!",
        "⚠️ En fazla 4 destinasyon karşılaştırabilirsiniz. Birini çıkarın.": "⚠️ You can compare up to 4 destinations. Remove one first.",
        "Link kopyalandı! 📋": "Link copied! 📋",
        "Plan metni kopyalandı.": "Plan text copied to clipboard.",
        "Kopyalama desteklenmiyor.": "Copying is not supported by your browser.",
        "Lütfen hesaplama yapmak için eksik alanları (Nereden, Süre vb.) doldurun.": "Please fill in the missing fields (From, Duration, etc.) to calculate.",
        "Lütfen bir yıldız derecelendirmesi seçin. ⭐": "Please select a star rating. ⭐",
        "Lütfen en az 3 karakter yorum yazın. ✍️": "Please write at least 3 characters of comment. ✍️",
        "Yorumunuz başarıyla kaydedildi! ✅": "Your review was successfully saved! ✅",
        "Sistem hatası oluştu, lütfen tekrar deneyin.": "A system error occurred, please try again.",
        "Plan silindi.": "Plan deleted.",
        "Favorilerden çıkarıldı.": "Removed from favorites.",
        "Favorilere eklendi.": "Added to favorites.",
        "Giriş yapıldı.": "Logged in successfully.",
        "E-posta veya şifre hatalı.": "Invalid email or password.",
        "Çıkış yapıldı.": "Logged out successfully.",
        "Başlık açmak için giriş yapmalısınız.": "You must log in to open a topic.",
        "WAYG AI kullanmak icin giris yapmalisiniz.": "You must log in to use WAYG AI.",
        "Yanıt en az 3 karakter olmalı.": "Reply must be at least 3 characters.",
        "Yanıt gönderildi.": "Reply sent successfully.",
        "📋 Rota planı panoya kopyalandı!": "📋 Route plan copied to clipboard!",

        // Section eyebrows
        "Destinasyonlar": "Destinations",
        "Bütçeye Göre Öneriler": "Budget Suggestions",
        "Dünya Haritası": "World Map",
        "Dünyayı Keşfet": "Explore the World",
        "Döviz Kurları": "Currency Rates",
        "Çoklu Rota": "Multi-Route",
        "Rota Oluşturucu": "Route Builder",
        "Hesabım": "My Account",
        "Kaydedilenler": "Saved",
        "Forum": "Forum",
        "Hakkımızda": "About Us",
        "Yardım / SSS": "Help / FAQ",
        "İletişim": "Contact",
        "Yönetim": "Management",
        "Yönetici Paneli": "Admin Panel",

        // Budget/form section buttons
        "Önerileri Listele": "List Suggestions",
        "Keşfetmeye Başla": "Start Exploring",
        "Çevir": "Convert",
        "Gönder": "Submit",
        "Kaydet": "Save",

        // Rates / Converter
        "Tutar": "Amount",
        "Hedef Para Birimi": "Target Currency",
        "USD - Dolar": "USD - US Dollar",
        "GBP - Sterlin": "GBP - British Pound",
        "JPY - Japon Yeni": "JPY - Japanese Yen",
        "TRY - Türk Lirası": "TRY - Turkish Lira",
        "EUR - Euro": "EUR - Euro",
        "USD - Dolar": "USD - US Dollar",

        // Map legend
        "Ekonomik": "Budget",
        "Orta": "Mid-range",
        "Lüks": "Luxury",

        // Explore empty state
        "Henüz bir şehir aramadınız. Üstteki kutucuğa bir şehir yazarak başlayın!": "You haven't searched for a city yet. Type a city name in the box above to get started!",

        // Map search
        "Haritada şehir ara...": "Search city on map...",

        // Auth page
        "Planlarını kaydet, rotalarını yönet": "Save your plans, manage your routes",
        "Giriş Yap": "Log In",
        "Kayıt Ol": "Sign Up",
        "Beni hatırla": "Remember me",
        "Şifremi unuttum": "Forgot password",
        "Şifremi Unuttum": "Forgot Password",
        "Şifrenizi sıfırlamak için e-posta adresinizi girin. Size bir sıfırlama bağlantısı göndereceğiz.": "Enter your email address to reset your password. We will send you a reset link.",
        "Sıfırlama Bağlantısı Gönder": "Send Reset Link",
        "Giriş Yap Ekranına Dön": "Back to Login",
        "Yeni Şifre Belirle": "Set New Password",
        "Lütfen hesabınız için yeni bir şifre girin.": "Please enter a new password for your account.",
        "Şifreyi Güncelle": "Update Password",

        // Footer
        "WAYG Hakkında": "About WAYG",
        "Özellikler": "Features",
        "Destek": "Support",
        "Maliyet Hesaplama": "Cost Calculator",
        "Bütçeye Göre Öneriler": "Budget Suggestions",
        "Yardım / SSS": "Help / FAQ",
        "© 2026 WAYG - Where Are You Going. Tüm hakları saklıdır.": "© 2026 WAYG - Where Are You Going. All rights reserved.",

        // About page
        "WAYG seyahat öncesi bütçe belirsizliğini azaltır.": "WAYG reduces budget uncertainty before travel.",

        // Profile section
        "Profil Bilgilerim": "My Profile",
        "Planlarım": "My Plans",
        "Favorilerim": "My Favorites",

        // Community page
        "Seyahat Topluluğu": "Travel Community",

        // Rate converter labels
        "Kur Çevirici": "Currency Converter",

        // Multi-route labels
        "Seyahat Stili": "Travel Style",
        "Kişi Sayısı": "Number of People",

        // Extra placeholders
        "Hangi şehri merak ediyorsun?": "Which city are you curious about?",
        "Haritada şehir ara...": "Search city on map...",
        "Toplam bütçe": "Total Budget",
        "Gün": "Days",
        "Kişi": "People",
        "Tür": "Style",
        "Arama": "Search",
        "Vize durumu": "Visa Status",
        "Favoriler": "Favorites",
        "Moderasyon": "Moderation",

        // Map legend
        "Ekonomik": "Budget",
        "Orta": "Mid-range"
    }
};

const TRANSLATION_OVERRIDES = {
    tr: {
        "Rotanı seç. Bütçeni bil. Yola çık.": "Rotanı seç. Bütçeni bil. Yola çık.",
        "Ulaşım, konaklama ve günlük harcamaları tek yerde hesapla; sana uygun rotaları güvenle keşfet.": "Ulaşım, konaklama ve günlük harcamaları tek yerde hesapla; sana uygun rotaları güvenle keşfet.",
        "Seyahat maliyetini öğren": "Seyahat maliyetini öğren",
        "Rota bilgilerini gir, tahmini bütçeni anında göre.": "Rota bilgilerini gir, tahmini bütçeni anında göre.",
        "Bütçeme göre bul": "Bütçeme göre bul",
        "Parana uygun rotaları gör": "Parana uygun rotaları gör",
        "AI ile planla": "AI ile planla",
        "Gün gün rota taslağı oluştur": "Gün gün rota taslağı oluştur",
        "Haritada keşfet": "Haritada keşfet",
        "Yeni destinasyonlara göz at": "Yeni destinasyonlara göz at",
        "Bana uygun şehir bul": "Bana uygun şehir bul",
        "5 soruda seyahat tarzini cikaralim": "5 soruda seyahat tarzını çıkaralım",
        "Bütçe, tempo, ilgi alani ve mevsime gore en uygun rotalari onerir.": "Bütçe, tempo, ilgi alanı ve mevsime göre en uygun rotaları önerir.",
        "Planı Düzenle": "Planı Düzenle",
        "Gezi Notlari": "Gezi Notları",
        "Fiyat Alarmi": "Fiyat Alarmı",
        "Favorilerine gore rota onerileri ve hesaplama tercihleri daha isabetli siralanir.": "Favorilerine göre rota önerileri ve hesaplama tercihleri daha isabetli sıralanır.",
        "Ilk planini kaydet": "İlk planını kaydet",
        "Favori Avcisi": "Favori Avcısı",
        "3 favori rota sec": "3 favori rota seç",
        "Fiyat Takipcisi": "Fiyat Takipçisi",
        "Plan Ustasi": "Plan Ustası",
        "Önce bir plan hesaplayın.": "Önce bir plan hesaplayın.",
        "Once bir hesaplama yapin.": "Önce bir hesaplama yapın.",
        "WAYG AI kullanmak icin giris yapmalisiniz.": "WAYG AI kullanmak için giriş yapmalısınız.",
        "Fotoğraf ekle": "Fotoğraf ekle",
        "Seyahat Checklist": "Seyahat Kontrol Listesi",
        "Giriş Yap / Kayıt Ol": "Giriş Yap / Kayıt Ol",
        "Rota hesaplamak için en az bir durak ekleyin.": "Rota hesaplamak için en az bir durak ekleyin."
    },
    en: {
        "gün": "days",
        "kişi": "people",
        "gece konaklama": "nights",
        "Ulaşım": "Transport",
        "Ekstra": "Extras",
        "Gidiş-Dönüş": "Round trip",
        "Sadece Gidiş": "One way",
        "Bütçeme Göre": "Budget Match",
        "Döviz Kurları": "Exchange Rates",
        "Çoklu Rota": "Multi-City Trip",
        "Giriş Yap / Kayıt Ol": "Log In / Sign Up",
        "Giriş Yap": "Log In",
        "Çıkış Yap": "Log Out",
        "Ad Soyad": "Full Name",
        "E-posta": "Email",
        "Şifre": "Password",
        "Beni hatırla": "Remember me",
        "Yeni Şifre": "New Password",
        "Yeni Şifre (Tekrar)": "Confirm New Password",
        "Rotanı seç. Bütçeni bil. Yola çık.": "Choose your route. Know your budget. Go.",
        "Ulaşım, konaklama ve günlük harcamaları tek yerde hesapla; sana uygun rotaları güvenle keşfet.": "Estimate transport, accommodation, and daily costs in one place, then discover trips that fit you.",
        "Seyahat maliyetini öğren": "Estimate your trip cost",
        "Rota bilgilerini gir, tahmini bütçeni anında göre.": "Enter your trip details and get an instant estimate.",
        "Bütçeme göre bul": "Find trips by budget",
        "Parana uygun rotaları gör": "See routes that fit your budget",
        "AI ile planla": "Plan with AI",
        "Gün gün rota taslağı oluştur": "Build a day-by-day itinerary",
        "Haritada keşfet": "Explore the map",
        "Yeni destinasyonlara göz at": "Discover new destinations",
        "Ulaşım Yöntemi": "Transport",
        "Ulaşım Yönü": "Trip Type",
        "Seyahat Süresi": "Trip Length",
        "Kişi Sayısı": "Travelers",
        "Seyahat Türü": "Travel Style",
        "Sonuç Para Birimi": "Display Currency",
        "Maliyeti Hesapla": "Calculate Trip Cost",
        "Hızlı destinasyon seçimi": "Quick Picks",
        "Sana Göre": "For You",
        "Kişi özel rota önerileri": "Recommended for You",
        "Bana uygun şehir bul": "Find My Match",
        "5 soruda seyahat tarzini cikaralim": "Find your travel style in 5 questions",
        "Bütçe, tempo, ilgi alani ve mevsime gore en uygun rotalari onerir.": "Get route ideas based on your budget, pace, interests, and season.",
        "Teste Basla": "Start Quiz",
        "Gidilecek yerler listesi": "Destinations",
        "Ege & Akdeniz": "Aegean & Mediterranean",
        "Vizesiz Rotalar": "Visa-Free Routes",
        "Uzak Rotalar": "Long-Haul Routes",
        "Bütçene sığan rotaları bul": "Find trips that fit your budget",
        "Destinasyonları Haritada Keşfet": "Explore Destinations on the Map",
        "Şehirleri Canlı Verilerle Keşfet": "Explore Cities with Live Data",
        "Seyahat masrafları için kur tablosu": "Exchange rates for travel costs",
        "Para Dönüştür": "Currency Converter",
        "Çoklu Rota & Interrail Planlayıcı": "Multi-City Trip Planner",
        "Duraklar ve Detaylar Belirleyin": "Build Your Route",
        "Başlangıç Noktası": "Starting City",
        "Başlangıç Noktası (Nereden)": "Starting City",
        "Duraklar": "Stops",
        "Yeni Durak Ekle": "Add a Stop",
        "Genel Seyahat Tarzı": "Travel Style",
        "Rotayı Hesapla": "Calculate Route",
        "Durak Ekle": "Add Stop",
        "Planı Düzenle": "Edit Plan",
        "Gezi Notlari": "Trip Notes",
        "Fiyat Alarmi": "Price Alert",
        "Karşılaştırmaya Ekle": "Add to Comparison",
        "Maliyet Karşılaştırması": "Cost Comparison",
        "Destinasyonları Karşılaştır": "Compare Destinations",
        "Paylaş / İndir": "Share / Download",
        "Profil Bilgilerim": "Profile Details",
        "WAYG seyahat öncesi bütçe belirsizliğini azaltır": "WAYG helps you plan travel costs before you go",
        "Görüş ve öneri formu": "Feedback Form",
        "Günlük Bütçe Bandı": "Daily Budget Range",
        "Seçili stile göre öneri:": "Recommendation for your selected style:",
        "Gitmeden Önce": "Before You Go",
        "Kullanıcı paneli için giriş yap.": "Log in to open your account panel.",
        "Boş Rota": "Empty Route",
        "Karşılaştırmada": "Added",
        "Karşılaştırmayı Gör": "View Comparison",
        "Kaydedilmiş plan bulunmuyor.": "No saved plans yet.",
        "Henüz favori destinasyon eklemediniz.": "You have not added any favorite destinations yet.",
        "Favori Profili": "Favorite Profile",
        "Seyahat tarzın:": "Your travel style:",
        "Favorilerine gore rota onerileri ve hesaplama tercihleri daha isabetli siralanir.": "Your favorites help WAYG rank route ideas and cost preferences more accurately.",
        "Profil ilerlemesi": "Profile Progress",
        "Rota Kurucu": "Route Builder",
        "Ilk planini kaydet": "Save your first plan",
        "Favori Avcisi": "Favorite Finder",
        "3 favori rota sec": "Pick 3 favorite routes",
        "Fiyat Takipcisi": "Price Watcher",
        "Bir fiyat alarmi kur": "Create a price alert",
        "Plan Ustasi": "Planning Pro",
        "3 plan kaydet": "Save 3 plans",
        "Henüz durak eklenmedi.": "No stops yet. Add a destination to start building your route.",
        "Lütfen plan kaydetmek için giriş yapın.": "Log in to save this plan.",
        "Plan kaydetmek için giriş yap.": "Log in to save this plan.",
        "Ad Soyad sadece harf ve bosluk icermeli.": "Full name can only contain letters and spaces.",
        "Giriş yapıldı.": "You are logged in.",
        "Çıkış yapıldı.": "You are logged out.",
        "Tarih seçin...": "Select a date...",
        "Kaç gün?": "How many days?",
        "Bir şey sor...": "Ask a travel question...",
        "AI asistanınız burada": "Your AI assistant is here",
        "Seyahat asistanın": "Your travel assistant",
        "Merhaba! Seyahat rotası, bütçe, vize veya konaklama hakkında bir şeyler sorabilirsin.": "Hi! Ask me about routes, budgets, visas, accommodation, or trip ideas.",
        "+ Yeni Başlık Aç": "+ New Topic",
        "Fotoğraf ekle": "Add a photo",
        "Yanıt vermek için giriş yap": "Log in to reply",
        "Bilgi paylaş, sorularını sor, diğer gezginlerle tanış.": "Share tips, ask questions, and meet other travelers.",
        "Birden fazla destinasyonu sırasıyla ekleyin, seyahatinizin toplam bütçesini ve haritasını çıkarın.": "Add destinations in order, then calculate your total budget and route map.",
        "+ Yeni Durak Ekle": "+ Add a Stop",
        "Seyahat Durakları": "Route Stops",
        "Rota Haritası": "Route Map",
        "Durakları ve Detayları Belirleyin": "Build Your Route",
        "Son Çevirmeler": "Recent Conversions",
        "Temizle": "Clear",
        "TRY karşılığı": "Value in TRY",
        "Destinasyon Detayı": "Destination Details",
        "yorum": "reviews",
        "Yakın zamanda etkinlik yok.": "No upcoming events found.",
        "Şehir hakkında güncel ipuçları yüklenemedi.": "Could not load current city tips.",
        "Anlık Hava": "Live Weather",
        "Seyahat Checklist": "Travel Checklist",
        "Fotoğraflı": "Includes photo",
        "Aktif tartışma": "Active discussion",
        "Tarih doğrulandı": "Date verified",
        "Önce bir hesaplama yapın.": "Run a calculation first.",
        "Önce bir plan hesaplayın.": "Calculate a plan first.",
        "Once bir hesaplama yapin.": "Run a calculation first.",
        "Lütfen en az 3 karakter yorum yazın. ✍️": "Please write a comment with at least 3 characters. ✍️",
        "Başlık açmak için giriş yapmalısınız.": "Log in to start a topic.",
        "WAYG AI kullanmak icin giris yapmalisiniz.": "Log in to use WAYG AI.",
        "Yanıt en az 3 karakter olmalı.": "Your reply must be at least 3 characters.",
        "Dünya Haritası": "World Map",
        "Bütçeye Göre Öneriler": "Budget Picks",
        "Önerileri Listele": "Show Recommendations",
        "Gönder": "Send",
        "Hangi şehri merak ediyorsun?": "Which city do you want to explore?",
        "Toplam bütçe": "Total Budget",
        "Vize durumu": "Visa Status",
        "Planlarını kaydet, rotalarını yönet": "Save your plans and manage your routes",
        "Sıfırlama Bağlantısı Gönder": "Send Reset Link",
        "Giriş Yap Ekranına Dön": "Back to Log In",
        "WAYG seyahat öncesi bütçe belirsizliğini azaltır.": "WAYG helps make trip costs clearer before you travel.",
        "Rota hesaplamak için en az bir durak ekleyin.": "Add at least one stop to calculate your route."
    }
};

Object.assign(TRANSLATIONS.tr, TRANSLATION_OVERRIDES.tr);
Object.assign(TRANSLATIONS.en, TRANSLATION_OVERRIDES.en);

Object.keys(TRANSLATIONS.en).forEach(key => {
    if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS.tr, key)) {
        TRANSLATIONS.tr[key] = key;
    }
});

const COUNTRY_TRANSLATIONS = {
    en: {
        'ABD': 'USA',
        'Almanya': 'Germany',
        'Arjantin': 'Argentina',
        'Avustralya': 'Australia',
        'Avusturya': 'Austria',
        'Belçika': 'Belgium',
        'Birleşik Arap Emirlikleri': 'United Arab Emirates',
        'Bosna Hersek': 'Bosnia and Herzegovina',
        'Brezilya': 'Brazil',
        'Bulgaristan': 'Bulgaria',
        'Danimarka': 'Denmark',
        'Endonezya': 'Indonesia',
        'Fas': 'Morocco',
        'Fransa': 'France',
        'Güney Afrika': 'South Africa',
        'Güney Kore': 'South Korea',
        'Hindistan': 'India',
        'Hollanda': 'Netherlands',
        'Hong Kong': 'Hong Kong',
        'Hırvatistan': 'Croatia',
        'Japonya': 'Japan',
        'Kanada': 'Canada',
        'Katar': 'Qatar',
        'Macaristan': 'Hungary',
        'Malezya': 'Malaysia',
        'Meksika': 'Mexico',
        'Mısır': 'Egypt',
        'Polonya': 'Poland',
        'Portekiz': 'Portugal',
        'Romanya': 'Romania',
        'Singapur': 'Singapore',
        'Sırbistan': 'Serbia',
        'Tayland': 'Thailand',
        'Turkiye': 'Turkey',
        'Türkiye': 'Turkey',
        'Vietnam': 'Vietnam',
        'Yunanistan': 'Greece',
        'Çek Cumhuriyeti': 'Czech Republic',
        'İngiltere': 'United Kingdom',
        'İspanya': 'Spain',
        'İsveç': 'Sweden',
        'İsviçre': 'Switzerland',
        'İtalya': 'Italy',
        'İzlanda': 'Iceland'
    }
};

const TAG_TRANSLATIONS = {
    en: {
        'ada': 'island',
        'afrika': 'Africa',
        'alışveriş': 'shopping',
        'antik': 'ancient',
        'asya': 'Asia',
        'bira': 'beer',
        'bisiklet': 'cycling',
        'deniz': 'sea',
        'doga': 'nature',
        'doğa': 'nature',
        'ege': 'Aegean',
        'ekonomik': 'budget',
        'eğlence': 'entertainment',
        'fotograf': 'photography',
        'fotoğraf': 'photography',
        'gastronomi': 'gastronomy',
        'gece hayatı': 'nightlife',
        'gelenek': 'tradition',
        'gol': 'lake',
        'göl': 'lake',
        'hamam': 'turkish bath',
        'ic rota': 'domestic',
        'iç rota': 'domestic',
        'kahve': 'coffee',
        'kanal': 'canal',
        'karadeniz': 'Black Sea',
        'kayak': 'skiing',
        'komşu': 'neighbour',
        'kultur': 'culture',
        'kuzey': 'north',
        'kültür': 'culture',
        'kısa tatil': 'short holiday',
        'liman': 'port',
        'lüks': 'luxury',
        'macera': 'adventure',
        'manzara': 'scenery',
        'metropol': 'metropolis',
        'mimari': 'architecture',
        'moda': 'fashion',
        'modern': 'modern',
        'muze': 'museum',
        'müze': 'museum',
        'nehir': 'river',
        'nostalji': 'nostalgia',
        'okyanus': 'ocean',
        'ortaçağ': 'medieval',
        'pazar': 'bazaar',
        'piramit': 'pyramid',
        'plaj': 'beach',
        'riviera': 'riviera',
        'romantik': 'romantic',
        'rönesans': 'renaissance',
        'sahil': 'coast',
        'sanat': 'art',
        'saray': 'palace',
        'siyaset': 'politics',
        'tango': 'tango',
        'tapınak': 'temple',
        'tarih': 'history',
        'tasarım': 'design',
        'teknoloji': 'technology',
        'tuna': 'Danube',
        'uzak rota': 'long-haul',
        'vizesiz': 'visa-free',
        'wellness': 'wellness',
        'yakın rota': 'short-haul',
        'yayla': 'highland',
        'yaz': 'summer',
        'yemek': 'food',
        'çikolata': 'chocolate',
        'çöl': 'desert',
        'şehir': 'city'
    }
};

const UI_SELECTORS_MAP = {
    '.nav-link[data-route="home"]': 'Ana Sayfa',
    '.nav-link[data-route="budget"]': 'Bütçeme Göre',
    '.nav-link[data-route="explore"]': 'Keşfet',
    '.nav-link[data-route="map"]': 'Harita',
    '.nav-link[data-route="community"]': 'Topluluk',
    '.nav-link[data-route="rates"]': 'Döviz Kurları',
    '.nav-link[data-route="multi-route"]': 'Çoklu Rota',
    
    '.mobile-nav-link[data-route="home"]': 'Ana Sayfa',
    '.mobile-nav-link[data-route="budget"]': 'Bütçeme Göre',
    '.mobile-nav-link[data-route="explore"]': 'Keşfet',
    '.mobile-nav-link[data-route="map"]': 'Harita',
    '.mobile-nav-link[data-route="community"]': 'Topluluk',
    '.mobile-nav-link[data-route="rates"]': 'Döviz Kurları',
    '.mobile-nav-link[data-route="multi-route"]': 'Çoklu Rota',
    
    '#loginNavBtn': 'Giriş Yap / Kayıt Ol',
    '#loginNavBtnMobile': 'Giriş Yap / Kayıt Ol',
    '#mobileDrawerUserName': 'Kullanıcı',
    '#mobileLogoutBtn': 'Çıkış Yap',
    '.mobile-nav-user-sub': 'Profilimi Gör',
    '.mobile-nav-user-btn[data-route="profile"]': 'Profil',
    '.mobile-nav-user-btn[data-route="plans"]': 'Planlarım',
    '.mobile-nav-user-btn[data-route="favorites"]': 'Favorilerim',
    
    '#homeTitle': 'Rotanı seç. Bütçeni bil. Yola çık.',
    '#homeTitle + .hero-lead': 'Ulaşım, konaklama ve günlük harcamaları tek yerde hesapla; sana uygun rotaları güvenle keşfet.',
    '.calculator-heading h2': 'Seyahat maliyetini öğren',
    '.calculator-heading p': 'Rota bilgilerini gir, tahmini bütçeni anında göre.',
    '.hero-shortcuts button:nth-child(1) strong': 'Bütçeme göre bul',
    '.hero-shortcuts button:nth-child(1) small': 'Parana uygun rotaları gör',
    '.hero-shortcuts button:nth-child(2) strong': 'AI ile planla',
    '.hero-shortcuts button:nth-child(2) small': 'Gün gün rota taslağı oluştur',
    '.hero-shortcuts button:nth-child(3) strong': 'Haritada keşfet',
    '.hero-shortcuts button:nth-child(3) small': 'Yeni destinasyonlara göz at',
    '#destinationsTitle': 'Gidilecek yerler listesi',
    '#budgetTitle': 'Bütçene sığan rotaları bul',
    '#mapTitle': 'Destinasyonları Haritada Keşfet',
    '#exploreTitle': 'Şehirleri Canlı Verilerle Keşfet',
    '#ratesTitle': 'Seyahat masrafları için kur tablosu',
    '#multiRouteTitle': 'Çoklu Rota & Interrail Planlayıcı',
    '#profileTitle': 'Profil Bilgilerim',
    '#plansTitle': 'Planlarım',
    '#favoritesTitle': 'Favorilerim',
    '#communityTitle': 'Seyahat Topluluğu',
    '#aboutTitle': 'WAYG seyahat öncesi bütçe belirsizliğini azaltır',
    '#helpTitle': 'Sıkça Sorulan Sorular',
    '#contactTitle': 'Görüş ve öneri formu',
    
    '[aria-labelledby="featuredTitle"] .eyebrow': 'Öne Çıkanlar',
    '#featuredTitle': 'Hızlı destinasyon seçimi',
    '[aria-labelledby="personalizedTitle"] .eyebrow': 'Sana Göre',
    '#personalizedTitle': 'Kişi özel rota önerileri',
    '[aria-labelledby="tripMatchTitle"] .eyebrow': 'Mini Test',
    '#tripMatchTitle': 'Bana uygun şehir bul',
    '.trip-match-panel h3': '5 soruda seyahat tarzini cikaralim',
    '.trip-match-panel p': 'Bütçe, tempo, ilgi alani ve mevsime gore en uygun rotalari onerir.',
    '#openTripMatchBtn': 'Teste Basla',
    '[aria-labelledby="aiPlannerTitle"] .eyebrow': 'AI Planlayıcı',
    '#aiPlannerTitle': 'Dakikalar içinde rota taslağı',
    '#aiPlannerForm button[type="submit"]': 'Plan Taslağı Oluştur',
    '#aiPlannerResult.empty-state': 'Bir destinasyon seçip plan taslağını oluşturun.',
    
    '#calculatorForm button[type="submit"]': 'Maliyeti Hesapla',
    '#multiRouteForm button[type="submit"]': 'Rotayı Hesapla',
    '#addStopBtn': 'Durak Ekle',
    
    '#saveCurrentPlanBtn': 'Planı Kaydet',
    '#editPlanBtn': 'Planı Düzenle',
    '#calendarPlanBtn': 'Takvime Ekle',
    '#planNotesBtn': 'Gezi Notlari',
    '#priceAlertBtn': 'Fiyat Alarmi',
    '#addToCompareBtn': 'Karşılaştırmaya Ekle',
    '.comparison-section .eyebrow': 'Maliyet Karşılaştırması',
    '.comparison-section h2': 'Destinasyonları Karşılaştır',
    '#clearCompareBtn': 'Temizle',
    '#shareResultBtn': 'Paylaş / İndir',
    '#goToCompareBtn': 'Karşılaştırmayı Gör',
    
    'label[for="exploreCityInput"]': 'Şehir adı girin (Örn: Berlin, New York, Londra)',
    'label[for="exploreDateInput"]': 'Tarih Seçin (opsiyonel)',
    
    '#contactForm label:nth-of-type(1)': 'Ad Soyad',
    '#contactForm label:nth-of-type(2)': 'E-posta',
    '#contactForm label:nth-of-type(3)': 'Mesaj',
    
    '.footer-grid div:nth-child(1) h4': 'WAYG Hakkında',
    '.footer-grid div:nth-child(2) h4': 'Özellikler',
    '.footer-grid div:nth-child(3) h4': 'Destek',
    
    '#aiAssistantPrompt': 'AI asistanınız burada',
    '.ai-panel-header-info div span': 'Seyahat asistanın',
    '.ai-chat-welcome p': 'Merhaba! Seyahat rotası, bütçe, vize veya konaklama hakkında bir şeyler sorabilirsin.',
    '.community-categories h4': 'Kategoriler',
    '#newTopicBtn': '+ Yeni Başlık Aç',
    '.cat-link[data-cat="all"]': 'Hepsi',
    '.cat-link[data-cat="vize"]': 'Vize & Pasaport',
    '.cat-link[data-cat="konaklama"]': 'Konaklama',
    '.cat-link[data-cat="ulasim"]': 'Ulaşım',
    '.cat-link[data-cat="oneriler"]': 'Tavsiyeler',
    '#communityTitle + p': 'Bilgi paylaş, sorularını sor, diğer gezginlerle tanış.',
    '#multiRouteTitle + p': 'Birden fazla destinasyonu sırasıyla ekleyin, seyahatinizin toplam bütçesini ve haritasını çıkarın.',
    '.add-stop-box span': '+ Yeni Durak Ekle',
    '#multiRouteAddBtn': 'Ekle',
    '#clearAllStopsBtn': 'Temizle',
    '.stops-container label': 'Seyahat Durakları',
    '.origin-item .stop-label': 'Başlangıç Noktası (Nereden)',
    '.route-map-label': 'Rota Haritası',
    '.multi-route-config h2': 'Durakları ve Detayları Belirleyin',
    '.rates-layout thead th:nth-child(1)': 'Para birimi',
    '.rates-layout thead th:nth-child(2)': 'TRY karşılığı',
    '.rates-layout h2': 'Para Dönüştür',
    '.conversion-history-header span': 'Son Çevirmeler',
    '#clearHistoryBtn': 'Temizle',

    // Section eyebrows
    '#destinations .eyebrow': 'Destinasyonlar',
    '#destinations h1': 'Gidilecek yerler listesi',
    '#destinations label.search-field': 'Arama',
    '#destinations label:not(.search-field):nth-of-type(2)': 'Para birimi',
    '#destinations label:not(.search-field):nth-of-type(3)': 'Vize durumu',
    '#budget .section-heading .eyebrow': 'Bütçeye Göre Öneriler',
    '#budget h1': 'Bütçene sığan rotaları bul',
    '#map .section-heading .eyebrow': 'Dünya Haritası',
    '#explore .section-heading .eyebrow': 'Dünyayı Keşfet',
    '#rates .section-heading .eyebrow': 'Döviz Kurları',
    '.rates-layout .eyebrow': 'Kur Çevirici',
    '#multi-route .section-heading .eyebrow': 'Çoklu Rota',
    '.multi-route-config .eyebrow': 'Rota Oluşturucu',
    '.multi-route-config h2': 'Durakları ve Detayları Belirleyin',
    '#profile .section-heading .eyebrow': 'Hesabım',
    '#plans .section-heading .eyebrow': 'Kaydedilenler',
    '#favorites .section-heading .eyebrow': 'Favoriler',
    '#community .section-heading .eyebrow': 'Forum',
    '#about .eyebrow': 'Hakkımızda',
    '#help .eyebrow': 'Yardım / SSS',
    '#contact .eyebrow': 'İletişim',

    // Budget form
    '#budgetForm label:nth-of-type(5) button': 'Önerileri Listele',
    '#budgetForm button[type="submit"]': 'Önerileri Listele',

    // Explore form
    '#exploreForm button[type="submit"]': 'Keşfetmeye Başla',
    '#exploreResults .empty-state': 'Henüz bir şehir aramadınız. Üstteki kutucuğa bir şehir yazarak başlayın!',

    // Rates converter
    '#converterForm button[type="submit"]': 'Çevir',
    '#converterForm label:nth-of-type(1)': 'Tutar',
    '#converterForm label:nth-of-type(2)': 'Hedef Para Birimi',

    // Map legend
    '.map-legend .legend-economy + *': 'Ekonomik',

    // Contact form
    '#contactForm button[type="submit"]': 'Gönder',
    '#contactTitle': 'Görüş ve öneri formu',

    // Auth page
    '.auth-subtitle': 'Planlarını kaydet, rotalarını yönet',
    '.auth-tab[data-auth-tab="login"]': 'Giriş Yap',
    '.auth-tab[data-auth-tab="register"]': 'Kayıt Ol',
    '#loginForm label:nth-of-type(1)': 'E-posta',
    '#loginForm label:nth-of-type(2)': 'Şifre',
    '#loginForm .checkbox-label': 'Beni hatırla',
    '#loginForm button[type="submit"]': 'Giriş Yap',
    '#forgotPasswordForm label': 'E-posta',
    '#confirmResetPasswordForm label:nth-of-type(1)': 'Yeni Şifre',
    '#confirmResetPasswordForm label:nth-of-type(2)': 'Yeni Şifre (Tekrar)',
    '#registerForm label:nth-of-type(1)': 'Ad Soyad',
    '#registerForm label:nth-of-type(2)': 'E-posta',
    '#registerForm label:nth-of-type(3)': 'Şifre',
    '#registerForm button[type="submit"]': 'Kayıt Ol',
    '#forgotPasswordBtn': 'Şifremi unuttum',
    '#forgotPasswordForm button[type="submit"]': 'Sıfırlama Bağlantısı Gönder',
    '#backToLoginBtn': 'Giriş Yap Ekranına Dön',
    '#confirmResetPasswordForm button[type="submit"]': 'Şifreyi Güncelle',

    // Footer
    '.footer-inner .footer-col:nth-child(1) h4': 'WAYG Hakkında',
    '.footer-inner .footer-col:nth-child(2) h4': 'Özellikler',
    '.footer-inner .footer-col:nth-child(3) h4': 'Destek',
    '.footer-inner .footer-col:nth-child(1) li:nth-child(1) a': 'Hakkımızda',
    '.footer-inner .footer-col:nth-child(2) li:nth-child(1) a': 'Maliyet Hesaplama',
    '.footer-inner .footer-col:nth-child(2) li:nth-child(2) a': 'Bütçeye Göre Öneriler',
    '.footer-inner .footer-col:nth-child(2) li:nth-child(3) a': 'Döviz Kurları',
    '.footer-inner .footer-col:nth-child(3) li:nth-child(1) a': 'Yardım / SSS',
    '.footer-inner .footer-col:nth-child(3) li:nth-child(2) a': 'İletişim',
    '.footer-bottom span': '© 2026 WAYG - Where Are You Going. Tüm hakları saklıdır.',

    // Budget form labels
    '#budget label:nth-of-type(1)': 'Toplam bütçe',
    '#budget label:nth-of-type(2)': 'Para birimi',
    '#budget label:nth-of-type(3)': 'Gün',
    '#budget label:nth-of-type(4)': 'Kişi',
    '#budget label:nth-of-type(5)': 'Tür',

    // Moderation/Admin - keep Turkish as admin-only sections
    '#moderationTitle': 'Moderasyon'
};

const UI_PLACEHOLDERS_MAP = {
    '#departureDate': 'Tarih seçin...',
    '#tripDays': 'Kaç gün?',
    '#peopleCount': '1 Kişi',
    '#destinationSearch': 'Paris, Japonya, müze...',
    '#aiQuestionInput': 'Bir şey sor...',
    '#mapSearchInput': 'Haritada şehir ara...',
    '#exploreCityInput': 'Hangi şehri merak ediyorsun?'
};

function updateTextNode(el, newText) {
    if (!el) return;
    for (let child of el.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
            const val = child.nodeValue;
            if (val && val.trim().length > 0) {
                const leadingSpace = val.match(/^\s*/)[0];
                const trailingSpace = val.match(/\s*$/)[0];
                child.nodeValue = leadingSpace + newText + trailingSpace;
                return;
            }
        }
    }
}

function translateCountryName(country) {
    if (state.lang === "tr") return country;
    return COUNTRY_TRANSLATIONS.en[country] || country;
}

function getTranslatedTag(tag) {
    const norm = normalizeText(tag);
    return TAG_TRANSLATIONS.en[norm] || TAG_TRANSLATIONS.en[tag] || tag;
}

function getEnglishDestinationSummary(dest, translatedTags) {
    const country = translateCountryName(dest.country);
    const tags = translatedTags.filter(Boolean).slice(0, 3);
    const focus = tags.length ? tags.join(", ") : "flexible travel";
    return `${dest.city} is a ${focus} destination in ${country}, suitable for comparing routes, daily costs, and trip styles.`;
}

function getTranslatedDestination(dest) {
    if (!dest) return dest;
    if (state.lang === "tr") return dest;
    
    const enTrans = DESTINATION_TRANSLATIONS.en[dest.id];
    
    const translatedTags = (dest.tags || []).map(getTranslatedTag);

    return {
        ...dest,
        city: enTrans?.city || dest.city,
        country: enTrans?.country || translateCountryName(dest.country),
        summary: enTrans?.summary || getEnglishDestinationSummary(dest, translatedTags),
        tags: translatedTags
    };
}

function getTranslatedItinerary(itinerary) {
    if (!itinerary) return [];
    if (state.lang === "tr") return itinerary;
    return itinerary.map(item => {
        let title = item.title;
        if (title === "Varış ve ilk keşif") title = "Arrival and first discovery";
        else if (title === "Son keşif ve dönüş hazırlığı") title = "Final discovery and departure prep";
        else if (title.endsWith(" odak rotası")) {
            const city = title.replace(" odak rotası", "");
            title = `${city} Highlight Route`;
        }

        let morning = item.morning;
        if (morning.endsWith(" ile şehre yumuşak başlangıç")) {
            const a = morning.replace(" ile şehre yumuşak başlangıç", "");
            morning = `Gentle start to the city with ${a}`;
        } else if (morning.endsWith(" ve çevresinde sabah rotası")) {
            const a = morning.replace(" ve çevresinde sabah rotası", "");
            morning = `Morning route around ${a}`;
        }

        let afternoon = item.afternoon;
        afternoon = afternoon
            .replace("yerel lezzet durakları ve kısa mola", "local food spots and a short break")
            .replace("iyi puanlı yerel restoran ve kısa mola", "well-rated local restaurant and a short break");

        let evening = item.evening;
        const parts = item.evening.split(" çevresinde ");
        if (parts.length === 2) {
            const c = parts[0];
            const rest = parts[1];
            let tempoEn = "balanced evening plan";
            if (rest.includes("toplu taşıma")) tempoEn = "public transit & walking focus";
            else if (rest.includes("rezervasyonlu")) tempoEn = "comfortable/fine dining focus";
            else if (rest.includes("rahat tempo")) tempoEn = "relaxed pace";
            else if (rest.includes("orta tempo")) tempoEn = "moderate pace";
            else if (rest.includes("lezzet odaklı")) tempoEn = "food-oriented pace";
            else if (rest.includes("dengeli tempo")) tempoEn = "balanced pace";
            
            evening = `Evening plan around ${c} (${tempoEn})`;
        }

        return {
            day: item.day,
            title,
            morning,
            afternoon,
            evening
        };
    });
}

function t(key) {
    if (!key) return "";
    const lang = state.lang || "tr";
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS["tr"]?.[key] || key;
}

function syncAiPlannerText(lang = state.lang) {
    const isEn = lang === "en";
    const textMap = {
        '.nav-link[data-ai-planner-nav], .mobile-nav-link[data-ai-planner-nav]': isEn ? "AI Planner" : "AI Planlayıcı",
        '[aria-labelledby="aiPlannerTitle"] .eyebrow': isEn ? "New Feature" : "Yeni Özellik",
        '#aiPlannerTitle': isEn ? "AI Planner" : "AI Planlayıcı",
        '#aiPlannerForm button[type="submit"]': isEn ? "Create Draft Plan" : "Plan Taslağı Oluştur",
        '#aiPlannerResult.empty-state': isEn ? "Choose a destination and create your draft plan." : "Bir destinasyon seçip plan taslağını oluşturun."
    };
    Object.entries(textMap).forEach(([selector, text]) => {
        qsa(selector).forEach(el => {
            el.textContent = text;
        });
    });
    const labelMap = {
        "#aiPlannerDestination": isEn ? "Destination" : "Destinasyon",
        "#aiPlannerDays": isEn ? "Days" : "Gün",
        "#aiPlannerStyle": isEn ? "Travel style" : "Seyahat tarzı",
        "#aiPlannerPace": isEn ? "Pace" : "Tempo",
        "#aiPlannerInterest": isEn ? "Focus" : "Odak"
    };
    Object.entries(labelMap).forEach(([selector, text]) => {
        const label = qs(selector)?.closest("label");
        if (label) updateTextNode(label, text);
    });
    const optionMaps = {
        "#aiPlannerStyle": {
            economy: aiPlannerLabel("style", "economy"),
            standard: aiPlannerLabel("style", "standard"),
            luxury: aiPlannerLabel("style", "luxury")
        },
        "#aiPlannerPace": {
            balanced: aiPlannerLabel("pace", "balanced"),
            relaxed: aiPlannerLabel("pace", "relaxed"),
            packed: aiPlannerLabel("pace", "packed")
        },
        "#aiPlannerInterest": {
            mixed: aiPlannerLabel("interest", "mixed"),
            culture: aiPlannerLabel("interest", "culture"),
            food: aiPlannerLabel("interest", "food"),
            nature: aiPlannerLabel("interest", "nature")
        }
    };
    Object.entries(optionMaps).forEach(([selector, options]) => {
        const select = qs(selector);
        if (!select) return;
        Object.entries(options).forEach(([value, label]) => {
            const option = select.querySelector(`option[value="${value}"]`);
            if (option) option.textContent = label;
        });
        if (typeof select.refreshCustomSelect === "function") {
            select.refreshCustomSelect();
        }
    });
}

function changeLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("wayg_lang", lang);

    const langBtn = qs("#langToggleBtn");
    if (langBtn) {
        langBtn.textContent = lang === "tr" ? "TR" : "EN";
    }

    document.documentElement.setAttribute("lang", lang);

    // 1. Translate UI text nodes
    for (const [selector, key] of Object.entries(UI_SELECTORS_MAP)) {
        const els = qsa(selector);
        els.forEach(el => {
            const text = TRANSLATIONS[lang]?.[key] || TRANSLATIONS["tr"]?.[key] || key;
            updateTextNode(el, text);
        });
    }

    // 2. Translate Input Placeholders
    for (const [id, key] of Object.entries(UI_PLACEHOLDERS_MAP)) {
        const el = qs(id);
        if (el) {
            const text = TRANSLATIONS[lang]?.[key] || TRANSLATIONS["tr"]?.[key] || key;
            el.setAttribute("placeholder", text);
        }
    }

    // 3. Translate Form Labels & Fields (dynamic or special mappings)
    const labelCityFilters = {
        "#originCity": { "": lang === "tr" ? "Başlangıç noktası" : "Starting city" },
        "#destinationSelect": { "": lang === "tr" ? "Gidilecek yer" : "Destination" },
        "#transportType": {
            "plane": lang === "tr" ? "Uçak" : "Flight",
            "bus": lang === "tr" ? "Otobüs" : "Bus",
            "train": lang === "tr" ? "Tren" : "Train"
        },
        "#tripType": {
            "round": lang === "tr" ? "Gidiş-Dönüş" : "Round trip",
            "oneWay": lang === "tr" ? "Sadece Gidiş" : "One way"
        },
        "#travelStyle": {
            "economy": lang === "tr" ? "Ekonomik" : "Economy",
            "standard": lang === "tr" ? "Orta seviye" : "Standard",
            "luxury": lang === "tr" ? "Lüks" : "Luxury"
        },
        "#resultCurrency": {
            "TRY": lang === "tr" ? "TRY - Türk Lirası" : "TRY - Turkish Lira",
            "EUR": lang === "tr" ? "EUR - Euro" : "EUR - Euro",
            "USD": lang === "tr" ? "USD - Dolar" : "USD - US Dollar",
            "GBP": lang === "tr" ? "GBP - Sterlin" : "GBP - British Pound",
            "JPY": lang === "tr" ? "JPY - Japon Yeni" : "JPY - Japanese Yen"
        },
        "#currencyFilter": {
            "all": lang === "tr" ? "Tümü" : "All"
        },
        "#visaFilter": {
            "all": lang === "tr" ? "Tümü" : "All",
            "domestic": lang === "tr" ? "Yurt içi" : "Domestic",
            "visaFree": lang === "tr" ? "Vizesiz/Kolay" : "Visa-free / easy",
            "schengen": lang === "tr" ? "Schengen" : "Schengen"
        },
        "#budgetStyle": {
            "economy": lang === "tr" ? "Ekonomik" : "Economy",
            "standard": lang === "tr" ? "Orta seviye" : "Standard",
            "luxury": lang === "tr" ? "Lüks" : "Luxury"
        },
        "#budgetCurrency": {
            "TRY": lang === "tr" ? "TRY" : "TRY",
            "EUR": lang === "tr" ? "EUR" : "EUR",
            "USD": lang === "tr" ? "USD" : "USD",
            "GBP": lang === "tr" ? "GBP" : "GBP",
            "JPY": lang === "tr" ? "JPY" : "JPY"
        },
        "#multiRouteOrigin": { "": lang === "tr" ? "Başlangıç noktası" : "Starting city" },
        "#multiRouteStyle": {
            "economy": lang === "tr" ? "Ekonomik" : "Economy",
            "standard": lang === "tr" ? "Orta seviye" : "Standard",
            "luxury": lang === "tr" ? "Lüks" : "Luxury"
        },
        "#multiRouteCurrency": {
            "TRY": lang === "tr" ? "TRY - Türk Lirası" : "TRY - Turkish Lira",
            "EUR": lang === "tr" ? "EUR - Euro" : "EUR - Euro",
            "USD": lang === "tr" ? "USD - Dolar" : "USD - US Dollar",
            "GBP": lang === "tr" ? "GBP - Sterlin" : "GBP - British Pound",
            "JPY": lang === "tr" ? "JPY - Japon Yeni" : "JPY - Japanese Yen"
        }
    };

    for (const [selectId, options] of Object.entries(labelCityFilters)) {
        const select = qs(selectId);
        if (select) {
            for (const [val, label] of Object.entries(options)) {
                const opt = select.querySelector(`option[value="${val}"]`);
                if (opt) opt.textContent = label;
            }
        }
    }

    // Update form labels parent texts
    const inputLabelsMap = {
        "#originCity": lang === "tr" ? "Nereden" : "From",
        "#destinationSelect": lang === "tr" ? "Nereye" : "To",
        "#transportType": lang === "tr" ? "Ulaşım" : "Transportation",
        "#tripType": lang === "tr" ? "Yön" : "Trip Type",
        "#departureDate": lang === "tr" ? "Tarih(ler)" : "Date(s)",
        "#tripDays": lang === "tr" ? "Seyahat Süresi" : "Duration",
        "#peopleCount": lang === "tr" ? "Kişi Sayısı" : "Travelers",
        "#travelStyle": lang === "tr" ? "Seyahat Türü" : "Travel Style",
        "#resultCurrency": lang === "tr" ? "Sonuç Para Birimi" : "Display Currency",
        "#budgetAmount": lang === "tr" ? "Toplam bütçe" : "Total Budget",
        "#budgetCurrency": lang === "tr" ? "Para birimi" : "Currency",
        "#budgetDays": lang === "tr" ? "Gün" : "Days",
        "#budgetPeople": lang === "tr" ? "Kişi" : "People",
        "#budgetStyle": lang === "tr" ? "Tür" : "Style",
        "#multiRouteOrigin": lang === "tr" ? "Başlangıç Noktası (Nereden)" : "Starting City",
        "#multiRoutePeople": lang === "tr" ? "Kişi Sayısı" : "Travelers",
        "#multiRouteCurrency": lang === "tr" ? "Sonuç Para Birimi" : "Display Currency"
    };

    for (const [id, labelText] of Object.entries(inputLabelsMap)) {
        const el = qs(id);
        if (el) {
            const label = el.closest("label");
            if (label) updateTextNode(label, labelText);
        }
    }

    // Update specific non-label text nodes
    const destinationsSearchLabel = qs("#destinationSearch")?.closest("label");
    if (destinationsSearchLabel) {
        updateTextNode(destinationsSearchLabel, lang === "tr" ? "Arama" : "Search");
    }

    const currencyFilterLabel = qs("#currencyFilter")?.closest("label");
    if (currencyFilterLabel) {
        updateTextNode(currencyFilterLabel, lang === "tr" ? "Para birimi" : "Currency");
    }

    const visaFilterLabel = qs("#visaFilter")?.closest("label");
    if (visaFilterLabel) {
        updateTextNode(visaFilterLabel, lang === "tr" ? "Vize durumu" : "Visa Status");
    }

    // 5. Map legend inline text nodes
    const mapLegend = qs(".map-legend");
    if (mapLegend) {
        const legendTexts = lang === "tr" ? ["Ekonomik", "Orta", "Lüks"] : ["Budget", "Mid-range", "Luxury"];
        let tIdx = 0;
        for (const child of mapLegend.childNodes) {
            if (child.nodeType === Node.TEXT_NODE && child.nodeValue.trim()) {
                if (legendTexts[tIdx] !== undefined) { child.nodeValue = " " + legendTexts[tIdx] + " "; tIdx++; }
            }
        }
    }

    // 6. Translate convertTo select options
    const convertToEl2 = qs("#convertTo");
    if (convertToEl2) {
        const ctOpts = { EUR: "EUR - Euro", USD: lang === "tr" ? "USD - Dolar" : "USD - US Dollar", GBP: lang === "tr" ? "GBP - Sterlin" : "GBP - British Pound", JPY: lang === "tr" ? "JPY - Japon Yeni" : "JPY - Japanese Yen", TRY: lang === "tr" ? "TRY - Türk Lirası" : "TRY - Turkish Lira" };
        Array.from(convertToEl2.options).forEach(function(o) { if (ctOpts[o.value]) o.textContent = ctOpts[o.value]; });
    }

    // 7. Translate extra form labels
    [["#multiRouteStyle", lang === "tr" ? "Seyahat Stili" : "Travel Style"],
     ["#multiRoutePeople", lang === "tr" ? "Kişi Sayısı" : "Travelers"],
     ["#convertAmount", lang === "tr" ? "Tutar" : "Amount"],
     ["#convertTo", lang === "tr" ? "Hedef Para Birimi" : "Target Currency"]
    ].forEach(function(pair) { const el = qs(pair[0]); if (el) { const lbl = el.closest("label"); if (lbl) updateTextNode(lbl, pair[1]); } });

    syncAiPlannerText(lang);

    // 4. Re-render list and profiles dynamically
    populateOriginSelect();
    populateDestinationSelect();
    populateAiPlannerDestinations();
    renderFeaturedDestinations();
    renderDestinations();
    renderRates();
    renderSavedArea();
    renderPersonalizedRecommendations();
    if (state.currentResult) {
        renderResult(state.currentResult, qs("#resultCurrency")?.value || "TRY");
    }
    if (state.multiRouteResult) {
        renderMultiRouteResult(state.multiRouteResult, qs("#multiRouteCurrency")?.value || "TRY");
    }

    // Refresh datepicker, modals, and custom selects
    if (typeof state.initDatePicker === "function") {
        state.initDatePicker();
    }
    const modalEl = qs("#destinationModal");
    if (modalEl && !modalEl.classList.contains("is-hidden")) {
        if (state.activeDestinationId) {
            renderDestinationDetail(state.activeDestinationId);
        } else if (state.activeTopicId) {
            openTopicDetail(state.activeTopicId);
        }
    }
    qsa("select[data-customized]").forEach(select => {
        if (typeof select.refreshCustomSelect === "function") {
            select.refreshCustomSelect();
        }
    });
    syncPasswordToolText();
}

init();
