import { sendMessage } from "../../../configs/AiModel";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    const aiText = (await sendMessage(prompt)).trim();
    console.log("AI Raw Output:", aiText);

    let parsed;

    // Try direct JSON parse
    try {
      parsed = JSON.parse(aiText);
    } catch {
      // Regex fallback to extract JSON object or array
      const jsonMatch = aiText.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
      if (!jsonMatch) {
        console.error("No JSON found in AI output:", aiText);
        throw new Error("No valid JSON found in AI output");
      }

      try {
        parsed = JSON.parse(jsonMatch[0]);
      } catch (err) {
        console.error("JSON parse error after extraction:", err);
        throw new Error("Invalid JSON format from AI");
      }
    }

    return NextResponse.json({ result: parsed });
  } catch (error) {
    console.error("AI error:", error);
    return NextResponse.json(
      { error: error.message || String(error) },
      { status: 500 }
    );
  }
}
