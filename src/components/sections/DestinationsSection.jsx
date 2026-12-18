import { Compass, MapPin, AlertCircle } from 'lucide-react';
import { destinations } from '../../data/catalog';
import { useLang } from '../../context/LanguageContext';
import { FadeUp } from '../MotionHelpers';

export function DestinationsSection() {
  const { t, pick } = useLang();

  return (
    <section className="py-14 lg:py-20 bg-[#F7F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
            {t.destinations.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
            {t.destinations.heading}
          </h2>
        </FadeUp>

        {/* Bento grid: 2 large + 3 smaller on desktop, 1 column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {destinations.map((dest, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <FadeUp key={dest.id} delay={idx * 0.06} className={spanClass}>
                <article className="group relative h-72 sm:h-80 rounded-[24px] overflow-hidden shadow-md">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    loading="lazy"
                    width="900"
                    height="650"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D5C]/90 via-[#0B3D5C]/35 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-extrabold inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#F2A65A]" aria-hidden="true" />
                        {dest.name}
                      </h3>
                      <span className="rounded-full bg-white/20 backdrop-blur px-3 py-1 text-[11px] font-bold">
                        {pick(dest.trips)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D7E9F5] leading-relaxed">
                      {pick(dest.description)}
                    </p>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>

        {/* Route Guide Ambon <-> Banda Neira */}
        <FadeUp delay={0.15} className="mt-8">
          <div className="rounded-[24px] bg-[#D7E9F5]/75 border border-[#1F6FA5]/20 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B3D5C]">
                <Compass className="h-5 w-5 text-[#1F6FA5]" aria-hidden="true" />
                <span>{t.destinations.routeTitle}</span>
              </div>
              <p className="text-sm text-[#0B3D5C]/85 leading-relaxed">
                {t.destinations.routeDesc}
              </p>
            </div>
            <div className="inline-flex items-start gap-2 rounded-2xl bg-white/85 px-4 py-3 text-xs font-semibold text-[#5B6B78] shrink-0 max-w-xs">
              <AlertCircle className="h-4 w-4 text-[#F2A65A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.destinations.routeNote}</span>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
