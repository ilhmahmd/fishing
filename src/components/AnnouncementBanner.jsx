import { useState } from 'react';
import { Info, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLang } from '../context/LanguageContext';

export function AnnouncementBanner() {
  const { lang } = useLang();
  const [dismissed, setDismissed] = useState(false);

  if (!siteConfig.announcement.enabled || dismissed) return null;

  const text = siteConfig.announcement[lang] || siteConfig.announcement.id;

  return (
    <div className="bg-[#0B3D5C] text-white text-xs sm:text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 mx-auto text-center">
          <Info className="h-4 w-4 text-[#F2A65A] shrink-0" aria-hidden="true" />
          <p className="leading-snug">{text}</p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="p-1 rounded-full hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
