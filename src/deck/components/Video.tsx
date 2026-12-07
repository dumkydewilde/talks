// Silent looping video from public/, for screen recordings that back up a live demo.
// Plays only while its slide is active, so a deck full of videos doesn't decode them all.
// <Video src="demo.mp4" poster="demo.jpg" maxWidth={1100} />

import * as React from "react";

export function Video({ src, poster, maxWidth, label }: {
  src: string; poster?: string; maxWidth?: number; label?: string;
}) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = React.useState(false);

  React.useEffect(() => {
    const video = ref.current;
    const slide = video?.closest(".slide");
    if (!video || !slide) return;
    const sync = () => {
      if (slide.classList.contains("active")) void video.play().catch(() => {});
      else video.pause();
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(slide, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const base = import.meta.env.BASE_URL;
  if (missing) return <div className="video-missing">Recording not found: public/{src}</div>;
  return (
    <video ref={ref} className="video" src={`${base}${src}`} poster={poster ? `${base}${poster}` : undefined}
      muted loop playsInline preload="metadata" aria-label={label} onError={() => setMissing(true)}
      style={{ maxWidth: maxWidth ? `${maxWidth}px` : undefined }} />
  );
}

export const VIDEO_CSS = `
.video { display: block; width: 100%; height: auto; max-height: 100%; background: var(--ink); }
.video-missing { padding: 40px; font-family: var(--mono); font-size: 14px; color: var(--muted); text-align: center; border: 2px dashed var(--rule); }
`;
