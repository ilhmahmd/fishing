/**
 * Central site configuration.
 * Rename `brandName`, update contact numbers, stats, prices, and image URLs in this single file.
 */
export const siteConfig = {
  brandName: 'Contoh',
  region: 'Banda Neira – Ambon, Maluku',

  contact: {
    // Placeholder WhatsApp number (international format without '+' or spaces)
    whatsappNumber: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890',
    email: 'hello@contohcharter.id',
    instagram: '@contohcharter',
    instagramUrl: 'https://instagram.com/contohcharter',
    meetingPoints: {
      ambon: {
        id: 'Pelabuhan Tulehu / Dermaga Ambon (Placeholder)',
        en: 'Tulehu Harbor / Ambon Pier (Placeholder)',
      },
      bandaNeira: {
        id: 'Dermaga Pelabuhan Banda Neira (Placeholder)',
        en: 'Banda Neira Harbor Pier (Placeholder)',
      },
    },
  },

  // Optional admin-editable announcement banner (set enabled: false to hide)
  announcement: {
    enabled: true,
    id: 'Info Cuaca (Placeholder): Gelombang Laut Banda dapat berubah sewaktu-waktu. Jadwal keberangkatan dikonfirmasi via WhatsApp sebelum trip.',
    en: 'Weather Notice (Placeholder): Banda Sea swell may vary seasonally. Departure schedules are confirmed via WhatsApp prior to your trip.',
  },

  // Editable placeholder stats for the Hero section
  stats: [
    {
      key: 'experience',
      value: 10,
      suffix: '+',
      label: { id: 'Tahun Pengalaman', en: 'Years of Experience' },
    },
    {
      key: 'anglers',
      value: 850,
      suffix: '+',
      label: { id: 'Pemancing Puas', en: 'Happy Anglers' },
    },
    {
      key: 'locations',
      value: 12,
      suffix: '+',
      label: { id: 'Spot Terbaik', en: 'Prime Locations' },
    },
  ],

  // Centralized stock photography (WebP format, sized for fast mobile loading)
  images: {
    hero: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&fm=webp&w=1200&q=75',
    aboutBoat: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&fm=webp&w=900&q=75',
    experienceUnderwater: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&fm=webp&w=1400&q=75',
    charters: {
      halfDay: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&fm=webp&w=900&q=75',
      fullDay: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&fm=webp&w=900&q=75',
      custom: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&fm=webp&w=900&q=75',
    },
    species: {
      tuna: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&fm=webp&w=400&q=75',
      dogtooth: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&fm=webp&w=400&q=75',
      gt: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&fm=webp&w=400&q=75',
      mahi: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&fm=webp&w=400&q=75',
      wahoo: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&fm=webp&w=400&q=75',
      snapper: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&fm=webp&w=400&q=75',
    },
    boats: {
      speedboat: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&fm=webp&w=900&q=75',
      fishingBoat: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&fm=webp&w=900&q=75',
      charterBoat: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&fm=webp&w=900&q=75',
    },
    destinations: {
      bandaNeira: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&fm=webp&w=900&q=75',
      pulauAy: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&fm=webp&w=900&q=75',
      pulauHatta: 'https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&fm=webp&w=900&q=75',
      pulauRun: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&fm=webp&w=900&q=75',
      ambon: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&fm=webp&w=900&q=75',
    },
    gallery: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&fm=webp&w=1000&q=75',
      'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&fm=webp&w=1000&q=75',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&fm=webp&w=1000&q=75',
      'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&fm=webp&w=1000&q=75',
      'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&fm=webp&w=1000&q=75',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&fm=webp&w=1000&q=75',
    ],
  },
};

/**
 * Generates a WhatsApp wa.me deep link with a pre-filled message.
 */
export function buildWhatsAppUrl(message) {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
