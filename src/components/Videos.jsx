import { useState } from 'react';
import DateBadge from './DateBadge.jsx';

const thumbUrl = id => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
const embedUrl = id => `https://www.youtube.com/embed/${id}?autoplay=1`;

export default function Videos({ videos }) {
  const [active, setActive] = useState(null);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {videos.map(video => {
          const isActive = active === video.id;
          const meta = video.data;
          return (
            <article
              key={video.id}
              className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white/50 dark:bg-slate-900/60 shadow-sm"
            >
              <div className="relative aspect-video bg-black">
                {isActive ? (
                  <iframe
                    src={embedUrl(meta.youtubeId)}
                    title={meta.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    className="group absolute inset-0 h-full w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    onClick={() => setActive(video.id)}
                    aria-label={`Play ${meta.title}`}
                  >
                    <img
                      src={thumbUrl(meta.youtubeId)}
                      alt={meta.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-200 group-hover:brightness-110"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black text-xl shadow-lg transition group-hover:scale-105">
                        ▶
                      </span>
                    </div>
                  </button>
                )}
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-semibold leading-tight">{meta.title}</h3>
                <DateBadge date={meta.date} title={meta.dateTitle} />
                {meta.description && <p className="text-sm opacity-80">{meta.description}</p>}
              </div>
            </article>
          );
        })}
      </div>
      {videos.length === 0 && (
        <p className="text-sm opacity-70">No videos yet. Add entries in <code>src/content/videos/</code>.</p>
      )}
    </div>
  );
}
