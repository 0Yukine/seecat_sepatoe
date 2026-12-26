export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(200).json({
      summary: "Gagal membuat ringkasan: GEMINI_API_KEY belum terbaca di server Vercel.",
    });
  }

  const { reviews } = req.body;
  if (!reviews || reviews.length === 0) {
    return res.status(200).json({
      summary: "Belum ada cukup ulasan untuk diringkas.",
    });
  }

  const teksUlasan = reviews
    .map((r) => `- [${r.layanan}] Bintang ${r.rating}/5: "${r.komentar}"`)
    .join("\n");

  const prompt = `Kamu adalah asisten AI untuk jasa cuci sepatu Seecat Sepatoe. Ringkaslah ulasan pelanggan berikut menjadi 2-3 kalimat singkat, ramah, dan objektif dalam Bahasa Indonesia yang menyoroti kepuasan pelanggan dan kualitas layanan:\n\n${teksUlasan}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );

    const data = await response.json();

    if (!response.ok || !data.candidates?.[0]?.content?.parts?.[0]?.text) {
      const errorMsg = data.error?.message || "Respons Gemini kosong.";
      console.error("Gemini API Error:", JSON.stringify(data));
      return res.status(200).json({
        summary: `Gagal membuat ringkasan: ${errorMsg}`,
      });
    }

    const summary = data.candidates[0].content.parts[0].text.replace(/\*/g, "");
    return res.status(200).json({ summary });
  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({ error: "Terjadi kesalahan pada server AI." });
  }
}
