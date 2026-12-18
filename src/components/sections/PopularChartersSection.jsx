import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Users } from 'lucide-react';
import { charters } from '../../data/catalog';
import { useLang } from '../../context/LanguageContext';
import { FadeUp } from '../MotionHelpers';

export function PopularChartersSection() {
  const { t, pick } = useLang();

  return (
    <section className="py-14 lg:py-20 bg-[#F7F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
              {t.charters.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
              {t.charters.heading}
            </h2>
          </div>
          <Link
            to="/charters"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1F6FA5] hover:text-[#0B3D5C] transition-colors"
          >
            <span>{t.charters.viewAll}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charters.map((charter, idx) => (
            <FadeUp key={charter.id} delay={idx * 0.08}>
              <Link
                to={`/charters/${charter.slug}`}
                className="group flex flex-col h-full rounded-[24px] bg-white border border-[#0B3D5C]/8 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#0B3D5C]/10 transition-all duration-300"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={charter.image}
                    alt={pick(charter.alt)}
                    loading="lazy"
                    width="900"
                    height="600"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3.5 py-1 text-xs font-bold text-[#0B3D5C] shadow-sm">
                    {charter.price}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0B3D5C] group-hover:text-[#1F6FA5] transition-colors">
                      {pick(charter.title)}
                    </h3>
                    <p className="mt-2 text-sm text-[#5B6B78] leading-relaxed">
                      {pick(charter.shortDesc)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0B3D5C]/8 flex items-center justify-between text-xs font-semibold text-[#5B6B78]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#1F6FA5]" aria-hidden="true" />
                      {pick(charter.duration)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#1F6FA5]" aria-hidden="true" />
                      {pick(charter.capacity)}
                    </span>
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
