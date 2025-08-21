import { AssemblyAI } from "assemblyai";
import { NextResponse } from "next/server";

export async function POST(req){
  try {
      const {audioFileUrl}=await req.json()
const client = new AssemblyAI({
  apiKey: process.env.CAPTION_API,
});
  
const FILE_URL=audioFileUrl
const params = {
  audio: FILE_URL,
};


  const transcript = await client.transcripts.transcribe(params);
  console.log(transcript.words);
    console.log(" success")

  return NextResponse.json(transcript.words)

  } catch (error) {
    return NextResponse.json('error:',error)
    
  }


}