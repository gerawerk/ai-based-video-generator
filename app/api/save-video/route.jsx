import { NextResponse } from "next/server";
import { db } from "../../../configs/db";
import { VideoData } from "../../../configs/schema";

export async function POST(request) {
  try {
    const data = await request.json();

    // Insert into Neon via Drizzle
    const inserted = await db.insert(VideoData).values({
      script: data?.script,
      audioFileUrl: data?.audioFileUrl,
      captions: data?.captions,
      imageList: data?.imageList,
      createdBy: data?.createdBy,
    }).returning();

    return NextResponse.json({ message: "Video saved successfully", video: inserted });
  } catch (error) {
    console.error("Error saving video:", error);
    return NextResponse.json({ error: "Failed to save video" }, { status: 500 });
  }
}
