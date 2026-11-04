const BASE = import.meta.env.BASE_URL;

/**
 * The engineered transition BETWEEN two data sections: a thin ruled eyebrow +
 * a row of the client's own imagery as an EXPANDING GALLERY (hover a card and
 * it grows while the others yield). Replaces the hard divider line with a
 * better-than-instant move from one section to the next.
 */
export function SectionBand({ eyebrow, images }: { eyebrow: string; images: string[] }) {
  return (
    <div className="band wrap" aria-hidden="true">
      <div className="band-rule">
        <span className="band-eyebrow mono">{eyebrow}</span>
      </div>
      <div className="band-gallery">
        {images.map((src, i) => (
          <figure className="band-card" key={i}>
            <img src={`${BASE}img/${src}`} alt="" loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </div>
  );
}
