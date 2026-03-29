export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const url = process.env.VITE_GOOGLE_SCRIPT_URL;
  if (!url) {
    return res.status(500).json({ ok: false, error: "Script URL not configured" });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(req.body),
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }

    if (data?.ok) {
      return res.status(200).json({ ok: true });
    }
    return res.status(500).json({ ok: false, error: data?.error || text || "Unknown error" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
