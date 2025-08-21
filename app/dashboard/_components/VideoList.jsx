import React, { useState } from 'react';
import { Thumbnail } from "@remotion/player";
import RemotionVideo from './RemotionVideo';
import PlayerDialog from './PlayerDialog';
import { VideoData } from '../../../configs/schema';

function VideoList({ videoList }) {
  const [openPlayDialog, setOpenPlayDialog] = useState(false);
  const [videoId, setVideoId] = useState(null);

  const handleCloseDialog = () => {
    setOpenPlayDialog(false);
    setVideoId(null);
  };

  return (
    <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
      {videoList?.map((video) => (
        <div
          key={video.id}
          className="cursor-pointer hover:scale-105 transition-all"
          onClick={() => {
            setOpenPlayDialog(true);
            setVideoId(video.id);
          }}
        >
          <Thumbnail
            component={RemotionVideo}
            compositionWidth={250}
            compositionHeight={390}
            frameToDisplay={30}
            durationInFrames={120}
            fps={30}
            style={{ borderRadius: 15 }}
            inputProps={{
              ...video,
              setDurationInFrames: (v) => console.log("Thumbnail duration:", v),
            }}
          />
        </div>
      ))}
      <PlayerDialog
        playVideo={openPlayDialog}
        videoId={videoId}
        onClose={handleCloseDialog}
      />
    </div>
  );
}

export default VideoList;