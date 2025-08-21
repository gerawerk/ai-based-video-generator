import axios from "axios";
import { NextResponse } from "next/server";

// Server-to-server API keys
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const UPLOAD_IO_API_KEY = process.env.UPLOAD_IO_API_KEY;

export async function POST(req) {
  try {
    const { text, id } = await req.json();

    if (!text || !id) {
      return NextResponse.json(
        { error: "Missing text or id" },
        { status: 400 }
      );
    }

    if (!ELEVENLABS_API_KEY || !UPLOAD_IO_API_KEY) {
      return NextResponse.json(
        { error: "Missing required API keys" },
        { status: 500 }
      );
    }

    // Default voiceId (Rachel's voice)
    const voiceId = "21m00Tcm4TlvDq8ikWAM";

    // 1️⃣ Generate audio with ElevenLabs
    const ttsResponse = await axios.post(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        text,
        model_id: "eleven_monolingual_v1",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      },
      {
        headers: {
          "xi-api-key": ELEVENLABS_API_KEY,
          "Content-Type": "application/json",
        },
        responseType: "arraybuffer", // We want raw audio bytes
      }
    );
const accountId = "kW2K8Vr";  // No braces
    // 2️⃣ Upload audio to Upload.io
    const uploadResponse = await axios.post(
      `https://api.upload.io/v2/accounts/${accountId}/uploads/binary`,
      Buffer.from(ttsResponse.data), // Pass the raw audio buffer
      {
        headers: {
          Authorization: `Bearer ${UPLOAD_IO_API_KEY}`,
          "Content-Type": "audio/mpeg",
          "X-Upload-File-Name": `${id}.mp3`,
        },
      }
    );

    // 3️⃣ Return the public URL
    return NextResponse.json({
      id,
      audioUrl: uploadResponse.data.fileUrl,
    });
  } catch (error) {
  if (error.response?.data) {
    try {
      // Attempt to parse JSON if the server sent an error
      const errorText = Buffer.from(error.response.data).toString("utf-8");
      console.error("Audio generation error:", errorText);
    } catch {
      console.error("Audio generation error (raw):", error.response.data);
    }
  } else {
    console.error("Audio generation error:", error.message);
  }

  return NextResponse.json(
    { error: "Failed to generate audio" },
    { status: 500 }
  );
}
}
