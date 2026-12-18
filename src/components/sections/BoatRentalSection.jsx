import { Users, Check, MessageCircle, CalendarCheck } from 'lucide-react';
import { boats } from '../../data/catalog';
import { buildWhatsAppUrl, siteConfig } from '../../config/siteConfig';
import { useLang } from '../../context/LanguageContext';
import { FadeUp } from '../MotionHelpers';

export function BoatRentalSection({ onSelectBoat }) {
  const { lang, t, pick } = useLang();

  const handleCheckAvailability = (boat) => {
    onSelectBoat?.(boat);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="boats" className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
            {t.boats.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
            {t.boats.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5B6B78]">
            {t.boats.subtitle}
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {boats.map((boat, idx) => {
            const waMsg =
              lang === 'id'
                ? `Halo ${siteConfig.brandName}, saya ingin cek ketersediaan kapal ${boat.name}.`
                : `Hello ${siteConfig.brandName}, I would like to check availability for ${boat.name}.`;

            return (
              <FadeUp key={boat.id} delay={idx * 0.08}>
                <article className="flex flex-col h-full rounded-[24px] bg-[#F7F9FB] border border-[#0B3D5C]/10 overflow-hidden shadow-sm hover:shadow-xl transition-all">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={boat.image}
                      alt={pick(boat.alt)}
                      loading="lazy"
                      width="900"
                      height="600"
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#0B3D5C]/85 backdrop-blur px-3 py-1 text-xs font-bold text-white">
                      {pick(boat.type)}
                    </span>
                    <span className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold text-[#0B3D5C] inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-[#1F6FA5]" aria-hidden="true" />
                      {pick(boat.capacity)}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B3D5C]">{boat.name}</h3>
                      <p className="mt-2 text-sm text-[#5B6B78] leading-relaxed">
                        {pick(boat.description)}
                      </p>

                      <div className="mt-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#1F6FA5] mb-2">
                          {t.boats.facilities}
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {boat.facilities.map((fac) => (
                            <li
                              key={fac}
                              className="inline-flex items-center gap-1 rounded-full bg-white border border-[#0B3D5C]/10 px-2.5 py-1 text-xs font-semibold text-[#0B3D5C]"
                            >
                              <Check className="h-3 w-3 text-[#1F6FA5]" aria-hidden="true" />
                              {fac}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#0B3D5C]/10 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-semibold text-[#5B6B78]">{t.boats.startingFrom}</span>
                        <span className="text-lg font-extrabold text-[#0B3D5C]">{boat.startingPrice}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCheckAvailability(boat)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B3D5C] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#1F6FA5] transition-colors cursor-pointer"
                        >
                          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                          <span>{t.boats.checkAvailability}</span>
                        </button>
                        <a
                          href={buildWhatsAppUrl(waMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.boats.directWa} - ${boat.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#20BD5A] transition-colors shrink-0"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
