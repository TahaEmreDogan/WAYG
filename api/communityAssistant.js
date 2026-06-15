const FIREBASE_PROJECT_ID = "wayg-app";

const FIREBASE_ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;

const FIREBASE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

const DAILY_AI_LIMIT = 10;

const ALLOWED_ORIGINS = new Set([ "https://wayg-app.web.app", "https://wayg-app.firebaseapp.com", "https://wayg-ai.vercel.app", "http://localhost:5000", "http://localhost:5173", "http://127.0.0.1:5000", "http://127.0.0.1:5173" ]);

let jwksCache = null;

let jwksFetchedAt = 0;

function corsHeaders(origin) {
    const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://wayg-ai.vercel.app";
    return {
        "Access-Control-Allow-Origin": allowOrigin,
        "Access-Control-Allow-Headers": "Authorization, Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        Vary: "Origin"
    };
}

function sendJson(res, status, body, origin) {
    const headers = corsHeaders(origin);
    Object.entries(headers).forEach(([key, value]) => res.setHeader(key, value));
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(status).json(body);
}

function base64UrlToBuffer(value) {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
    return Buffer.from(padded, "base64");
}

function decodeJwtPart(part) {
    return JSON.parse(base64UrlToBuffer(part).toString("utf8"));
}

async function getFirebaseJwks() {
    const now = Date.now();
    if (jwksCache && now - jwksFetchedAt < 60 * 60 * 1e3) return jwksCache;
    const response = await fetch(FIREBASE_JWKS_URL, {
        headers: {
            Accept: "application/json"
        }
    });
    if (!response.ok) throw new Error("Firebase public keys could not be fetched");
    jwksCache = await response.json();
    jwksFetchedAt = now;
    return jwksCache;
}

async function verifyFirebaseIdToken(token) {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Invalid token");
    const header = decodeJwtPart(parts[0]);
    const payload = decodeJwtPart(parts[1]);
    if (header.alg !== "RS256") throw new Error("Invalid token algorithm");
    if (payload.aud !== FIREBASE_PROJECT_ID) throw new Error("Invalid token audience");
    if (payload.iss !== FIREBASE_ISSUER) throw new Error("Invalid token issuer");
    if (!payload.sub || !payload.user_id) throw new Error("Invalid token subject");
    if (payload.exp * 1e3 <= Date.now()) throw new Error("Token expired");
    const jwks = await getFirebaseJwks();
    const jwk = jwks.keys?.find(key => key.kid === header.kid);
    if (!jwk) throw new Error("Firebase public key not found");
    const keyObject = await crypto.subtle.importKey("jwk", jwk, {
        name: "RSASSA-PKCS1-v1_5",
        hash: "SHA-256"
    }, false, [ "verify" ]);
    const isValid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", keyObject, base64UrlToBuffer(parts[2]), (new TextEncoder).encode(`${parts[0]}.${parts[1]}`));
    if (!isValid) throw new Error("Invalid token signature");
    return payload;
}

function normalizeMessages(history) {
    if (!Array.isArray(history)) return [];
    return history.slice(-8).map(item => ({
        role: item.role === "model" ? "assistant" : "user",
        content: String(item.text || "").slice(0, 1200)
    })).filter(item => item.content.trim());
}

function extractOpenAIText(data) {
    if (data.output_text) return data.output_text;
    return data.output?.flatMap(item => item.content || []).map(content => content.text || "").join("\n").trim();
}

function todayKey() {
    return (new Date).toISOString().slice(0, 10);
}

function firestoreValue(value) {
    if (typeof value === "number") return {
        integerValue: String(value)
    };
    return {
        stringValue: String(value)
    };
}

function parseFirestoreFields(fields = {}) {
    return {
        uid: fields.uid?.stringValue || "",
        date: fields.date?.stringValue || "",
        count: Number(fields.count?.integerValue || fields.count?.doubleValue || 0)
    };
}

async function getUsageDoc(uid, date, idToken) {
    const docId = `${uid}_${date}`;
    const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/aiUsage/${encodeURIComponent(docId)}`;
    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${idToken}`
        }
    });
    if (response.status === 404) {
        return {
            docId: docId,
            count: 0
        };
    }
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Usage read failed ${response.status}: ${text.slice(0, 120)}`);
    }
    const data = await response.json();
    return {
        docId: docId,
        ...parseFirestoreFields(data.fields)
    };
}

async function saveUsageDoc({uid: uid, date: date, count: count, docId: docId, idToken: idToken}) {
    const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/aiUsage/${encodeURIComponent(docId)}?updateMask.fieldPaths=uid&updateMask.fieldPaths=date&updateMask.fieldPaths=count&updateMask.fieldPaths=updatedAt`;
    const response = await fetch(url, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${idToken}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            fields: {
                uid: firestoreValue(uid),
                date: firestoreValue(date),
                count: firestoreValue(count),
                updatedAt: {
                    timestampValue: (new Date).toISOString()
                }
            }
        })
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Usage write failed ${response.status}: ${text.slice(0, 120)}`);
    }
}

async function reserveDailyAiMessage({uid: uid, idToken: idToken}) {
    const date = todayKey();
    const usage = await getUsageDoc(uid, date, idToken);
    if (usage.count >= DAILY_AI_LIMIT) {
        return {
            allowed: false,
            count: usage.count,
            remaining: 0,
            limit: DAILY_AI_LIMIT
        };
    }
    const nextCount = usage.count + 1;
    await saveUsageDoc({
        uid: uid,
        date: date,
        count: nextCount,
        docId: usage.docId,
        idToken: idToken
    });
    return {
        allowed: true,
        count: nextCount,
        remaining: Math.max(DAILY_AI_LIMIT - nextCount, 0),
        limit: DAILY_AI_LIMIT
    };
}

async function askOpenAI({city: city, question: question, history: history, user: user}) {
    const cityContext = city ? `Kullanici sehir alanina sunu yazdi: ${city}. Soru seyahatle ilgiliyse bu baglami dikkate al.` : "Kullanici sehir alanini bos birakmis olabilir. Mesaj seyahat disi veya selamlasma ise normal sohbet et; zorla sehir onerisi verme.";
    const instructions = [ "Sen WAYG AI'sin. Turkce konusan, samimi, net ve gercek bir sohbet asistani gibi davranan seyahat asistanisin.", "Normal sohbet mesajlarina normal cevap ver; her mesaja sehir ya da rota onerisiyle baslama.", "Seyahat sorularinda rota, butce, ulasim, konaklama, yemek, guvenlik ve vize konularinda pratik yardim et.", "Kesin vize, hukuk, saglik veya guncel fiyat iddiasi verme; gerekli yerde resmi kaynak kontrolu oner.", "Cevaplarini kisa, dogal, chat formatina uygun ve kullanicinin son sorusuna odakli tut." ].join(" ");
    const input = [ ...normalizeMessages(history), {
        role: "user",
        content: `${cityContext}\nKullanici uid: ${user.user_id}\nKullanici mesaji: ${question}`
    } ];
    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-5.4-nano",
            instructions: instructions,
            input: input,
            max_output_tokens: 1e3
        })
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenAI API ${response.status}: ${errorText.slice(0, 160)}`);
    }
    return extractOpenAIText(await response.json());
}

module.exports = async function handler(req, res) {
    const origin = req.headers.origin || "";
    if (req.method === "OPTIONS") {
        const headers = corsHeaders(origin);
        Object.entries(headers).forEach(([key, value]) => res.setHeader(key, value));
        res.status(204).end();
        return;
    }
    if (req.method !== "POST") {
        sendJson(res, 405, {
            error: "POST gerekli"
        }, origin);
        return;
    }
    try {
        if (!process.env.OPENAI_API_KEY) {
            sendJson(res, 500, {
                error: "OpenAI API key tanimli degil"
            }, origin);
            return;
        }
        const authHeader = req.headers.authorization || "";
        const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
        if (!token) {
            sendJson(res, 401, {
                error: "AI asistani kullanmak icin giris yapmalisiniz."
            }, origin);
            return;
        }
        const user = await verifyFirebaseIdToken(token);
        const body = req.body || {};
        const city = String(body.city || "").trim();
        const question = String(body.question || "").trim();
        if (!question) {
            sendJson(res, 400, {
                error: "Soru gerekli"
            }, origin);
            return;
        }
        let usage;
        try {
            usage = await reserveDailyAiMessage({
                uid: user.user_id,
                idToken: token
            });
        } catch (usageError) {
            console.warn("AI usage counter error:", usageError.message);
            sendJson(res, 503, {
                error: "Mesaj limiti servisi geÃ§ici olarak kullanÄ±lamÄ±yor. LÃ¼tfen sonra tekrar deneyin."
            }, origin);
            return;
        }
        if (usage.allowed === false) {
            sendJson(res, 429, {
                error: "Gunluk AI mesaj limitine ulastiniz.",
                limit: usage.limit,
                remaining: usage.remaining
            }, origin);
            return;
        }
        const answer = await askOpenAI({
            city: city,
            question: question,
            history: Array.isArray(body.history) ? body.history : [],
            user: user
        });
        sendJson(res, 200, {
            success: true,
            city: city || "WAYG AI",
            answer: [ answer || "Su an net bir yanit uretemedim, tekrar dener misin?" ],
            provider: "openai-vercel",
            limit: usage.limit,
            remaining: usage.remaining
        }, origin);
    } catch (error) {
        console.error("WAYG AI Vercel error:", error.message);
        sendJson(res, 500, {
            error: "AI asistani su an cevap veremedi."
        }, origin);
    }
};