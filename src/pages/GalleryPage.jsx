import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { galleryItems } from '../data/catalog';
import { useLang } from '../context/LanguageContext';
import { AccessibleDialog } from '../components/AccessibleDialog';

export function GalleryPage() {
  const { t, pick } = useLang();
  const [selected, setSelected] = useState(null);

  return (
    <main className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
            {t.stories.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
            {t.stories.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6B78]">
            {t.stories.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer text-left"
            >
              <img
                src={item.image}
                alt={pick(item.caption)}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D5C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F2A65A] mb-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.location}
                </span>
                <p className="text-sm font-semibold">{pick(item.caption)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AccessibleDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        titleId="gallery-lightbox-title"
        closeLabel="Close"
        className="w-full max-w-3xl"
      >
        {selected && (
          <div>
            <img
              src={selected.image}
              alt={pick(selected.caption)}
              className="w-full max-h-[70dvh] object-cover"
            />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1F6FA5]">
                {selected.location}
              </p>
              <h1 id="gallery-lightbox-title" className="text-lg font-bold text-[#0B3D5C] mt-1">
                {pick(selected.caption)}
              </h1>
            </div>
          </div>
        )}
      </AccessibleDialog>
    </main>
  );
}
