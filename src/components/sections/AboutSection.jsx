import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useLang } from '../../context/LanguageContext';
import { FadeUp } from '../MotionHelpers';

export function AboutSection() {
  const { t } = useLang();

  return (
    <section className="py-14 lg:py-20 bg-[#F7F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left text */}
          <FadeUp className="lg:col-span-6 space-y-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5]">
              {t.about.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C] leading-tight">
              {t.about.heading}
            </h2>
            <p className="text-base text-[#5B6B78] leading-relaxed">
              {t.about.body}
            </p>

            <ul className="space-y-3 pt-1">
              {t.about.checklist.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#0B3D5C]">
                  <CheckCircle2 className="h-5 w-5 text-[#1F6FA5] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B3D5C] px-6 py-3 text-sm font-bold text-[#0B3D5C] hover:bg-[#0B3D5C] hover:text-white transition-colors"
              >
                <span>{t.about.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeUp>

          {/* Right boat photo with floating glass badge */}
          <FadeUp delay={0.1} className="lg:col-span-6">
            <div className="relative h-[360px] sm:h-[430px] rounded-[28px] overflow-hidden shadow-xl shadow-[#0B3D5C]/10">
              <img
                src={siteConfig.images.aboutBoat}
                alt="Fishing boat cruising between Banda Neira and Ambon"
                loading="lazy"
                width="900"
                height="700"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 rounded-full bg-white/85 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B3D5C] shadow-lg border border-white/60">
                {t.about.badge}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
