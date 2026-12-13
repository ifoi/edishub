import { useState } from 'react';
import Image from 'next/image';

export default function GalleryCarousel({ gallery }) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!Array.isArray(gallery) || gallery.length === 0) return null;
  const item = gallery[activeIndex % gallery.length];
  return (
    <section aria-label="Resource images">
      <div style={{ position: 'relative', aspectRatio: '4 / 3' }}>
        <Image src={item.mediaItemUrl} alt={item.altText || item.title || 'Resource screenshot'}
          fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'contain' }} />
      </div>
      {gallery.length > 1 && <div className="d-flex justify-content-between">
        <button type="button" aria-label="Previous image"
          onClick={() => setActiveIndex(current => (current + gallery.length - 1) % gallery.length)}>
          Previous
        </button>
        <button type="button" aria-label="Next image"
          onClick={() => setActiveIndex(current => (current + 1) % gallery.length)}>
          Next
        </button>
      </div>}
    </section>
  );
}
