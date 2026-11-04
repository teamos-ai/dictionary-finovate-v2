import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/**
 * The bottom "Next step" band.
 *
 * Video: drop a file into public/walkthrough.mp4 and it plays here automatically.
 * On mount we HEAD-probe that URL; a real <video controls> renders only when the
 * file is actually served as video/* (so a missing file in dev — where Vite falls
 * back to index.html — doesn't show a broken player). Until the file exists the
 * client sees a tasteful, on-brand placeholder, never a developer instruction.
 */
const VIDEO_SRC = `${import.meta.env.BASE_URL}walkthrough.mp4`;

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
            A two-minute walkthrough of exactly how your Finance OS ecosystem comes together —
            then the fastest way to get it live.
          </p>
          <div className="cta-actions">
            <a className="btn btn-primary" href="#start">
              <Icon name="check" size={16} /> Approve the build
            </a>
            <a className="btn" href="#start">
              <Icon name="calendar" size={16} /> Book the build call
            </a>
            <a className="btn btn-ghost" href="#start">
              <Icon name="external" size={15} /> View the audit invoice
            </a>
          </div>
          <p className="cta-fine mono">
            Read-only audit · GoHighLevel location TZ9G7ow6YsTPOzkmvpE3 · nothing is written back.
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
            Your 2-minute Finance OS build walkthrough.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
