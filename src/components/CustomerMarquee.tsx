/* ============================================================================
 * CustomerMarquee — a single, continuous left→right ribbon of the client's
 * own brand photography, threaded between the audit sections. Pure CSS scroll
 * (the track is the image list twice over, so the loop is seamless); hover to
 * pause and look. Replaces the old expanding-gallery SectionBand.
 * ========================================================================== */

const CUSTOMER_IMAGES = [
  "customer-1.jpg",
  "customer-2.jpg",
  "customer-3.jpg",
  "customer-4.jpg",
  "customer-5.jpg",
  "customer-6.jpg",
  "customer-8.jpg",
  "customer-9.jpg",
  "customer-10.jpg",
];

export function CustomerMarquee({ delay = 0 }: { delay?: number }) {
  const base = import.meta.env.BASE_URL;
  const loop = [...CUSTOMER_IMAGES, ...CUSTOMER_IMAGES];
  return (
    <div className="cmq" aria-hidden="true">
      <div className="cmq-track" style={delay ? { animationDelay: `${delay}s` } : undefined}>
        {loop.map((src, i) => (
          <div className="cmq-card" key={i}>
            <img src={`${base}img/customers/${src}`} alt="" loading="lazy" draggable={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
