import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: req.body.message
    });

    res.status(200).json({
      reply: response.output_text
    });
  } catch (error) {
    res.status(500).json({
      error: "AI yanıt veremedi."
    });
  }
}
