import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { galleryItems } from '../../data/catalog';
import { useLang } from '../../context/LanguageContext';
import { AccessibleDialog } from '../AccessibleDialog';
import { FadeUp } from '../MotionHelpers';

export function RealStoriesSection() {
  const { t, pick } = useLang();
  const trackRef = useRef(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  const featured = galleryItems.filter((item) => item.featured).slice(0, 4);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.75;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section className="py-14 lg:py-20 bg-[#F7F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
              {t.stories.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
              {t.stories.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5B6B78]">
              {t.stories.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#0B3D5C]/15 text-[#0B3D5C] shadow-sm hover:bg-[#D7E9F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next photo"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#0B3D5C]/15 text-[#0B3D5C] shadow-sm hover:bg-[#D7E9F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <Link
              to="/gallery"
              className="hidden sm:inline-flex items-center gap-1.5 ml-2 text-sm font-bold text-[#1F6FA5] hover:text-[#0B3D5C]"
            >
              <span>{t.stories.viewGallery}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeUp>

        {/* Swipeable Carousel */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {featured.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative shrink-0 w-[82%] sm:w-[46%] lg:w-[31%] aspect-[4/3] rounded-[24px] overflow-hidden snap-start shadow-md hover:shadow-xl transition-all cursor-pointer text-left"
            >
              <img
                src={item.image}
                alt={pick(item.caption)}
                loading="lazy"
                width="1000"
                height="750"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D5C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F2A65A] mb-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.location}
                </span>
                <p className="text-sm font-semibold leading-snug">{pick(item.caption)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <AccessibleDialog
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        titleId="lightbox-title"
        closeLabel="Close lightbox"
        className="w-full max-w-3xl"
      >
        {lightboxItem && (
          <div className="bg-white">
            <img
              src={lightboxItem.image}
              alt={pick(lightboxItem.caption)}
              className="w-full max-h-[70dvh] object-cover"
            />
            <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1F6FA5]">
                  {lightboxItem.location}
                </p>
                <h1 id="lightbox-title" className="text-base sm:text-lg font-bold text-[#0B3D5C] mt-0.5">
                  {pick(lightboxItem.caption)}
                </h1>
              </div>
            </div>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
