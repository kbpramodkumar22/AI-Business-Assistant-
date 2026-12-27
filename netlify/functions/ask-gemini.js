const MODEL_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed." });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, { error: "Request body must be valid JSON." });
  }

  if (typeof payload.question !== "string" || !payload.question.trim()) {
    return jsonResponse(400, { error: "Enter a question first." });
  }

  const question = payload.question.trim();
  if (question.length > 4000) {
    return jsonResponse(413, { error: "Questions must be 4,000 characters or fewer." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonResponse(500, { error: "The Netlify site is missing its GEMINI_API_KEY setting." });
  }

  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: question }] }],
        generationConfig: { maxOutputTokens: 512 },
      }),
    });
    const result = await response.json();

    if (!response.ok) {
      const message = result.error?.message || "Gemini request failed.";
      console.error(`Gemini API returned ${response.status}: ${message}`);
      return jsonResponse(502, { error: message });
    }

    const answer = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!answer) {
      console.error("Gemini returned no text content.");
      return jsonResponse(502, { error: "Gemini returned no text response." });
    }

    return jsonResponse(200, { answer });
  } catch (error) {
    console.error("Failed to contact Gemini:", error);
    return jsonResponse(502, { error: "Could not reach Gemini. Please try again." });
  }
};
