import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, MessageCircle, Users } from 'lucide-react';
import { charters } from '../data/catalog';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useLang } from '../context/LanguageContext';

export function ChartersPage() {
  const { slug } = useParams();
  const { lang, t, pick } = useLang();

  if (slug) {
    const charter = charters.find((c) => c.slug === slug) || charters[0];
    const waMsg =
      lang === 'id'
        ? `Halo ${siteConfig.brandName}, saya ingin booking paket ${pick(charter.title)}.`
        : `Hello ${siteConfig.brandName}, I would like to book the ${pick(charter.title)} package.`;

    return (
      <main className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/charters"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F6FA5] hover:text-[#0B3D5C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.charters.viewAll}</span>
          </Link>

          <div className="rounded-[28px] overflow-hidden bg-white border border-[#0B3D5C]/10 shadow-lg">
            <div className="h-72 sm:h-96 w-full overflow-hidden">
              <img
                src={charter.image}
                alt={pick(charter.alt)}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D5C]">
                  {pick(charter.title)}
                </h1>
                <span className="rounded-full bg-[#D7E9F5] px-4 py-2 text-base font-extrabold text-[#0B3D5C]">
                  {t.charters.startingFrom} {charter.price}
                </span>
              </div>

              <p className="text-base text-[#5B6B78] leading-relaxed">
                {pick(charter.fullDesc)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F7F9FB] p-4 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#1F6FA5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-[#5B6B78]">{t.charters.duration}</p>
                    <p className="text-sm font-extrabold text-[#0B3D5C]">{pick(charter.duration)}</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F7F9FB] p-4 flex items-center gap-3">
                  <Users className="h-5 w-5 text-[#1F6FA5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-[#5B6B78]">{t.charters.capacity}</p>
                    <p className="text-sm font-extrabold text-[#0B3D5C]">{pick(charter.capacity)}</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-[#0B3D5C] mb-3">{t.charters.highlights}</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pick(charter.highlights).map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm font-semibold text-[#0B3D5C]">
                      <CheckCircle2 className="h-4 w-4 text-[#1F6FA5] shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <a
                  href={buildWhatsAppUrl(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-sm sm:text-base font-extrabold text-white shadow-lg hover:bg-[#20BD5A] transition-colors"
                >
                  <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
                  <span>{t.charters.bookNow}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
            {t.charters.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
            {t.charters.heading}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charters.map((charter) => (
            <Link
              key={charter.id}
              to={`/charters/${charter.slug}`}
              className="group flex flex-col rounded-[24px] bg-white border border-[#0B3D5C]/10 overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <div className="h-60 overflow-hidden">
                <img
                  src={charter.image}
                  alt={pick(charter.alt)}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0B3D5C]">{pick(charter.title)}</h2>
                  <p className="mt-2 text-sm text-[#5B6B78]">{pick(charter.shortDesc)}</p>
                </div>
                <div className="pt-3 border-t border-[#0B3D5C]/10 flex items-center justify-between text-xs font-bold text-[#1F6FA5]">
                  <span>{charter.price}</span>
                  <span>{t.charters.viewDetail} →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
