import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useEffect } from "react";

function RemotionVideo({
  script,
  imageList,
  audioFileUrl,
  captions,
  setDurationInFrames,
}) {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const getDUrationFrame=()=>{
    setDurationInFrames(captions[captions?.length-1]?.end/1000*fps);
    return captions[captions?.length-1]?.end/1000*fps;
  }
  // 🕒 calculate total video duration in frames
//   const totalDurationInFrames = Math.round(
//     (captions?.[captions.length - 1]?.end / 1000) * fps
//   );

//   // ✅ only set duration once when captions or fps change
// useEffect(() => {
//   console.log("setDurationInFrames type:", typeof setDurationInFrames);
//   if (totalDurationInFrames > 0) {
//     setDurationInFrames(totalDurationInFrames);
//   }
// }, [totalDurationInFrames, setDurationInFrames]);

  // 🎯 find which caption should be displayed at the current frame
  const getCurrentCaption = () => {
    const currentTime = (frame / fps) * 1000; // ms
    const currentCaption = captions?.find(
      (word) => currentTime >= word.start && currentTime < word.end
    );
    return currentCaption ? currentCaption.text : "";
  };

  if (!script) return null;

  return (
    <AbsoluteFill className="bg-black">
      {imageList?.map((item, index) => (
        <Sequence
          key={index}
          from={((index * getDUrationFrame()) / imageList.length)}
          durationInFrames={getDUrationFrame()}
        >
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <Img
              src={item}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <AbsoluteFill
              style={{
                color: "white",
                justifyContent: "center",
                top: undefined,
                bottom: 50,
                height: 150,
                textAlign: "center",
                width: "100%",
              }}
            >
              <div>
                <h2 className="text-2xl">{getCurrentCaption()}</h2>
              </div>    
            </AbsoluteFill>
          </AbsoluteFill>
        </Sequence>
      ))}
      <Audio src={audioFileUrl} />
    </AbsoluteFill>
  );
}

export default RemotionVideo;
