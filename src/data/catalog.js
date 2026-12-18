import { siteConfig } from '../config/siteConfig';

export const charters = [
  {
    id: 'half-day',
    slug: 'half-day-charter',
    title: {
      id: 'Half Day Charter',
      en: 'Half Day Charter',
    },
    shortDesc: {
      id: 'Cocok untuk petualangan singkat bersama keluarga atau teman.',
      en: 'Perfect for a quick adventure with family or friends.',
    },
    fullDesc: {
      id: 'Trip memancing setengah hari (±4–5 jam) di sekitar perairan Banda Neira atau Teluk Ambon. Ideal bagi pemula, keluarga, maupun pemancing yang ingin merasakan sensasi strike tanpa harus berlayar seharian.',
      en: 'A half-day fishing trip (~4–5 hours) around Banda Neira waters or Ambon Bay. Ideal for beginners, families, and anglers looking for exciting action without a full day at sea.',
    },
    duration: { id: '4–5 Jam (Placeholder)', en: '4–5 Hours (Placeholder)' },
    capacity: { id: 'Maks. 4–6 Orang', en: 'Max 4–6 Guests' },
    price: 'Rp X.XXX.XXX',
    image: siteConfig.images.charters.halfDay,
    alt: {
      id: 'Pemancing memegang joran di kapal saat matahari pagi di Laut Banda',
      en: 'Angler holding a fishing rod aboard a boat in the Banda Sea',
    },
    highlights: {
      id: ['Trolling & light jigging di karang dangkal', 'Peralatan pancing & umpan dasar tersedia', 'Air mineral & buah segar', 'Kapten lokal berpengalaman'],
      en: ['Trolling & light jigging near reefs', 'Basic tackle & bait provided', 'Mineral water & fresh fruit', 'Experienced local captain'],
    },
  },
  {
    id: 'full-day',
    slug: 'full-day-charter',
    title: {
      id: 'Full Day Charter',
      en: 'Full Day Charter',
    },
    shortDesc: {
      id: 'Lebih banyak waktu, lebih banyak spot, lebih banyak kenangan.',
      en: 'More time, more fishing, more memories.',
    },
    fullDesc: {
      id: 'Eksplorasi seharian penuh (±8–10 jam) menuju drop-off Laut Banda untuk menargetkan spesies pelagis besar seperti Yellowfin Tuna, Dogtooth Tuna, dan Giant Trevally.',
      en: 'A full-day offshore expedition (~8–10 hours) to Banda Sea drop-offs targeting trophy pelagics including Yellowfin Tuna, Dogtooth Tuna, and Giant Trevally.',
    },
    duration: { id: '8–10 Jam (Placeholder)', en: '8–10 Hours (Placeholder)' },
    capacity: { id: 'Maks. 6 Orang', en: 'Max 6 Guests' },
    price: 'Rp X.XXX.XXX',
    image: siteConfig.images.charters.fullDay,
    alt: {
      id: 'Kapal charter melaju di perairan biru jernih Maluku',
      en: 'Charter boat cruising across clear blue Maluku waters',
    },
    highlights: {
      id: ['Jigging, popping & deep trolling di spot utama', 'Makan siang di atas kapal & cool box es', 'GPS fishfinder & perlengkapan keselamatan lengkap', 'Dokumentasi foto hasil tangkapan'],
      en: ['Jigging, popping & deep trolling at prime spots', 'Onboard lunch & iced cool box', 'GPS fishfinder & full safety gear', 'Catch photo documentation'],
    },
  },
  {
    id: 'custom',
    slug: 'custom-charter',
    title: {
      id: 'Custom Charter',
      en: 'Custom Charter',
    },
    shortDesc: {
      id: 'Trip khusus sesuai kebutuhan pemancing serius dan rombongan.',
      en: 'Tailored trips for serious anglers and groups.',
    },
    fullDesc: {
      id: 'Rancang rute, durasi, hingga kombinasi island-hopping dan deep sea fishing antara Ambon, Pulau Run, Pulau Ay, Pulau Hatta, dan Banda Neira sesuai jadwal grup Anda.',
      en: 'Customize your route, duration, and combination of island-hopping and deep sea fishing across Ambon, Pulau Run, Pulau Ay, Pulau Hatta, and Banda Neira.',
    },
    duration: { id: 'Multi-Hari / Fleksibel', en: 'Multi-Day / Flexible' },
    capacity: { id: 'Hingga 10+ Orang', en: 'Up to 10+ Guests' },
    price: 'Rp X.XXX.XXX',
    image: siteConfig.images.charters.custom,
    alt: {
      id: 'Laut dalam Banda saat senja dengan kapal ekspedisi memancing',
      en: 'Deep Banda Sea at dusk with an expedition fishing boat',
    },
    highlights: {
      id: ['Rute ekspedisi Ambon ↔ Banda Neira', 'Bisa kombinasi snorkeling & island hopping', 'Kapal & kru dedikasi penuh selama trip', 'Konsultasi target ikan langsung dengan kapten'],
      en: ['Ambon ↔ Banda Neira expedition routes', 'Optional snorkeling & island-hopping mix', 'Dedicated boat & crew for your group', 'Direct target-species briefing with the captain'],
    },
  },
];

export const speciesList = [
  {
    id: 'tuna',
    name: 'Yellowfin Tuna',
    image: siteConfig.images.species.tuna,
    bestSeason: {
      id: 'Placeholder: April – Oktober & November – Desember',
      en: 'Placeholder: April – October & November – December',
    },
    techniques: ['Trolling', 'Jigging', 'Popping'],
    description: {
      id: 'Perenang cepat Laut Banda dengan tarikan bertenaga di perairan dalam sekitar drop-off pulau vulkanik.',
      en: 'Fast-running pelagic of the Banda Sea, delivering powerful runs along deep volcanic island drop-offs.',
    },
  },
  {
    id: 'dogtooth',
    name: 'Dogtooth Tuna',
    image: siteConfig.images.species.dogtooth,
    bestSeason: {
      id: 'Placeholder: Mei – Oktober (Musim Timur)',
      en: 'Placeholder: May – October (East Monsoon)',
    },
    techniques: ['Jigging', 'Trolling'],
    description: {
      id: 'Predator karang dalam yang terkenal dengan gigitan tajam dan perlawanan ekstrem di kedalaman.',
      en: 'Fierce deep-reef predator famed for razor-sharp strikes and relentless runs near underwater pinnacles.',
    },
  },
  {
    id: 'gt',
    name: 'Giant Trevally',
    image: siteConfig.images.species.gt,
    bestSeason: {
      id: 'Placeholder: Sepanjang tahun (terbaik saat arus pasang)',
      en: 'Placeholder: Year-round (best on moving tides)',
    },
    techniques: ['Popping', 'Jigging'],
    description: {
      id: 'Primadona teknik topwater popping di sekitar tanjung berbatu Pulau Hatta, Ay, dan Run.',
      en: 'The ultimate topwater popping target around rocky headlands of Pulau Hatta, Ay, and Run.',
    },
  },
  {
    id: 'mahi',
    name: 'Mahi Mahi',
    image: siteConfig.images.species.mahi,
    bestSeason: {
      id: 'Placeholder: Maret – November',
      en: 'Placeholder: March – November',
    },
    techniques: ['Trolling', 'Casting'],
    description: {
      id: 'Ikan pelagis berwarna cerah yang akrobatik saat menyambar umpan di permukaan laut terbuka.',
      en: 'Vibrant, acrobatic open-water pelagic known for spectacular leaps when hooked on surface lures.',
    },
  },
  {
    id: 'wahoo',
    name: 'Wahoo',
    image: siteConfig.images.species.wahoo,
    bestSeason: {
      id: 'Placeholder: April – September',
      en: 'Placeholder: April – September',
    },
    techniques: ['Trolling'],
    description: {
      id: 'Salah satu ikan tercepat di laut terbuka; target favorit trolling kecepatan tinggi.',
      en: 'One of the fastest fish in the ocean, prized by high-speed trolling enthusiasts.',
    },
  },
  {
    id: 'snapper',
    name: 'Red Snapper / Grouper',
    image: siteConfig.images.species.snapper,
    bestSeason: {
      id: 'Placeholder: Sepanjang tahun',
      en: 'Placeholder: Year-round',
    },
    techniques: ['Jigging', 'Bottom Fishing'],
    description: {
      id: 'Target favorit di struktur karang dalam dengan hasil tangkapan yang lezat untuk disantap.',
      en: 'Reef-dwelling favorites around deep structures, rewarding anglers with great table fare.',
    },
  },
];

export const boats = [
  {
    id: 'speedboat-neira',
    slug: 'neira-fast-runner',
    name: 'Neira Fast Runner (Placeholder)',
    type: { id: 'Speedboat', en: 'Speedboat' },
    capacity: { id: '6 Orang', en: '6 Guests' },
    startingPrice: 'Rp X.XXX.XXX / hari',
    image: siteConfig.images.boats.speedboat,
    alt: {
      id: 'Speedboat putih melaju di laut Maluku yang tenang',
      en: 'White speedboat cruising across calm Maluku waters',
    },
    facilities: ['Fishing Gear', 'Cool Box', 'Life Jackets', 'GPS / Fishfinder'],
    description: {
      id: 'Speedboat lincah untuk berpindah antar spot popping dan jigging di Banda Neira, Pulau Ay, dan Pulau Hatta dengan cepat.',
      en: 'Agile speedboat built for quick hops between popping and jigging spots around Banda Neira, Pulau Ay, and Pulau Hatta.',
    },
  },
  {
    id: 'fishing-boat-banda',
    slug: 'banda-deep-fisher',
    name: 'Banda Deep Fisher (Placeholder)',
    type: { id: 'Fishing Boat', en: 'Fishing Boat' },
    capacity: { id: '8 Orang', en: '8 Guests' },
    startingPrice: 'Rp X.XXX.XXX / trip',
    image: siteConfig.images.boats.fishingBoat,
    alt: {
      id: 'Kapal pancing laut dalam dilengkapi dudukan joran',
      en: 'Deep sea fishing boat equipped with rod holders',
    },
    facilities: ['Fishing Gear', 'Cool Box', 'Life Jackets', 'GPS', 'Toilet'],
    description: {
      id: 'Kapal pancing stabil dengan dek luas, rod holder lengkap, dan kabin teduh untuk trip seharian penuh.',
      en: 'Stable fishing vessel with a spacious casting deck, full rod holders, and shaded cabin for full-day charters.',
    },
  },
  {
    id: 'charter-boat-maluku',
    slug: 'maluku-explorer-charter',
    name: 'Maluku Explorer (Placeholder)',
    type: { id: 'Charter Boat', en: 'Charter Boat' },
    capacity: { id: '12 Orang', en: '12 Guests' },
    startingPrice: 'Rp X.XXX.XXX / hari',
    image: siteConfig.images.boats.charterBoat,
    alt: {
      id: 'Kapal charter besar untuk rombongan dan ekspedisi antar pulau',
      en: 'Spacious charter boat for group trips and island expeditions',
    },
    facilities: ['Fishing Gear', 'Cool Box', 'Life Jackets', 'GPS', 'Toilet'],
    description: {
      id: 'Kapal charter berkapasitas besar untuk rombongan, keluarga, maupun rute ekspedisi Ambon ↔ Banda Neira.',
      en: 'Spacious charter boat designed for groups, families, and multi-stop Ambon ↔ Banda Neira expeditions.',
    },
  },
];

export const destinations = [
  {
    id: 'banda-neira',
    name: 'Banda Neira',
    image: siteConfig.images.destinations.bandaNeira,
    description: {
      id: 'Jantung Kepulauan Banda dengan palung laut dalam tepat di lepas pantai, panorama Gunung Api Banda, dan sejarah rempah.',
      en: 'The heart of the Banda Islands featuring deep ocean trenches right offshore, Banda Api volcano views, and rich spice history.',
    },
    trips: { id: 'Half Day, Full Day, Custom', en: 'Half Day, Full Day, Custom' },
  },
  {
    id: 'pulau-ay',
    name: 'Pulau Ay',
    image: siteConfig.images.destinations.pulauAy,
    description: {
      id: 'Dinding karang terjal dan perairan jernih di sebelah barat Banda Neira, spot unggulan untuk Dogtooth Tuna & GT.',
      en: 'Steep coral walls and crystal-clear waters west of Banda Neira, prime territory for Dogtooth Tuna & GT.',
    },
    trips: { id: 'Full Day, Boat Rental', en: 'Full Day, Boat Rental' },
  },
  {
    id: 'pulau-hatta',
    name: 'Pulau Hatta',
    image: siteConfig.images.destinations.pulauHatta,
    description: {
      id: 'Pulau karang di sisi timur dengan arus jernih tempat berkumpulnya Yellowfin Tuna dan spesies pelagis besar.',
      en: 'Eastern coral island swept by clean currents where Yellowfin Tuna and big pelagics patrol.',
    },
    trips: { id: 'Full Day, Custom', en: 'Full Day, Custom' },
  },
  {
    id: 'pulau-run',
    name: 'Pulau Run',
    image: siteConfig.images.destinations.pulauRun,
    description: {
      id: 'Pulau bersejarah di barat Banda dengan struktur bawah laut alami yang jarang tersentuh untuk jigging dan popping.',
      en: 'Historic westernmost Banda island with untouched underwater structures ideal for jigging and popping.',
    },
    trips: { id: 'Full Day, Custom', en: 'Full Day, Custom' },
  },
  {
    id: 'ambon',
    name: 'Ambon',
    image: siteConfig.images.destinations.ambon,
    description: {
      id: 'Gerbang utama Maluku dengan akses langsung ke Laut Banda selatan, spot teluk yang tenang, dan fasilitas dermaga lengkap.',
      en: 'Maluku’s main gateway offering direct access to the southern Banda Sea, calm bay spots, and full harbor facilities.',
    },
    trips: { id: 'Half Day, Full Day, Boat Rental', en: 'Half Day, Full Day, Boat Rental' },
  },
];

export const galleryItems = [
  {
    id: 'g1',
    image: siteConfig.images.gallery[0],
    caption: {
      id: 'Aksi tarikan Tuna di perairan Banda Neira',
      en: 'Tuna strike action off Banda Neira',
    },
    location: 'Banda Neira',
    featured: true,
  },
  {
    id: 'g2',
    image: siteConfig.images.gallery[1],
    caption: {
      id: 'Joran siap tempur menanti matahari terbit',
      en: 'Rods rigged and ready at sunrise',
    },
    location: 'Pulau Hatta',
    featured: true,
  },
  {
    id: 'g3',
    image: siteConfig.images.gallery[2],
    caption: {
      id: 'Laut biru tenang menuju spot popping Pulau Ay',
      en: 'Calm blue crossing toward Pulau Ay popping grounds',
    },
    location: 'Pulau Ay',
    featured: true,
  },
  {
    id: 'g4',
    image: siteConfig.images.gallery[3],
    caption: {
      id: 'Panorama pulau vulkanik Banda saat trip sore',
      en: 'Volcanic Banda island backdrop during an afternoon trip',
    },
    location: 'Banda Neira',
    featured: true,
  },
  {
    id: 'g5',
    image: siteConfig.images.gallery[4],
    caption: {
      id: 'Armada kapal siap berangkat dari dermaga',
      en: 'Charter boat ready for departure from the pier',
    },
    location: 'Ambon',
    featured: false,
  },
  {
    id: 'g6',
    image: siteConfig.images.gallery[5],
    caption: {
      id: 'Singgah di pantai berpasir putih Pulau Run',
      en: 'Coastal stopover near Pulau Run white sands',
    },
    location: 'Pulau Run',
    featured: false,
  },
];
