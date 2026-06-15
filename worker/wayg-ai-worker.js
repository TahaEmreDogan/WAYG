const FIREBASE_PROJECT_ID = "wayg-app";

const FIREBASE_ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;

const FIREBASE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

const ALLOWED_ORIGINS = new Set([ "https://wayg-app.web.app", "https://wayg-app.firebaseapp.com", "http://localhost:5000", "http://localhost:5173", "http://127.0.0.1:5000", "http://127.0.0.1:5173" ]);

let jwksCache = null;

let jwksFetchedAt = 0;

function corsHeaders(origin) {
    const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://wayg-app.web.app";
    return {
        "Access-Control-Allow-Origin": allowOrigin,
        "Access-Control-Allow-Headers": "Authorization, Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        Vary: "Origin"
    };
}

function jsonResponse(body, status = 200, origin = "") {
    return new Response(JSON.stringify(body), {
        status: status,
        headers: {
            ...corsHeaders(origin),
            "Content-Type": "application/json; charset=utf-8"
        }
    });
}

function base64UrlToBytes(value) {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
    const binary = atob(padded);
    return Uint8Array.from(binary, char => char.charCodeAt(0));
}

function decodeJwtPart(part) {
    const text = (new TextDecoder).decode(base64UrlToBytes(part));
    return JSON.parse(text);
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
    const publicKey = await crypto.subtle.importKey("jwk", jwk, {
        name: "RSASSA-PKCS1-v1_5",
        hash: "SHA-256"
    }, false, [ "verify" ]);
    const isValid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", publicKey, base64UrlToBytes(parts[2]), (new TextEncoder).encode(`${parts[0]}.${parts[1]}`));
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

async function askOpenAI(env, {city: city, question: question, history: history, user: user}) {
    const cityContext = city ? `Kullanici sehir alanina sunu yazdi: ${city}. Soru seyahatle ilgiliyse bu baglami dikkate al.` : "Kullanici sehir alanini bos birakmis olabilir. Mesaj seyahat disi veya selamlasma ise normal sohbet et; zorla sehir onerisi verme.";
    const instructions = [ "Sen WAYG AI'sin. Turkce konusan, samimi, net ve gercek bir sohbet asistani gibi davranan seyahat asistanisin.", "Normal sohbet mesajlarina normal cevap ver; her mesaja sehir ya da rota onerisiyle baslama.", "Seyahat sorularinda rota, butce, ulasim, konaklama, yemek, guvenlik ve vize konularinda pratik yardim et.", "Kesin vize, hukuk, saglik veya guncel fiyat iddiasi verme; gerekli yerde resmi kaynak kontrolu oner.", "Cevaplarini kisa, dogal, chat formatina uygun ve kullanicinin son sorusuna odakli tut." ].join(" ");
    const input = [ ...normalizeMessages(history), {
        role: "user",
        content: `${cityContext}\nKullanici uid: ${user.user_id}\nKullanici mesaji: ${question}`
    } ];
    const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${env.OPENAI_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: env.OPENAI_MODEL || "gpt-5.4-nano",
            instructions: instructions,
            input: input,
            max_output_tokens: 300
        })
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenAI API ${response.status}: ${errorText.slice(0, 160)}`);
    }
    return extractOpenAIText(await response.json());
}

export default {
    async fetch(request, env) {
        const origin = request.headers.get("Origin") || "";
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: corsHeaders(origin)
            });
        }
        if (request.method !== "POST") {
            return jsonResponse({
                error: "POST gerekli"
            }, 405, origin);
        }
        try {
            if (!env.OPENAI_API_KEY) {
                return jsonResponse({
                    error: "OpenAI API key tanimli degil"
                }, 500, origin);
            }
            const authHeader = request.headers.get("Authorization") || "";
            const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
            if (!token) {
                return jsonResponse({
                    error: "AI asistani kullanmak icin giris yapmalisiniz."
                }, 401, origin);
            }
            const user = await verifyFirebaseIdToken(token);
            const body = await request.json();
            const city = String(body.city || "").trim();
            const question = String(body.question || "").trim();
            if (!question) {
                return jsonResponse({
                    error: "Soru gerekli"
                }, 400, origin);
            }
            const answer = await askOpenAI(env, {
                city: city,
                question: question,
                history: Array.isArray(body.history) ? body.history : [],
                user: user
            });
            return jsonResponse({
                success: true,
                city: city || "WAYG AI",
                answer: [ answer || "Su an net bir yanit uretemedim, tekrar dener misin?" ],
                provider: "openai-worker"
            }, 200, origin);
        } catch (error) {
            console.error("WAYG AI Worker error:", error.message);
            return jsonResponse({
                error: "AI asistani su an cevap veremedi."
            }, 500, origin);
        }
    }
};