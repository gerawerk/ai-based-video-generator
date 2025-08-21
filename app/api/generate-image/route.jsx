import cloudinary from "../../../configs/cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { prompt } = body;

    // 1️⃣ Call HuggingFace to generate image
    const hfResp = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: prompt }),
      }
    );

    if (!hfResp.ok) {
      const errorText = await hfResp.text();
      console.error("HF API Error:", errorText);
      return new Response(
        JSON.stringify({ error: "HuggingFace API failed" }),
        { status: 500 }
      );
    }

    // 2️⃣ Convert response to buffer
    const arrayBuffer = await hfResp.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3️⃣ Upload buffer to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "ai-generated" }, // optional Cloudinary folder
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(buffer); // send buffer to Cloudinary
    });

    // 4️⃣ Return Cloudinary secure URL
    return new Response(
      JSON.stringify({ imageUrl: uploadResult.secure_url }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Error generating/uploading image:", err);
    return new Response(
      JSON.stringify({ error: "Image generation failed" }),
      { status: 500 }
    );
  }
}
