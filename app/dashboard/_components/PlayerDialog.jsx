import React, { useEffect, useState } from 'react';
import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { Player } from "@remotion/player";
import RemotionVideo from "./RemotionVideo";
import { VideoData } from '../../../configs/schema';
import { useRouter } from 'next/navigation';
import { db } from '../../../configs/db';
import { eq } from 'drizzle-orm';

// Simulated export function (replace with actual Remotion render logic)
const exportVideo = async (videoData, durationInFrames) => {
  // Placeholder: Simulate export with a delay
  return new Promise((resolve) => setTimeout(() => resolve({
    fileContent: new Blob([`Video data for ${videoData.id}`], { type: 'video/mp4' }), // Mock video content
    fileName: `video-${videoData.id}.mp4`
  }), 2000));
};

export default function PlayerDialog({ playVideo, videoId }) {
  const [openDialog, setOpenDialog] = useState(false);
  const [videoData, setVideoData] = useState(null);
  const [durationInFrames, setDurationInFrames] = useState(1000);
  const [exporting, setExporting] = useState(false);
  const [storageDialogOpen, setStorageDialogOpen] = useState(false);
  const [exportedFile, setExportedFile] = useState(null);
  const router = useRouter();

  useEffect(() => {
    setOpenDialog(playVideo);
    if (videoId) GetVideoData();
  }, [playVideo, videoId]);

  const GetVideoData = async () => {
    const result = await db.select().from(VideoData).where(eq(VideoData.id, videoId));
    console.log("Fetched video data:", result);
    if (result?.length) {
      setVideoData(result[0]);
      console.log("Set video data:", result[0]);
    }
  };

  const handleExport = async () => {
    if (!videoData) return;
    setExporting(true);
    try {
      const { fileContent, fileName } = await exportVideo(videoData, durationInFrames);
      setExportedFile({ content: fileContent, name: fileName });
      setStorageDialogOpen(true); // Open storage dialog after export
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setExporting(false);
    }
  };

  const handleSaveToStorage = async () => {
    if (!exportedFile) return;

    try {
      // Use File System Access API to show save dialog
      const fileHandle = await showSaveFilePicker({
        suggestedName: exportedFile.name,
        types: [{
          description: 'Video Files',
          accept: { 'video/mp4': ['.mp4'] },
        }],
      });
      const writable = await fileHandle.createWritable();
      await writable.write(exportedFile.content);
      await writable.close();
      console.log("File saved to:", fileHandle.name);
      setExportedFile(null); // Clear after successful save
      setStorageDialogOpen(false);
    } catch (error) {
      console.error("Error saving file:", error);
      // Fallback for browsers without File System Access API or permission denied
      const link = document.createElement('a');
      link.href = URL.createObjectURL(exportedFile.content);
      link.download = exportedFile.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
      setExportedFile(null);
      setStorageDialogOpen(false);
    }
  };

  const handleCancel = () => {
    router.replace('/');
    router.push('/dashboard');
    setOpenDialog(false);
  };

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <DialogContent className="bg-white flex flex-col items-center">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold my-5">Your video preview</DialogTitle>
          <DialogDescription>
            {videoData && (
              <Player
                component={RemotionVideo}
                durationInFrames={durationInFrames ? Math.round(durationInFrames) : 1}
                compositionWidth={300}
                compositionHeight={450}
                fps={30}
                controls
                inputProps={{
                  ...videoData,
                  setDurationInFrames: (frameValue) => setDurationInFrames(frameValue),
                }}
                style={{ borderRadius: "12px", overflow: "hidden" }}
              />
            )}
            <div className="flex gap-10 mt-10">
              <Button variant="ghost" onClick={handleCancel} disabled={exporting}>
                Cancel
              </Button>
              <Button onClick={handleExport} disabled={exporting}>
                {exporting ? 'Exporting...' : 'Export'}
              </Button>
            </div>
            {exporting && <div className="mt-4 text-yellow-600">Exporting video...</div>}
            {storageDialogOpen && (
              <Dialog open={storageDialogOpen} onOpenChange={setStorageDialogOpen}>
                <DialogContent className="bg-white flex flex-col items-center">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Save Video</DialogTitle>
                    <DialogDescription>
                      <p className="mt-2">Choose where to save your video:</p>
                      <Button
                        className="mt-4"
                        onClick={handleSaveToStorage}
                        disabled={!exportedFile}
                      >
                        Save
                      </Button>
                      <Button
                        variant="ghost"
                        className="mt-2"
                        onClick={() => setStorageDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      {exportedFile && (
                        <p className="mt-2 text-green-600">Ready to save: {exportedFile.name}</p>
                      )}
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            )}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}