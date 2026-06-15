const ALLOWED_ORIGINS = new Set([ "https://wayg-app.web.app", "https://wayg-app.firebaseapp.com", "http://localhost:5000", "http://localhost:5173", "http://127.0.0.1:5000", "http://127.0.0.1:5173" ]);

function corsHeaders(origin) {
    const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://wayg-app.web.app";
    return {
        "Access-Control-Allow-Origin": allowOrigin,
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        Vary: "Origin"
    };
}

function sendJson(res, status, body, origin) {
    Object.entries(corsHeaders(origin)).forEach(([key, value]) => res.setHeader(key, value));
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(status).json(body);
}

async function fetchSerpApi(params) {
    const apiKey = process.env.SERPAPI_KEY;
    if (!apiKey) throw new Error("SERPAPI_KEY tanimli degil");
    const urlParams = new URLSearchParams({
        ...params,
        api_key: apiKey
    });
    const response = await fetch(`https://serpapi.com/search.json?${urlParams.toString()}`);
    if (!response.ok) throw new Error(`SerpApi HTTP ${response.status}`);
    return await response.json();
}

module.exports = async function handler(req, res) {
    const origin = req.headers.origin || "";
    if (req.method === "OPTIONS") {
        Object.entries(corsHeaders(origin)).forEach(([key, value]) => res.setHeader(key, value));
        res.status(204).end();
        return;
    }
    try {
        const input = req.method === "POST" ? req.body || {} : req.query || {};
        const {city: city, engine: engine, ...params} = input;
        if (!city && !engine) {
            sendJson(res, 400, {
                error: "Eksik parametre"
            }, origin);
            return;
        }
        if (engine) {
            const data = await fetchSerpApi({
                ...params,
                engine: engine
            });
            sendJson(res, 200, {
                success: true,
                data: data
            }, origin);
            return;
        }
        const [eventsResult, attractionsResult, tipsResult] = await Promise.allSettled([ fetchSerpApi({
            engine: "google_events",
            q: `events in ${city}`
        }), fetchSerpApi({
            engine: "google_maps",
            q: `${city} attractions`,
            type: "search"
        }), fetchSerpApi({
            engine: "google",
            q: `top things to do in ${city} travel tips`
        }) ]);
        const events = eventsResult.status === "fulfilled" ? eventsResult.value.events_results?.slice(0, 4) || [] : [];
        let attractions = [];
        if (attractionsResult.status === "fulfilled") {
            const data = attractionsResult.value;
            attractions = data.local_results?.slice(0, 3) || (data.place_results ? [ data.place_results ] : []);
        }
        const tips = tipsResult.status === "fulfilled" ? tipsResult.value.answer_box?.answer || tipsResult.value.organic_results?.slice(0, 3).map(item => item.snippet).join(" ") || "" : "";
        sendJson(res, 200, {
            success: true,
            events: events,
            attractions: attractions,
            tips: tips
        }, origin);
    } catch (error) {
        console.error("Explore API error:", error.message);
        sendJson(res, 500, {
            error: "SerpApi verisi alinamadi"
        }, origin);
    }
};