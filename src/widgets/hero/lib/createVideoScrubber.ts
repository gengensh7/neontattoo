const VIDEO_FPS = 25;
export const LAST_VIDEO_FRAME = 249;

export function createVideoScrubber(video: HTMLVideoElement, story: HTMLElement) {
  const playhead = { frame: 0 };
  let seekFrame = 0;
  let disposed = false;

  // Finish a pending decode before seeking again, always to the latest frame.
  // This prevents rapid direction changes from starving the video decoder.
  const seek = () => {
    seekFrame = 0;
    if (disposed || document.hidden || video.readyState < 2 || video.seeking) return;
    const time = Math.min(Math.round(playhead.frame) / VIDEO_FPS, video.duration - 1 / VIDEO_FPS);
    if (Number.isFinite(time) && Math.abs(video.currentTime - time) >= 0.5 / VIDEO_FPS) {
      video.currentTime = Math.max(0, time);
    }
  };
  const requestSeek = () => {
    if (!disposed && !seekFrame) seekFrame = requestAnimationFrame(seek);
  };
  const onReady = () => {
    story.dataset.media = "ready";
    requestSeek();
  };
  const onError = () => {
    story.dataset.media = "fallback";
  };

  video.addEventListener("loadeddata", onReady);
  video.addEventListener("seeked", requestSeek);
  video.addEventListener("error", onError);
  document.addEventListener("visibilitychange", requestSeek);

  // The optimized first frame remains underneath during loading and seeking.
  // Reduced motion never downloads the video.
  video.src = "/videos/koi-scroll.mp4";
  video.preload = "auto";
  video.load();

  return {
    playhead,
    requestSeek,
    dispose() {
      disposed = true;
      cancelAnimationFrame(seekFrame);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("seeked", requestSeek);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", requestSeek);
      video.pause();
      video.removeAttribute("src");
      video.load();
      delete story.dataset.media;
    },
  };
}
