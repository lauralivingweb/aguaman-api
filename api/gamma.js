export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    // Load Gamma API Key securely (added in Vercel Environment Variables)
    const apiKey = process.env.GAMMA_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Gamma API Key not set on server" });
    }

    const { title, content } = req.body;

    const response = await fetch("https://gamma.app/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        title: title,
        inputText: content,
        outputType: "document",
        aspectRatio: "portrait"
      })
    });

    const data = await response.json();

    if (data?.error) {
      return res.status(500).json({ error: data.error });
    }

    return res.status(200).json({
      success: true,
      documentUrl: data?.shareUrl || null
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
