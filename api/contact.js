const ALLOWED_ORIGINS = new Set([ "https://wayg-app.web.app", "https://wayg-app.firebaseapp.com", "http://localhost:5000", "http://localhost:5173", "http://127.0.0.1:5000", "http://127.0.0.1:5173" ]);

function corsHeaders(origin) {
    const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://wayg-app.web.app";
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
        const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
        if (!webhookUrl) {
            sendJson(res, 500, {
                error: "Iletisim webhook tanimli degil"
            }, origin);
            return;
        }
        const {name: name, email: email, message: message, createdAt: createdAt} = req.body || {};
        if (!name || !email || !message) {
            sendJson(res, 400, {
                error: "Eksik alan var"
            }, origin);
            return;
        }
        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: String(name).slice(0, 120),
                email: String(email).slice(0, 180),
                message: String(message).slice(0, 3e3),
                createdAt: createdAt || (new Date).toISOString()
            })
        });
        if (!response.ok) {
            throw new Error(`Webhook HTTP ${response.status}`);
        }
        sendJson(res, 200, {
            success: true
        }, origin);
    } catch (error) {
        console.error("Contact API error:", error.message);
        sendJson(res, 500, {
            error: "Mesaj gonderilemedi"
        }, origin);
    }
};