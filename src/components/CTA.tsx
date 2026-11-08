import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/**
 * The bottom "Next step" band. Renders on BOTH planes, so the walkthrough video
 * sits at the bottom of the Current and Proposed states alike.
 *
 * Video: a hosted MP4 on the client's own GoHighLevel media CDN (CORS is open on
 * that host). On mount we HEAD-probe it; a real <video controls> renders only
 * when the URL actually serves video/*, so if the file is ever moved or removed
 * the client sees a tasteful, on-brand placeholder rather than a broken player.
 */
const VIDEO_SRC =
  "https://assets.cdn.filesafe.space/57W9ltFCBIBlNN0sUCZO/media/6af0f94caf2d4b8b2ffef77e.mp4";

export function CTA() {
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(VIDEO_SRC, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        if (alive && res.ok && type.startsWith("video/")) setHasVideo(true);
      })
      .catch(() => {
        /* no file yet — keep the placeholder */
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="cta" id="start">
      <div className="cta-grid wrap">
        <div className="cta-text">
          <div className="eyebrow">Next step</div>
          <h2 className="cta-title">
            Let's build the system <span className="accent">you just saw.</span>
          </h2>
          <p className="cta-sub">
            Book a call and we'll walk you through exactly how your Finance OS ecosystem comes
            together — and the fastest way to get it live.
          </p>
          <div className="cta-actions">
            <a
              className="btn btn-primary"
              href="https://start.onestaaack.ai/widget/booking/1bXsWmjEyOigmMazr7HG"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="calendar" size={16} /> Book a build call
            </a>
          </div>
          <p className="cta-fine mono">
            Read-only audit · nothing is written back to your GoHighLevel.
          </p>
        </div>

        <figure className="cta-video ink-card">
          {hasVideo ? (
            <video
              className="video-el"
              controls
              playsInline
              preload="metadata"
              src={VIDEO_SRC}
            />
          ) : (
            <div className="video-frame grid-paper">
              <span className="video-play" aria-hidden="true">
                <Icon name="play" size={26} />
              </span>
              <span className="video-badge mono">Walkthrough</span>
            </div>
          )}
          <figcaption className="video-cap mono">
            Your Finance OS build walkthrough.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
