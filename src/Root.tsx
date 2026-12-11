import React from 'react';
import { Composition } from 'remotion';
import { DynastyVideo } from './DynastyVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ChinaDynasties"
        component={DynastyVideo}
        durationInFrames={450} // 15秒 * 30帧 = 450帧
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
