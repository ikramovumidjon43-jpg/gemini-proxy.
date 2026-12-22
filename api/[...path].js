// Gemini proksi (Vercel, AQSh hududi). Google'ga so'rovni o'zgartirmay uzatadi.
module.exports = async (req, res) => {
  try {
    const url = "https://generativelanguage.googleapis.com" + req.url.replace(/^\/api/, "");
    const headers = {};
    for (const k of ["content-type", "x-goog-api-key", "authorization"]) if (req.headers[k]) headers[k] = req.headers[k];
    let body;
    if (!["GET", "HEAD"].includes(req.method)) body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
    const r = await fetch(url, { method: req.method, headers, body });
    const buf = Buffer.from(await r.arrayBuffer());
    res.status(r.status);
    res.setHeader("content-type", r.headers.get("content-type") || "application/json");
    res.send(buf);
  } catch (e) {
    res.status(502).json({ error: { message: "proxy: " + String(e).slice(0, 150) } });
  }
};
