import { useState } from 'react';
import { Calendar, Crosshair, MessageCircle } from 'lucide-react';
import { speciesList } from '../../data/catalog';
import { buildWhatsAppUrl, siteConfig } from '../../config/siteConfig';
import { useLang } from '../../context/LanguageContext';
import { AccessibleDialog } from '../AccessibleDialog';
import { FadeUp } from '../MotionHelpers';

export function FeaturedSpeciesSection() {
  const { lang, t, pick } = useLang();
  const [selectedSpecies, setSelectedSpecies] = useState(null);

  const waSpeciesMsg = selectedSpecies
    ? lang === 'id'
      ? `Halo ${siteConfig.brandName}, saya tertarik memancing target ${selectedSpecies.name}. Kapan waktu terbaik dan paket yang cocok?`
      : `Hello ${siteConfig.brandName}, I'm interested in targeting ${selectedSpecies.name}. Which charter package and dates do you recommend?`
    : '';

  return (
    <section className="bg-[#D7E9F5] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
            {t.species.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
            {t.species.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B78]">
            {t.species.subtitle}
          </p>
        </FadeUp>

        {/* 6 circular species items, horizontally scrollable on mobile */}
        <div className="flex lg:grid lg:grid-cols-6 gap-6 overflow-x-auto no-scrollbar pb-2 px-1 snap-x snap-mandatory">
          {speciesList.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => setSelectedSpecies(sp)}
              className="group shrink-0 w-36 lg:w-auto snap-center flex flex-col items-center text-center cursor-pointer focus-visible:outline-offset-4"
            >
              <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden border-4 border-white shadow-md group-hover:scale-105 group-hover:border-[#F2A65A] transition-all duration-300 bg-white">
                <img
                  src={sp.image}
                  alt={sp.name}
                  loading="lazy"
                  width="400"
                  height="400"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="mt-3 text-sm font-bold text-[#0B3D5C] group-hover:text-[#1F6FA5] transition-colors">
                {sp.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Native <dialog> Modal for Species Details */}
      <AccessibleDialog
        open={Boolean(selectedSpecies)}
        onClose={() => setSelectedSpecies(null)}
        titleId="species-dialog-title"
        closeLabel={t.species.close}
        className="w-full max-w-lg"
      >
        {selectedSpecies && (
          <div>
            <div className="h-56 w-full overflow-hidden bg-[#0B3D5C]">
              <img
                src={selectedSpecies.image}
                alt={selectedSpecies.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <h1 id="species-dialog-title" className="text-2xl font-extrabold text-[#0B3D5C]">
                {selectedSpecies.name}
              </h1>
              <p className="text-sm sm:text-base text-[#5B6B78] leading-relaxed">
                {pick(selectedSpecies.description)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#F7F9FB] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1F6FA5] mb-1">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>{t.species.bestSeason}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B3D5C]">
                    {pick(selectedSpecies.bestSeason)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F7F9FB] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1F6FA5] mb-1">
                    <Crosshair className="h-4 w-4" aria-hidden="true" />
                    <span>{t.species.techniques}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {selectedSpecies.techniques.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#D7E9F5] px-2.5 py-0.5 text-xs font-bold text-[#0B3D5C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(waSpeciesMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3D5C] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#1F6FA5] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>{t.species.bookTarget}</span>
              </a>
            </div>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
