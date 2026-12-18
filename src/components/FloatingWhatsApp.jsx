import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useLang } from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const { lang, t } = useLang();

  const defaultMsg =
    lang === 'id'
      ? `Halo ${siteConfig.brandName}, saya ingin bertanya dan booking trip memancing / sewa kapal di Banda Neira – Ambon.`
      : `Hello ${siteConfig.brandName}, I would like to inquire and book a fishing trip / boat rental in Banda Neira – Ambon.`;

  return (
    <a
      href={buildWhatsAppUrl(defaultMsg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWa}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-[#0B3D5C]/20 hover:bg-[#20BD5A] hover:scale-105 transition-all"
    >
      <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
      <span className="hidden sm:inline">{t.floatingWa}</span>
    </a>
  );
}
