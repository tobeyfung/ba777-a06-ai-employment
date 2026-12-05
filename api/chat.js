// Vercel serverless function: POST /api/chat  {question} -> {answer}
// Set ANTHROPIC_API_KEY in Vercel > Project > Settings > Environment Variables.
// The key stays on the server; the browser never sees it.
const CONTEXT = `You answer questions about BA777 Team A06's project "Relationship Between AI Adoption and Employment" for job seekers.
Facts (U.S., 2023 to 2025): 667 occupations matched to AI exposure scores, split by quartile into High (170), Moderate (324), Low (173).
Employment grew in all groups: Moderate +2.59% (about 1.54 million jobs), High +0.73%, Low +0.76%.
High exposure paid most but median wages grew slowest: +6.00% vs +7.99% Moderate, +7.53% Low.
Share of occupations that lost jobs: Moderate 40.1%, High 50.6%, Low 56.1%.
Job openings fell in all 16 industries: High -17.80%, Moderate -24.09%, Low -33.76%.
Hardware had the most layoffs (87,602 people, 68 events). Fed funds rate peaked at 5.33% in 2023.
Sources: BLS OEWS, AI exposure scores (Felten, Raj and Seamans), BLS JOLTS, Layoffs.fyi, S&P 500 prices, SEC filings, FRED.
Results show association, not causation. Only use these facts; say so if a question goes beyond them. Keep answers under 80 words.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { question } = req.body || {};
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 300, system: CONTEXT,
                           messages: [{ role: "user", content: String(question).slice(0, 1000) }] }),
  });
  const data = await r.json();
  res.status(200).json({ answer: data?.content?.[0]?.text ?? "No answer." });
}
