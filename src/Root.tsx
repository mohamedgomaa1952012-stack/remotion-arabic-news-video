import React from 'react';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {CalculateMetadataFunction, Composition, staticFile} from 'remotion';
import {
  DEFAULT_DURATION_SECONDS,
  defaultVideoProps,
  FPS,
  videoPropsSchema,
  type VideoProps,
} from './config';
import {MainVideo} from './MainVideo';

/**
 * يضبط مدة الفيديو تلقائياً لتطابق مدة ملف الصوت MP3:
 * 1) إن تم تمرير audioDurationSeconds من GitHub Actions (عبر ffprobe) تُستخدم فوراً.
 * 2) وإلا يحاول قراءة المدة من public/voiceover.mp3 تلقائياً.
 * 3) وإن لم يتوفر الملف بعد (مثلاً أثناء المعاينة الأولية) يستخدم مدة افتراضية بدون أي خطأ.
 */
const calculateVideoMetadata: CalculateMetadataFunction<VideoProps> = async ({
  props,
}) => {
  if (props.audioDurationSeconds && props.audioDurationSeconds > 0) {
    return {
      durationInFrames: Math.max(FPS * 4, Math.ceil(props.audioDurationSeconds * FPS)),
      props: {
        ...props,
        hasAudio: true,
      },
    };
  }

  if (props.hasAudio) {
    try {
      const duration = await getAudioDurationInSeconds(staticFile(props.audioFile));
      if (Number.isFinite(duration) && duration > 0) {
        return {
          durationInFrames: Math.max(FPS * 4, Math.ceil(duration * FPS)),
          props: {
            ...props,
            hasAudio: true,
            audioDurationSeconds: duration,
          },
        };
      }
    } catch {
      // Fallback cleanly if voiceover.mp3 has not been downloaded yet during preview
      return {
        durationInFrames: Math.ceil(DEFAULT_DURATION_SECONDS * FPS),
        props: {
          ...props,
          hasAudio: false,
        },
      };
    }
  }

  return {
    durationInFrames: Math.ceil(DEFAULT_DURATION_SECONDS * FPS),
    props,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ArabicReel"
        component={MainVideo}
        durationInFrames={Math.ceil(DEFAULT_DURATION_SECONDS * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
        schema={videoPropsSchema}
        defaultProps={defaultVideoProps}
        calculateMetadata={calculateVideoMetadata}
      />
      <Composition
        id="ArabicLandscape"
        component={MainVideo}
        durationInFrames={Math.ceil(DEFAULT_DURATION_SECONDS * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
        schema={videoPropsSchema}
        defaultProps={defaultVideoProps}
        calculateMetadata={calculateVideoMetadata}
      />
    </>
  );
};
