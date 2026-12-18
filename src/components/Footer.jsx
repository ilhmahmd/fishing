import { Link } from 'react-router-dom';
import { Anchor, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useLang } from '../context/LanguageContext';

export function Footer() {
  const { lang, t } = useLang();

  const waUrl = buildWhatsAppUrl(
    lang === 'id'
      ? `Halo ${siteConfig.brandName}, saya ingin info jadwal charter.`
      : `Hello ${siteConfig.brandName}, I would like charter schedule info.`
  );

  return (
    <footer className="bg-[#0B3D5C] text-white pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 font-extrabold text-xl tracking-tight">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B3D5C]">
                <Anchor className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{siteConfig.brandName}</span>
            </Link>
            <p className="text-sm text-[#D7E9F5]/85 leading-relaxed">{t.footer.tagline}</p>
            <p className="text-xs font-medium text-[#F2A65A]">{t.footer.whatsappOnlyNote}</p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D7E9F5]/70 mb-4">
              {t.footer.quickLinks}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D7E9F5]">
              <li><Link to="/charters" className="hover:text-white transition-colors">{t.nav.charters}</Link></li>
              <li><Link to="/boats" className="hover:text-white transition-colors">{t.nav.boats}</Link></li>
              <li><Link to="/destinations" className="hover:text-white transition-colors">{t.nav.destinations}</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">{t.nav.gallery}</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D7E9F5]/70 mb-4">
              {t.nav.contact}
            </h2>
            <ul className="space-y-3 text-sm text-[#D7E9F5]">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>{siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#F2A65A]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#F2A65A]" aria-hidden="true" />
                  <span>{siteConfig.contact.instagram}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs text-[#D7E9F5]/80">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#D7E9F5]" aria-hidden="true" />
                <span>{siteConfig.region}</span>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D7E9F5]/70 mb-4">
              {t.footer.policies}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D7E9F5]">
              <li>
                <Link to="/cancellation-policy" className="hover:text-white transition-colors">
                  {t.footer.cancellation}
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D7E9F5]/70">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. {t.footer.rights}
          </p>
          <p>{siteConfig.region}</p>
        </div>
      </div>
    </footer>
  );
}
