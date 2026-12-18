import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useLang } from '../../context/LanguageContext';
import { FadeUp } from '../MotionHelpers';

export function ExperienceBannerSection() {
  const { t } = useLang();

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-6 lg:py-10 bg-[#F7F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="relative rounded-[28px] overflow-hidden bg-[#0B3D5C] text-white shadow-2xl shadow-[#0B3D5C]/20">
            <img
              src={siteConfig.images.experienceUnderwater}
              alt="Underwater ocean scene in the Banda Sea"
              loading="lazy"
              width="1400"
              height="700"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-16 sm:py-20 pb-24 max-w-3xl space-y-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F2A65A]">
                {t.experience.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {t.experience.heading}
              </h2>
              <p className="text-base sm:text-lg text-[#D7E9F5] leading-relaxed">
                {t.experience.body}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#0B3D5C] shadow-lg hover:bg-[#D7E9F5] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                  <span>{t.experience.cta}</span>
                </button>
              </div>
            </div>

            {/* Wavy bottom edge */}
            <svg
              viewBox="0 0 1440 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="relative z-10 w-full h-10 sm:h-14 block -mt-10"
            >
              <path
                d="M0 36C240 72 480 72 720 36C960 0 1200 0 1440 36V72H0V36Z"
                fill="#F7F9FB"
              />
            </svg>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
