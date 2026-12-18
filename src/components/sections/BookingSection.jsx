import { useEffect, useId, useRef, useState } from 'react';
import { MessageCircle, Mail, Instagram, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { charters, boats } from '../../data/catalog';
import { buildWhatsAppUrl, siteConfig } from '../../config/siteConfig';
import { useLang } from '../../context/LanguageContext';
import { FadeUp } from '../MotionHelpers';

export function BookingSection({ prefill }) {
  const { lang, t, pick } = useLang();
  const formId = useId();

  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    serviceType: 'fishing',
    packageOrBoat: charters[0].title.id,
    date: '',
    guests: '2',
    pickup: 'Banda Neira',
    notes: '',
    website: '', // honeypot
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedWaUrl, setSubmittedWaUrl] = useState('');

  const nameRef = useRef(null);
  const waRef = useRef(null);
  const dateRef = useRef(null);
  const guestsRef = useRef(null);
  const emailRef = useRef(null);

  // Apply prefill when user clicks "Check Availability" on a boat or charter
  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      serviceType: prefill.serviceType || prev.serviceType,
      packageOrBoat: prefill.packageOrBoat || prev.packageOrBoat,
    }));
  }, [prefill]);

  const validateField = (field, value) => {
    if (field === 'name' && !value.trim()) return t.booking.errors.name;
    if (field === 'whatsapp') {
      const digits = value.replace(/[^\d]/g, '');
      if (digits.length < 8) return t.booking.errors.whatsapp;
    }
    if (field === 'date' && !value) return t.booking.errors.date;
    if (field === 'guests' && (!value || Number(value) < 1)) return t.booking.errors.guests;
    if (field === 'email' && value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return t.booking.errors.email;
    }
    return '';
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => {
      const next = { ...prev, [field]: val };
      if (field === 'serviceType') {
        next.packageOrBoat = val === 'fishing' ? pick(charters[0].title) : boats[0].name;
      }
      return next;
    });
    // Clear error on input once resolved
    if (errors[field]) {
      const err = validateField(field, val);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (field) => (e) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, e.target.value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const buildBookingMessage = () => {
    const serviceLabel =
      form.serviceType === 'fishing'
        ? t.booking.fields.serviceOptions.fishing
        : t.booking.fields.serviceOptions.rental;

    if (lang === 'id') {
      return [
        `Halo ${siteConfig.brandName}, saya ingin booking via WhatsApp:`,
        `• Nama: ${form.name.trim()}`,
        `• No. WhatsApp: ${form.whatsapp.trim()}`,
        form.email.trim() ? `• Email: ${form.email.trim()}` : null,
        `• Layanan: ${serviceLabel}`,
        `• Paket/Kapal: ${form.packageOrBoat}`,
        `• Tanggal Trip: ${form.date}`,
        `• Jumlah Peserta: ${form.guests} orang`,
        `• Titik Jemput: ${form.pickup}`,
        form.notes.trim() ? `• Catatan: ${form.notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Hello ${siteConfig.brandName}, I would like to book via WhatsApp:`,
      `• Name: ${form.name.trim()}`,
      `• WhatsApp: ${form.whatsapp.trim()}`,
      form.email.trim() ? `• Email: ${form.email.trim()}` : null,
      `• Service: ${serviceLabel}`,
      `• Package/Boat: ${form.packageOrBoat}`,
      `• Preferred Date: ${form.date}`,
      `• Guests: ${form.guests}`,
      `• Pick-up Point: ${form.pickup}`,
      form.notes.trim() ? `• Notes: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Honeypot check
    if (form.website) return;

    const fieldsToCheck = ['name', 'whatsapp', 'email', 'date', 'guests'];
    const newErrors = {};
    fieldsToCheck.forEach((f) => {
      const err = validateField(f, form[f]);
      if (err) newErrors[f] = err;
    });

    setErrors(newErrors);
    setTouched({ name: true, whatsapp: true, email: true, date: true, guests: true });

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.name) nameRef.current?.focus();
      else if (newErrors.whatsapp) waRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.date) dateRef.current?.focus();
      else if (newErrors.guests) guestsRef.current?.focus();
      return;
    }

    const url = buildWhatsAppUrl(buildBookingMessage());
    setSubmittedWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const packageOptions =
    form.serviceType === 'fishing'
      ? charters.map((c) => pick(c.title))
      : boats.map((b) => b.name);

  const directWaUrl = buildWhatsAppUrl(
    lang === 'id'
      ? `Halo ${siteConfig.brandName}, saya ingin bertanya ketersediaan trip.`
      : `Hello ${siteConfig.brandName}, I would like to inquire about trip availability.`
  );

  return (
    <section id="booking" className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1F6FA5] mb-2">
            {t.booking.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3D5C]">
            {t.booking.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5B6B78]">
            {t.booking.subtitle}
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* WhatsApp Booking Form */}
          <FadeUp className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby={`${formId}-title`}
              className="rounded-[28px] bg-[#F7F9FB] border border-[#0B3D5C]/10 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <h3 id={`${formId}-title`} className="text-xl font-extrabold text-[#0B3D5C]">
                {t.booking.formTitle}
              </h3>

              {/* Honeypot field hidden from users and assistive tech */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`${formId}-website`}>Website</label>
                <input
                  id={`${formId}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange('website')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${formId}-name`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.name} <span className="text-[#F2A65A]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange('name')}
                    onBlur={handleBlur('name')}
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  />
                  {touched.name && errors.name && (
                    <p id={`${formId}-name-err`} className="mt-1 text-xs font-semibold text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${formId}-wa`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.whatsapp} <span className="text-[#F2A65A]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={waRef}
                    id={`${formId}-wa`}
                    name="whatsapp"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="+62 812..."
                    value={form.whatsapp}
                    onChange={handleChange('whatsapp')}
                    onBlur={handleBlur('whatsapp')}
                    aria-invalid={Boolean(touched.whatsapp && errors.whatsapp)}
                    aria-describedby={errors.whatsapp ? `${formId}-wa-err` : undefined}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  />
                  {touched.whatsapp && errors.whatsapp && (
                    <p id={`${formId}-wa-err`} className="mt-1 text-xs font-semibold text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.whatsapp}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${formId}-email`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.email}
                  </label>
                  <input
                    ref={emailRef}
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    autocorrect="off"
                    autocapitalize="none"
                    spellCheck={false}
                    value={form.email}
                    onChange={handleChange('email')}
                    onBlur={handleBlur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  />
                  {touched.email && errors.email && (
                    <p id={`${formId}-email-err`} className="mt-1 text-xs font-semibold text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${formId}-service`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.serviceType}
                  </label>
                  <select
                    id={`${formId}-service`}
                    name="serviceType"
                    value={form.serviceType}
                    onChange={handleChange('serviceType')}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  >
                    <option value="fishing">{t.booking.fields.serviceOptions.fishing}</option>
                    <option value="rental">{t.booking.fields.serviceOptions.rental}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label htmlFor={`${formId}-package`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.packageOrBoat}
                  </label>
                  <select
                    id={`${formId}-package`}
                    name="packageOrBoat"
                    value={form.packageOrBoat}
                    onChange={handleChange('packageOrBoat')}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  >
                    {packageOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={`${formId}-date`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.date} <span className="text-[#F2A65A]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={dateRef}
                    id={`${formId}-date`}
                    name="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={handleChange('date')}
                    onBlur={handleBlur('date')}
                    aria-invalid={Boolean(touched.date && errors.date)}
                    aria-describedby={errors.date ? `${formId}-date-err` : undefined}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  />
                  {touched.date && errors.date && (
                    <p id={`${formId}-date-err`} className="mt-1 text-xs font-semibold text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${formId}-guests`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                    {t.booking.fields.guests}
                  </label>
                  <input
                    ref={guestsRef}
                    id={`${formId}-guests`}
                    name="guests"
                    type="text"
                    inputMode="numeric"
                    required
                    value={form.guests}
                    onChange={handleChange('guests')}
                    onBlur={handleBlur('guests')}
                    aria-invalid={Boolean(touched.guests && errors.guests)}
                    className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${formId}-pickup`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                  {t.booking.fields.pickup}
                </label>
                <select
                  id={`${formId}-pickup`}
                  name="pickup"
                  value={form.pickup}
                  onChange={handleChange('pickup')}
                  className="w-full min-h-[48px] rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-2.5 text-[#0B3D5C]"
                >
                  <option value="Banda Neira">Banda Neira</option>
                  <option value="Ambon">Ambon</option>
                </select>
              </div>

              <div>
                <label htmlFor={`${formId}-notes`} className="block text-sm font-bold text-[#0B3D5C] mb-1.5">
                  {t.booking.fields.notes}
                </label>
                <textarea
                  id={`${formId}-notes`}
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange('notes')}
                  className="w-full rounded-2xl border border-[#0B3D5C]/20 bg-white px-4 py-3 text-[#0B3D5C]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-[#25D366]/25 hover:bg-[#20BD5A] transition-colors cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
                <span>{t.booking.submit}</span>
              </button>

              {submittedWaUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-[#D7E9F5] border border-[#1F6FA5]/25 p-5 space-y-3"
                >
                  <div className="flex items-center gap-2 font-extrabold text-[#0B3D5C]">
                    <CheckCircle2 className="h-5 w-5 text-[#1F6FA5]" aria-hidden="true" />
                    <span>{t.booking.successTitle}</span>
                  </div>
                  <p className="text-sm text-[#0B3D5C]/85">{t.booking.successDesc}</p>
                  <a
                    href={submittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B3D5C] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#1F6FA5] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>{t.booking.openWaAgain}</span>
                  </a>
                </div>
              )}
            </form>
          </FadeUp>

          {/* Contact Card */}
          <FadeUp delay={0.1} className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-[#0B3D5C] text-white p-6 sm:p-8 space-y-6 shadow-xl">
              <h3 className="text-xl font-extrabold">{t.booking.contactTitle}</h3>

              <ul className="space-y-4 text-sm text-[#D7E9F5]">
                <li className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">WhatsApp</p>
                    <p>{siteConfig.contact.whatsappDisplay}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#F2A65A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Email</p>
                    <p>{siteConfig.contact.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Instagram className="h-5 w-5 text-[#F2A65A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Instagram</p>
                    <p>{siteConfig.contact.instagram}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D7E9F5] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-bold text-white">Meeting Points</p>
                    <p>• Banda Neira: {pick(siteConfig.contact.meetingPoints.bandaNeira)}</p>
                    <p>• Ambon: {pick(siteConfig.contact.meetingPoints.ambon)}</p>
                  </div>
                </li>
              </ul>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B3D5C] hover:bg-[#D7E9F5] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>{t.booking.quickWa}</span>
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
