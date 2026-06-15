const {onRequest: onRequest} = require("firebase-functions/v2/https");

const cors = require("cors")({
    origin: true
});

const axios = require("axios");

const SERPAPI_KEY = process.env.SERPAPI_KEY || "";

exports.exploreCity = onRequest((req, res) => {
    cors(req, res, async () => {
        try {
            const {city: city, engine: engine, ...params} = {
                ...req.query,
                ...req.body
            };
            if (!city && !engine) return res.status(400).json({
                error: "Eksik parametre"
            });
            if (!engine) {
                const [eventsRes, attractionsRes, tipsRes] = await Promise.allSettled([ axios.get(`https://serpapi.com/search.json?engine=google_events&q=events+in+${encodeURIComponent(city)}&api_key=${SERPAPI_KEY}`), axios.get(`https://serpapi.com/search.json?engine=google_maps&q=${encodeURIComponent(city + " attractions")}&type=search&api_key=${SERPAPI_KEY}`), axios.get(`https://serpapi.com/search.json?engine=google&q=top+things+to+do+in+${encodeURIComponent(city)}+travel+tips&api_key=${SERPAPI_KEY}`) ]);
                const events = eventsRes.status === "fulfilled" ? eventsRes.value.data.events_results?.slice(0, 4) || [] : [];
                let attractions = [];
                if (attractionsRes.status === "fulfilled") {
                    const data = attractionsRes.value.data;
                    attractions = data.local_results?.slice(0, 3) || (data.place_results ? [ data.place_results ] : []);
                }
                const tips = tipsRes.status === "fulfilled" ? tipsRes.value.data.answer_box?.answer || tipsRes.value.data.organic_results?.slice(0, 3).map(r => r.snippet).join(" ") || "" : "";
                return res.json({
                    success: true,
                    events: events,
                    attractions: attractions,
                    tips: tips
                });
            }
            const urlParams = new URLSearchParams({
                ...params,
                engine: engine,
                api_key: SERPAPI_KEY
            });
            const response = await axios.get(`https://serpapi.com/search.json?${urlParams.toString()}`);
            return res.json({
                success: true,
                data: response.data
            });
        } catch (error) {
            console.error("SerpApi Proxy Hatası:", error.response?.data || error.message);
            return res.status(500).json({
                error: "SerpApi verisi alınamadı.",
                details: error.message
            });
        }
    });
});

const assistantDestinations = [ {
    city: "Paris",
    country: "Fransa",
    summary: "Müzeler, kafeler ve şehir yürüyüşleri için yoğun ama kolay planlanan bir Avrupa rotası.",
    tags: [ "müze", "romantik", "şehir" ],
    currency: "EUR",
    daily: 196,
    transport: [ "Uçak", "Otobüs", "Tren" ],
    tips: "Müze biletlerini önceden al, yürüyüş rotalarını bölgelere ayır ve metro kartı kullan."
}, {
    city: "Tokyo",
    country: "Japonya",
    summary: "Teknoloji, tapınaklar ve hızlı şehir yaşamı için yüksek tempolu bir uzak rota.",
    tags: [ "teknoloji", "kültür", "uzak rota" ],
    currency: "JPY",
    daily: 23450,
    transport: [ "Uçak" ],
    tips: "Suica/Pasmo kartı edin, bazı küçük işletmeler için yanında nakit bulundur."
}, {
    city: "Roma",
    country: "İtalya",
    summary: "Tarihi alanlar, meydanlar ve yürüyerek keşif için dengeli maliyetli bir rota.",
    tags: [ "tarih", "yemek", "şehir" ],
    currency: "EUR",
    daily: 171,
    transport: [ "Uçak", "Otobüs", "Tren" ],
    tips: "Kolezyum ve Vatikan için önceden bilet al, merkezde yürüyüşe zaman bırak."
}, {
    city: "Amsterdam",
    country: "Hollanda",
    summary: "Kanallar, müzeler ve bisikletli şehir gezisi için orta-üst bütçeli bir Avrupa rotası.",
    tags: [ "kanal", "müze", "bisiklet" ],
    currency: "EUR",
    daily: 238,
    transport: [ "Uçak", "Otobüs", "Tren" ],
    tips: "Müze biletlerini erken al, toplu taşıma veya bisikletle bölge bölge gez."
}, {
    city: "Kapadokya",
    country: "Türkiye",
    summary: "Balon manzarası, vadiler ve yerel konaklama seçenekleriyle bütçe dostu iç rota.",
    tags: [ "doğa", "iç rota", "fotoğraf" ],
    currency: "TRY",
    daily: 3740,
    transport: [ "Uçak", "Otobüs", "Tren" ],
    tips: "Balon turu hava durumuna bağlıdır; vadiler için rahat ayakkabı ve esnek plan iyi olur."
} ];

function normalize(value) {
    return String(value || "").toLowerCase().replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function assistantIntent(question) {
    const text = normalize(question);
    if (/^(selam|merhaba|hello|hi|hey|naber|nasilsin|iyi misin)/.test(text)) return "chat";
    if (/(vize|pasaport|evrak|schengen)/.test(text)) return "vize";
    if (/(butce|para|maliyet|pahali|ucuz|harca|fiyat)/.test(text)) return "budget";
    if (/(ulasim|metro|tren|otobus|havaalani|kart|taksi)/.test(text)) return "transport";
    if (/(gez|rota|plan|gun|nereleri|gorme|aktivite)/.test(text)) return "plan";
    if (/(otel|konak|kal|mahalle|bolge)/.test(text)) return "stay";
    if (/(yemek|restoran|kahve|market)/.test(text)) return "food";
    return "general";
}

function findAssistantDestination(city) {
    if (!city || !String(city).trim()) return null;
    const normalizedCity = normalize(city);
    return assistantDestinations.find(destination => normalize(destination.city) === normalizedCity || normalize(`${destination.city} ${destination.country}`).includes(normalizedCity) || normalizedCity.includes(normalize(destination.city))) || assistantDestinations.find(destination => normalize(destination.city).includes(normalizedCity) || normalize(destination.country).includes(normalizedCity));
}

function assistantReply(city, question) {
    const destination = findAssistantDestination(city);
    const intent = assistantIntent(question);
    if (intent === "chat" && !destination) {
        return {
            city: "WAYG AI",
            answer: [ "Merhaba, iyiyim; buradayım.", "İstersen normal sohbet edebiliriz, istersen seyahat planı, bütçe, vize, konaklama veya rota konusunda yardımcı olurum." ]
        };
    }
    if (!destination) {
        return {
            city: city || "Genel",
            answer: [ "Bu şehir şu an asistanın kayıtlı hızlı veri setinde net eşleşmedi.", "Süre, bütçe, mevsim ve ilgi alanını yazarsan genel rota mantığıyla yardımcı olabilirim.", "Daha net yanıt için Paris, Tokyo, Roma, Amsterdam veya Kapadokya gibi kayıtlı şehirlerden birini deneyebilirsin." ]
        };
    }
    const base = [ `${destination.city}, ${destination.country}: ${destination.summary}`, `Öne çıkan tarzlar: ${destination.tags.join(", ")}. Ulaşım seçenekleri: ${destination.transport.join(", ")}.` ];
    const answers = {
        vize: [ "Vize durumu pasaport türü ve kalış süresine göre değişir; karar vermeden önce resmi konsolosluk kaynağını kontrol et.", "Hazırlık listesi: pasaport, konaklama kanıtı, gidiş-dönüş ulaşım, seyahat sigortası ve günlük bütçe kanıtı." ],
        budget: [ `Orta seviye günlük harcama için yaklaşık ${destination.daily} ${destination.currency} taban düşünebilirsin; ana ulaşım dahil değildir.`, "Tasarruf için merkezi ama ana turistik aksın biraz dışındaki konaklamalar ve toplu taşıma kartı iyi çalışır." ],
        transport: [ `Ana ulaşımda uygun seçenekler: ${destination.transport.join(", ")}.`, "Şehir içinde toplu taşıma kartı veya çoklu bilet bak; kısa mesafeleri yürüyüşle birleştirmek bütçeyi rahatlatır." ],
        plan: [ "İlk günü merkeze ve simge noktalara, ikinci günü müze/mahalle keşfine, üçüncü günü daha sakin yerel deneyimlere ayır.", destination.tips ],
        stay: [ "Konaklamada toplu taşıma bağlantısı güçlü ve güvenli bölgeleri seçmek en dengeli tercih olur.", "Ekonomik seyahatte apart/hostel, konfor odaklı seyahatte kahvaltı ve ulaşım bağlantısı güçlü oteller öne çıkar." ],
        food: [ "Turistik meydanların hemen içi yerine birkaç sokak dışındaki yerel mekanları hedefle.", `Günlük yemek bütçesini şehir seviyesine göre ayarla; ${destination.city} için orta seviye plan yapmak daha rahat olur.` ],
        general: [ destination.tips, "Sorunu bütçe, gün sayısı veya ilgi alanıyla biraz daraltırsan daha net günlük rota çıkarabilirim." ],
        chat: [ `Merhaba! ${destination.city} için rota, bütçe, vize, konaklama veya yemek konusunda sana yardımcı olabilirim.`, "Neyi merak ediyorsun?" ]
    };
    return {
        city: destination.city,
        answer: [ ...base, ...answers[intent] ]
    };
}

async function askOpenAIAssistant({city: city, question: question, history: history}) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return null;
    const model = process.env.OPENAI_MODEL || "gpt-5.4-nano";
    const recentHistory = history.slice(-8).map(item => ({
        role: item.role === "model" ? "assistant" : "user",
        content: String(item.text || "").slice(0, 1200)
    })).filter(item => item.content.trim());
    const cityContext = city ? `Kullanici sehir alanina sunu yazdi: ${city}. Soru seyahatle ilgiliyse bu baglami dikkate al.` : "Kullanici sehir alanini bos birakmis olabilir. Mesaj seyahat disi veya selamlasma ise normal sohbet et; zorla sehir onerisi verme.";
    const instructions = [ "Sen WAYG AI'sin. Turkce konusan, samimi, net ve gercek bir sohbet asistani gibi davranan seyahat asistanisin.", "Normal sohbet mesajlarina normal cevap ver; her mesaja sehir ya da rota onerisiyle baslama.", "Seyahat sorularinda rota, butce, ulasim, konaklama, yemek, guvenlik ve vize konularinda pratik yardim et.", "Kesin vize, hukuk, saglik veya guncel fiyat iddiasi verme; gerekli yerde resmi kaynak kontrolu oner.", "Cevaplarini kisa, dogal, chat formatina uygun ve kullanicinin son sorusuna odakli tut." ].join(" ");
    const input = [ ...recentHistory, {
        role: "user",
        content: `${cityContext}\nKullanici mesaji: ${question}`
    } ];
    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            instructions: instructions,
            input: input,
            max_output_tokens: 300
        })
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`OpenAI API ${response.status}: ${text.slice(0, 180)}`);
    }
    const data = await response.json();
    const answer = data.output_text || data.output?.flatMap(item => item.content || []).map(content => content.text || "").join("\n").trim();
    return answer || null;
}

exports.communityAssistant = onRequest((req, res) => {
    cors(req, res, async () => {
        try {
            if (req.method !== "POST") return res.status(405).json({
                error: "POST gerekli"
            });
            const city = String(req.body?.city || "").trim();
            const question = String(req.body?.question || "").trim();
            const history = Array.isArray(req.body?.history) ? req.body.history : [];
            if (!question) return res.status(400).json({
                error: "Soru gerekli"
            });
            const openAIAnswer = await askOpenAIAssistant({
                city: city,
                question: question,
                history: history
            }).catch(error => {
                console.warn("OpenAI fallback:", error.message);
                return null;
            });
            if (openAIAnswer) return res.json({
                success: true,
                city: city || "WAYG AI",
                answer: [ openAIAnswer ],
                provider: "openai"
            });
            return res.json({
                success: true,
                ...assistantReply(city, question),
                provider: "local"
            });
        } catch (error) {
            console.error("Community assistant error:", error.message);
            return res.status(500).json({
                error: "Asistan yanıtı üretilemedi."
            });
        }
    });
});