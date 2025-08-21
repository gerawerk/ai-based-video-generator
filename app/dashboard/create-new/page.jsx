'use client';
import React, { useState } from "react";
import SelectTopic from "../create-new/_components/SelectTopic";
import SelectStyle from './_components/SelectStyle';
import SelectDuration from './_components/SelectDuration';
import { Button } from "../../../components/ui/button";
import axios from "axios";
import CustomLoading from '../create-new/_components/CustomLoading';
import { v4 as uuidv4 } from 'uuid';
import { useUser } from "@clerk/nextjs";
import PlayerDialog from "../_components/PlayerDialog";

function CreateNew() {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const [playVideo, setPlayVideo] = useState(false);
  const [videoID, setVideoID] = useState(null);

  const onHandleInputChange = (fieldName, fieldValue) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  };

  const onCreateClickHandler = () => {
    setLoading(true);
    GetVideoScript();
  };

  // Get Video Script and initiate the chain
  const GetVideoScript = async () => {
    const prompt = `Write a script to generate ${formData.duration} video on topic: ${formData.topic} along with AI image Prompt in ${formData.imageStyle} format for each scene and give me result in json format with imagePrompt and ContentText as field, No Plaintext.`;
    try {
      const response = await axios.post("/api/get-video-script", { prompt });
      await generateSceneImages(response.data.result);
    } catch (error) {
      console.error("Error getting video script:", error);
      setLoading(false);
    }
  };

  // Generate images and pass to next function
  const generateSceneImages = async (videoScriptData) => {
    let scenesArray = [];

    if (Array.isArray(videoScriptData)) scenesArray = videoScriptData;
    else if (videoScriptData?.scenes) scenesArray = videoScriptData.scenes;
    else if (videoScriptData?.videoScript) scenesArray = videoScriptData.videoScript;
    else {
      console.error("Unexpected video script format:", videoScriptData);
      setLoading(false);
      return;
    }

    const newImages = [];
    for (const scene of scenesArray) {
      const imagePrompt = scene.imagePrompt || "";
      if (!imagePrompt) continue;

      try {
        const resp = await axios.post("/api/generate-image", { prompt: imagePrompt });
        if (resp.data.imageUrl) newImages.push(resp.data.imageUrl);
      } catch (err) {
        console.error("Error generating image:", err);
      }
    }

    await generateAudioFile(videoScriptData, newImages);
  };

  // Generate audio and pass all data to next function
  const generateAudioFile = async (videoScriptData, images) => {
    let scenesArray = [];

    if (Array.isArray(videoScriptData)) scenesArray = videoScriptData;
    else if (videoScriptData?.scenes) scenesArray = videoScriptData.scenes;
    else if (videoScriptData?.videoScript) scenesArray = videoScriptData.videoScript;
    else {
      console.error("Unexpected video script format:", videoScriptData);
      setLoading(false);
      return;
    }

    const script = scenesArray
      .map((item) => item.contentText || item.ContentText || "")
      .join(" ")
      .trim();

    const id = uuidv4();
    try {
      const resp = await axios.post("/api/generate-audio", { text: script, id });
      if (resp.data.audioUrl) {
        await GenerateAudioCaption(resp.data.audioUrl, images, script);
      } else {
        console.error("No audio URL returned:", resp.data);
      }
    } catch (error) {
      console.error("Error generating audio:", error);
      setLoading(false);
    }
  };

  // Generate captions and pass all data to save
  const GenerateAudioCaption = async (audioUrl, images, script) => {
    try {
      const resp = await axios.post("/api/generate-caption", { audioFileUrl: audioUrl });
      await saveVideoData(script, audioUrl, resp.data, images);
    } catch (error) {
      console.error("Request failed:", error);
      setLoading(false);
    }
  };

  // Save video data with all passed parameters
  const saveVideoData = async (script, audioFileUrl, captions, images) => {
    try {
      const payload = {
        script,
        audioFileUrl,
        captions,
        imageList: images,
        createdBy: user?.primaryEmailAddress?.emailAddress,
      };

      const resp = await axios.post("/api/save-video", payload);
      console.log("✅ Video saved:", resp.data);
      setVideoID(resp.data.video[0].id);
      setPlayVideo(true);
    } catch (err) {
      console.error("❌ Error saving video:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="md:px-20">
      <h2 className="font-bold text-4xl text-primary text-center">Create New</h2>
      <div className="mt-10 p-10 shadow-md">
        <SelectTopic onUserSelect={onHandleInputChange} />
        <SelectStyle onUserSelect={onHandleInputChange} />
        <SelectDuration onUserSelect={onHandleInputChange} />

        <Button className="w-full m-10" onClick={onCreateClickHandler} disabled={loading}>
          Create Short Video
        </Button>
      </div>

      <CustomLoading loading={loading} />
      <PlayerDialog playVideo={playVideo} videoId={videoID} />
    </div>
  );
}

export default CreateNew;