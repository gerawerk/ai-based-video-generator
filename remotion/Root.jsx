import RemotionVideo from '@/app/dashboard/_components/PlayerDialog';
import React from 'react'
import { Composition } from 'remotion'

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="MyVideo"
        component={RemotionVideo}
        durationInFrames={300}  // temporary, will be updated
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
