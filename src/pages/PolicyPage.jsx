import { useLang } from '../context/LanguageContext';
import { siteConfig } from '../config/siteConfig';

export function PolicyPage({ type = 'privacy' }) {
  const { lang } = useLang();

  const isPrivacy = type === 'privacy';

  return (
    <main className="py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white border border-[#0B3D5C]/10 p-6 sm:p-10 shadow-sm space-y-5">
          <h1 className="text-3xl font-extrabold text-[#0B3D5C]">
            {isPrivacy
              ? lang === 'id'
                ? 'Kebijakan Privasi'
                : 'Privacy Policy'
              : lang === 'id'
                ? 'Kebijakan Pembatalan'
                : 'Cancellation Policy'}
          </h1>

          {isPrivacy ? (
            <div className="space-y-4 text-sm sm:text-base text-[#5B6B78] leading-relaxed">
              <p>
                {lang === 'id'
                  ? `${siteConfig.brandName} hanya menggunakan data yang Anda isikan pada formulir pemesanan (nama, nomor WhatsApp, email opsional, tanggal trip, dan catatan) untuk menyusun pesan WhatsApp ke tim kami.`
                  : `${siteConfig.brandName} only uses the details you enter in the booking form (name, WhatsApp number, optional email, trip date, and notes) to compose your WhatsApp message to our team.`}
              </p>
              <p>
                {lang === 'id'
                  ? 'Kami tidak menyimpan data Anda di database pihak ketiga melalui website ini karena seluruh proses booking dilakukan langsung melalui WhatsApp.'
                  : 'We do not store your personal details in a third-party database through this website, as all bookings are handled directly via WhatsApp.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm sm:text-base text-[#5B6B78] leading-relaxed">
              <p>
                {lang === 'id'
                  ? 'Reschedule atau pembatalan akibat cuaca ekstrem (gelombang tinggi Laut Banda) akan dikoordinasikan langsung melalui WhatsApp oleh kapten kami untuk mencari tanggal pengganti terbaik.'
                  : 'Rescheduling or cancellations due to severe sea conditions in the Banda Sea are coordinated directly via WhatsApp with our captain to arrange the best alternative date.'}
              </p>
              <p>
                {lang === 'id'
                  ? 'Ketentuan uang muka (DP) dan batas waktu pembatalan (placeholder) akan diinformasikan secara tertulis saat konfirmasi booking di WhatsApp.'
                  : 'Deposit terms and cancellation windows (placeholder) will be shared in writing when confirming your booking on WhatsApp.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
