import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Compass } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../../config/siteConfig';
import { useLang } from '../../context/LanguageContext';

function AnimatedCounter({ target, suffix = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }
    let start = 0;
    const duration = 1100;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, shouldReduceMotion]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  const { t, pick } = useLang();
  const shouldReduceMotion = useReducedMotion();

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-14 lg:pt-10 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 relative z-10 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D7E9F5] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0B3D5C]">
              <Compass className="h-3.5 w-3.5 text-[#1F6FA5]" aria-hidden="true" />
              {t.hero.eyebrow}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0B3D5C] leading-[1.08]">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#5B6B78] leading-relaxed max-w-xl">
              {t.hero.subtext}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0B3D5C] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#0B3D5C]/20 hover:bg-[#1F6FA5] transition-all cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                <span>{t.hero.cta}</span>
              </button>

              <Link
                to="/charters"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B3D5C]/20 bg-white px-6 py-3.5 text-sm sm:text-base font-bold text-[#0B3D5C] hover:bg-[#D7E9F5]/50 transition-colors"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* 3 Stat Counters */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#0B3D5C]/10 max-w-lg">
              {siteConfig.stats.map((stat) => (
                <div key={stat.key}>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#0B3D5C] tracking-tight">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#5B6B78] mt-0.5">
                    {pick(stat.label)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative h-[360px] sm:h-[440px] lg:h-[540px] w-full rounded-[28px] overflow-hidden shadow-2xl shadow-[#0B3D5C]/15">
              <img
                src={siteConfig.images.hero}
                alt="Angler with bent fishing rod on a boat in the Banda Sea with tropical island backdrop"
                fetchpriority="high"
                width="1200"
                height="900"
                className="h-full w-full object-cover"
              />
              {/* Soft white gradient fade on the left for text readability */}
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#F7F9FB] via-[#F7F9FB]/55 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              {/* Floating glass badge */}
              <div className="absolute bottom-5 right-5 rounded-full bg-white/85 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-bold text-[#0B3D5C] shadow-md border border-white/60">
                <span className="inline-block h-2 w-2 rounded-full bg-[#F2A65A] mr-2" aria-hidden="true" />
                {t.hero.badge}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
