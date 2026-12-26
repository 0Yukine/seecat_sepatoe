export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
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
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );
    const data = await response.json();
    const summary = data.candidates?.[0]?.content?.parts?.[0]?.text || "Gagal membuat ringkasan.";
    return res.status(200).json({ summary });
  } catch (error) {
    return res.status(500).json({ error: "Terjadi kesalahan pada server AI." });
  }
}
