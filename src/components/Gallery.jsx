import { useEffect, useState } from 'react';



const buildThumbUrl = (cloudName, publicId, format) =>
  `https://res.cloudinary.com/${cloudName}/image/upload/c_fill,w_360,h_260,q_auto,f_auto/${publicId}.${format}`;

const buildFullUrl = (cloudName, publicId, format) =>
  `https://res.cloudinary.com/${cloudName}/image/upload/q_auto,f_auto,dpr_auto/${publicId}.${format}`;

const statusFor = (map, key, fallback) => (key in map ? map[key] : fallback);

export default function Gallery({ cloudName, collections }) {
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    collections.forEach(({ folder }) => {
      setLoading(prev => ({ ...prev, [folder]: true }));
      fetch(`https://res.cloudinary.com/${cloudName}/image/list/${folder}.json`, { signal: controller.signal })
        .then(res => {
          if (!res.ok) throw new Error(`Request failed (${res.status})`);
          return res.json();
        })
        .then(json => {
          const resources = Array.isArray(json.resources) ? json.resources : [];
          setImages(prev => ({ ...prev, [folder]: resources }));
          setError(prev => ({ ...prev, [folder]: undefined }));
        })
        .catch(err => {
          if (controller.signal.aborted) return;
          setError(prev => ({ ...prev, [folder]: err.message }));
        })
        .finally(() => {
          setLoading(prev => ({ ...prev, [folder]: false }));
        });
    });
    return () => {
      controller.abort();
    };
  }, [cloudName, collections]);

  useEffect(() => {
    const handleKey = e => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox(prev => {
          if (!prev) return prev;
          const list = images[prev.folder] || [];
          if (!list.length) return prev;
          const nextIndex = (prev.index + 1) % list.length;
          return { ...prev, index: nextIndex };
        });
      }
      if (e.key === 'ArrowLeft') {
        setLightbox(prev => {
          if (!prev) return prev;
          const list = images[prev.folder] || [];
          if (!list.length) return prev;
          const nextIndex = (prev.index - 1 + list.length) % list.length;
          return { ...prev, index: nextIndex };
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [images]);

  useEffect(() => {
    const original = document.body.style.overflow;
    if (lightbox) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = original;
    }
    return () => {
      document.body.style.overflow = original;
    };
  }, [lightbox]);

  return (
    <div className="space-y-12">
      {collections.map(({ title, folder, description }) => {
        const items = statusFor(images, folder, []);
        const isLoading = statusFor(loading, folder, false);
        const err = statusFor(error, folder, null);

        return (
          <section key={folder} className="space-y-3">
            <div>
              <h2 className="text-xl font-semibold">{title}</h2>
              {description && <p className="text-sm opacity-80">{description}</p>}
            </div>
            {isLoading && <p className="text-sm opacity-70">Loading {title.toLowerCase()}...</p>}
            {err && <p className="text-sm text-red-500">Could not load this collection: {err}</p>}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {items.map((item, idx) => {
                const thumb = buildThumbUrl(cloudName, item.public_id, item.format);
                const alt = item.context?.custom?.alt || item.public_id.split('/').pop();
                return (
                  <button
                    key={item.asset_id || item.public_id}
                    className="group relative block overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    onClick={() => setLightbox({ folder, index: idx })}
                  >
                    <img
                      src={thumb}
                      alt={alt}
                      loading="lazy"
                      className="h-48 w-full object-cover transition group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  </button>
                );
              })}
            </div>
            {!isLoading && !err && items.length === 0 && (
              <p className="text-sm opacity-70">No images found yet for this folder.</p>
            )}
          </section>
        );
      })}

      {lightbox && images[lightbox.folder] && images[lightbox.folder][lightbox.index] && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-full max-w-5xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute left-2 md:-left-16 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/90 text-black shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onClick={() =>
                setLightbox(prev => {
                  if (!prev) return prev;
                  const list = images[prev.folder] || [];
                  if (!list.length) return prev;
                  const nextIndex = (prev.index - 1 + list.length) % list.length;
                  return { ...prev, index: nextIndex };
                })
              }
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              className="absolute right-2 md:-right-16 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/90 text-black shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onClick={() =>
                setLightbox(prev => {
                  if (!prev) return prev;
                  const list = images[prev.folder] || [];
                  if (!list.length) return prev;
                  const nextIndex = (prev.index + 1) % list.length;
                  return { ...prev, index: nextIndex };
                })
              }
              aria-label="Next image"
            >
              ›
            </button>
            <button
              className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-white text-black shadow focus:outline-none focus:ring-2 focus:ring-indigo-500 z-10"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              ✕
            </button>
            {(() => {
              const item = images[lightbox.folder][lightbox.index];
              const alt =
                item.context?.custom?.alt || item.public_id.split('/').pop();
              const description =
                item.context?.custom?.description ||
                item.context?.custom?.caption ||
                alt;
              return (
                <div className="relative">
                  <img
                    src={buildFullUrl(cloudName, item.public_id, item.format)}
                    alt={alt}
                    className="max-h-[80vh] w-auto rounded-lg shadow-xl"
                  />
                  {description && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent p-4 rounded-b-lg">
                      <p className="text-sm text-white/90 drop-shadow">
                        {description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
