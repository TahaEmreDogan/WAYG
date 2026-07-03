const FIREBASE_PROJECT_ID = "wayg-app";
const FIREBASE_ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
const FIREBASE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const FIRESTORE_BASE_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;
const SNAPSHOT_COLLECTION = "restaurantsPriceSnapshot";
const CACHE_DAYS = 30;
const MIN_SAMPLE_TARGET = 20;

const ALLOWED_ORIGINS = new Set([
    "https://wayg-app.web.app",
    "https://wayg-app.firebaseapp.com",
    "https://wayg-ai.vercel.app",
    "http://localhost:5000",
    "http://localhost:5173",
    "http://127.0.0.1:5000",
    "http://127.0.0.1:5173"
]);

const PRICE_LEVEL_MAP = {
    PRICE_LEVEL_FREE: 0,
    PRICE_LEVEL_INEXPENSIVE: 1,
    PRICE_LEVEL_MODERATE: 2,
    PRICE_LEVEL_EXPENSIVE: 3,
    PRICE_LEVEL_VERY_EXPENSIVE: 4
};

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
    Object.entries(corsHeaders(origin)).forEach(([key, value]) => res.setHeader(key, value));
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
    if (jwksCache && now - jwksFetchedAt < 60 * 60 * 1000) return jwksCache;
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
    if (payload.exp * 1000 <= Date.now()) throw new Error("Token expired");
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

function normalize(value) {
    return String(value || "")
        .trim()
        .toLowerCase()
        .replace(/ı/g, "i")
        .replace(/ğ/g, "g")
        .replace(/ü/g, "u")
        .replace(/ş/g, "s")
        .replace(/ö/g, "o")
        .replace(/ç/g, "c")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function snapshotId(input) {
    return normalize(input.destinationId || `${input.city}-${input.country || ""}`) || "unknown-city";
}

function parseFirestoreValue(value) {
    if (!value) return null;
    if (value.stringValue !== undefined) return value.stringValue;
    if (value.integerValue !== undefined) return Number(value.integerValue);
    if (value.doubleValue !== undefined) return Number(value.doubleValue);
    if (value.booleanValue !== undefined) return Boolean(value.booleanValue);
    if (value.timestampValue !== undefined) return value.timestampValue;
    if (value.arrayValue !== undefined) return (value.arrayValue.values || []).map(parseFirestoreValue);
    if (value.mapValue !== undefined) return parseFirestoreFields(value.mapValue.fields || {});
    return null;
}

function parseFirestoreFields(fields = {}) {
    return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, parseFirestoreValue(value)]));
}

function firestoreValue(value) {
    if (value === null || value === undefined) return {
        nullValue: null
    };
    if (Array.isArray(value)) return {
        arrayValue: {
            values: value.map(firestoreValue)
        }
    };
    if (value instanceof Date) return {
        timestampValue: value.toISOString()
    };
    if (typeof value === "object") return {
        mapValue: {
            fields: Object.fromEntries(Object.entries(value).map(([key, nested]) => [key, firestoreValue(nested)]))
        }
    };
    if (typeof value === "number") {
        return Number.isInteger(value) ? {
            integerValue: String(value)
        } : {
            doubleValue: value
        };
    }
    if (typeof value === "boolean") return {
        booleanValue: value
    };
    return {
        stringValue: String(value)
    };
}

async function firestoreGet(path, idToken) {
    const response = await fetch(`${FIRESTORE_BASE_URL}/${path}`, {
        headers: {
            Authorization: `Bearer ${idToken}`,
            Accept: "application/json"
        }
    });
    if (response.status === 404) return null;
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Firestore read failed ${response.status}: ${text.slice(0, 160)}`);
    }
    const data = await response.json();
    return parseFirestoreFields(data.fields || {});
}

async function firestorePatch(path, data, idToken) {
    const response = await fetch(`${FIRESTORE_BASE_URL}/${path}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${idToken}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            fields: Object.fromEntries(Object.entries(data).map(([key, value]) => [key, firestoreValue(value)]))
        })
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Firestore write failed ${response.status}: ${text.slice(0, 160)}`);
    }
    return await response.json();
}

async function assertAdmin(user, idToken) {
    const profile = await firestoreGet(`users/${encodeURIComponent(user.user_id)}`, idToken);
    if (profile?.role !== "admin") {
        const error = new Error("Admin yetkisi gerekli");
        error.status = 403;
        throw error;
    }
}

function snapshotIsFresh(snapshot) {
    if (!snapshot?.googleUpdatedAt) return false;
    const updated = new Date(snapshot.googleUpdatedAt).getTime();
    return Number.isFinite(updated) && Date.now() - updated < CACHE_DAYS * 24 * 60 * 60 * 1000;
}

function normalizePriceLevel(value) {
    if (typeof value === "number") return value >= 0 && value <= 4 ? value : null;
    if (!value) return null;
    if (PRICE_LEVEL_MAP[value] !== undefined) return PRICE_LEVEL_MAP[value];
    const numeric = Number(String(value).replace(/[^\d.]/g, ""));
    return Number.isFinite(numeric) && numeric >= 0 && numeric <= 4 ? numeric : null;
}

function confidenceFromSample({pricedSampleCount, sampleCount, totalUserRatingCount}) {
    const sampleScore = Math.min(pricedSampleCount / 35, 1);
    const coverageScore = sampleCount ? Math.min(pricedSampleCount / sampleCount, 1) : 0;
    const ratingScore = Math.min(Math.log10((totalUserRatingCount || 0) + 10) / 4, 1);
    return Math.round((sampleScore * 0.55 + coverageScore * 0.25 + ratingScore * 0.2) * 100) / 100;
}

function summarizePlaces(places) {
    const priced = places.map(place => {
        const priceLevel = normalizePriceLevel(place.priceLevel ?? place.price_level);
        return {
            displayName: place.displayName?.text || place.name || "",
            priceLevel,
            rating: Number(place.rating || 0),
            userRatingCount: Number(place.userRatingCount || place.user_ratings_total || 0),
            primaryType: place.primaryType || "",
            types: Array.isArray(place.types) ? place.types.slice(0, 8) : []
        };
    }).filter(place => place.priceLevel !== null);
    const weighted = priced.reduce((sum, place) => {
        const ratingWeight = place.rating > 0 ? place.rating / 5 : 0.85;
        const countWeight = Math.max(1, Math.log10(place.userRatingCount + 10));
        return {
            total: sum.total + place.priceLevel * ratingWeight * countWeight,
            weight: sum.weight + ratingWeight * countWeight,
            userRatings: sum.userRatings + place.userRatingCount
        };
    }, {
        total: 0,
        weight: 0,
        userRatings: 0
    });
    const avg = weighted.weight ? weighted.total / weighted.weight : null;
    return {
        restaurantPriceLevelAvg: avg === null ? null : Math.round(avg * 100) / 100,
        sampleCount: places.length,
        pricedSampleCount: priced.length,
        totalUserRatingCount: weighted.userRatings,
        confidence: confidenceFromSample({
            pricedSampleCount: priced.length,
            sampleCount: places.length,
            totalUserRatingCount: weighted.userRatings
        }),
        examples: priced.slice(0, 12)
    };
}

async function fetchCityRestaurantPriceLevel(city) {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
        const error = new Error("GOOGLE_PLACES_API_KEY tanimli degil");
        error.status = 500;
        throw error;
    }
    const lat = Number(city.lat);
    const lng = Number(city.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        const error = new Error("Sehir merkezi koordinati gerekli");
        error.status = 400;
        throw error;
    }

    const fieldMask = "places.displayName,places.priceLevel,places.rating,places.userRatingCount,places.primaryType,places.types";
    const includedTypes = [ "restaurant", "cafe", "meal_takeaway" ];
    const byName = new Map();

    for (const type of includedTypes) {
        const response = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": apiKey,
                "X-Goog-FieldMask": fieldMask
            },
            body: JSON.stringify({
                includedTypes: [ type ],
                maxResultCount: 20,
                rankPreference: "POPULARITY",
                locationRestriction: {
                    circle: {
                        center: {
                            latitude: lat,
                            longitude: lng
                        },
                        radius: 3500
                    }
                }
            })
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(payload?.error?.message || `Google Places HTTP ${response.status}`);
        }
        for (const place of payload.places || []) {
            const key = normalize(place.displayName?.text || `${place.primaryType}-${place.rating}-${place.userRatingCount}`);
            if (key && !byName.has(key)) byName.set(key, place);
        }
        if (byName.size >= 50) break;
    }

    const summary = summarizePlaces([ ...byName.values() ]);
    return {
        ...summary,
        source: "Google Places Nearby Search",
        city: city.city,
        country: city.country || "",
        lat,
        lng,
        googleUpdatedAt: new Date().toISOString()
    };
}

async function getOrUpdateRestaurantPriceSnapshot(city, idToken, force = false) {
    const id = snapshotId(city);
    const path = `${SNAPSHOT_COLLECTION}/${encodeURIComponent(id)}`;
    const cached = await firestoreGet(path, idToken);
    if (!force && snapshotIsFresh(cached)) {
        return {
            snapshot: cached,
            cacheHit: true
        };
    }
    const fresh = await fetchCityRestaurantPriceLevel(city);
    const snapshot = {
        id,
        destinationId: city.destinationId || id,
        city: city.city,
        country: city.country || "",
        restaurantPriceLevelAvg: fresh.restaurantPriceLevelAvg,
        sampleCount: fresh.sampleCount,
        pricedSampleCount: fresh.pricedSampleCount,
        totalUserRatingCount: fresh.totalUserRatingCount,
        confidence: fresh.confidence,
        source: fresh.source,
        lat: fresh.lat,
        lng: fresh.lng,
        googleUpdatedAt: fresh.googleUpdatedAt,
        updatedAt: fresh.googleUpdatedAt,
        examples: fresh.examples
    };
    await firestorePatch(path, snapshot, idToken);
    return {
        snapshot,
        cacheHit: false
    };
}

module.exports = async function handler(req, res) {
    const origin = req.headers.origin || "";
    if (req.method === "OPTIONS") {
        Object.entries(corsHeaders(origin)).forEach(([key, value]) => res.setHeader(key, value));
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
        const authHeader = req.headers.authorization || "";
        const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
        if (!token) {
            sendJson(res, 401, {
                error: "Admin guncellemesi icin giris gerekli"
            }, origin);
            return;
        }
        const user = await verifyFirebaseIdToken(token);
        await assertAdmin(user, token);

        const body = req.body || {};
        const city = String(body.city || "").trim();
        if (!city) {
            sendJson(res, 400, {
                error: "city gerekli"
            }, origin);
            return;
        }
        const {snapshot, cacheHit} = await getOrUpdateRestaurantPriceSnapshot({
            destinationId: body.destinationId,
            city,
            country: String(body.country || "").trim(),
            lat: body.lat,
            lng: body.lng
        }, token, body.force === true);

        sendJson(res, 200, {
            success: true,
            cacheHit,
            snapshot
        }, origin);
    } catch (error) {
        console.error("Restaurant price snapshot API error:", error.message);
        sendJson(res, error.status || 500, {
            error: error.message || "Restoran fiyat seviyesi guncellenemedi"
        }, origin);
    }
};
