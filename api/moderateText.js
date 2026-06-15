const ALLOWED_ORIGINS = new Set([ "https://wayg-app.web.app", "https://wayg-app.firebaseapp.com", "https://wayg-ai.vercel.app", "http://localhost:5000", "http://localhost:5173", "http://127.0.0.1:5000", "http://127.0.0.1:5173" ]);

function corsHeaders(origin) {
    const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://wayg-ai.vercel.app";
    return {
        "Access-Control-Allow-Origin": allowOrigin,
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        Vary: "Origin"
    };
}

function sendJson(res, status, body, origin) {
    Object.entries(corsHeaders(origin)).forEach(([key, value]) => res.setHeader(key, value));
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(status).json(body);
}

const blockedPatterns = [ /(?:\baptal\b|\bsalak\b|\bgeri\s*zekali\b|\bgerizekali\b|\bmal\b)/i, /(?:\borospu\b|\bo\s*c\b|\bpic\b|\bamk\b|\baq\b|\bsik\b|\bsikerim\b|\bsikeyim\b|\bsiktir\b|\byarrak\b|\bgot\b|\bibne\b|\bkahpe\b)/i, /(?:\bkill yourself\b|\bintihar et\b|\boldur(?:urum|ecegim)?\b)/i, /(?:http[s]?:\/\/|www\.)/i ];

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
    const text = String(req.body?.text || "").trim();
    const context = String(req.body?.context || "general");
    if (!text) {
        sendJson(res, 400, {
            error: "text gerekli"
        }, origin);
        return;
    }
    const tooLong = text.length > 3e3;
    const normalized = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
    const hasBlocked = blockedPatterns.some(rx => rx.test(normalized));
    const repeated = /(.)\1{8,}/.test(text);
    if (tooLong || hasBlocked || repeated) {
        sendJson(res, 200, {
            ok: false,
            status: "rejected",
            reason: tooLong ? "too_long" : hasBlocked ? "blocked_terms" : "spam_like",
            context: context
        }, origin);
        return;
    }
    sendJson(res, 200, {
        ok: true,
        status: "published",
        context: context
    }, origin);
};