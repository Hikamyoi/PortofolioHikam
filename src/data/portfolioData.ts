export type WebProjectCategory = 'Semua' | 'Full-Stack' | 'Frontend';
export type GameEngineType = 'Semua Game' | 'Greenfoot (Java)' | 'Alice 3 (3D)';

export interface DeveloperProfile {
  name: string;
  monogram: string;
  roleTag: string;
  headline: string;
  bio: string;
  availabilityText: string;
  email: string;
  location: string;
  portraitUrl: string;
  portraitCaption: string;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
  };
}

export interface WebProject {
  id: string;
  indexNumber: string;
  title: string;
  year: string;
  role: string;
  category: Exclude<WebProjectCategory, 'Semua'>;
  summary: string;
  techStack: string[];
  imageUrl?: string;
  schematicVariant?: 'sma-taallumul' | 'elevenicious' | 'foodrescue' | 'animevault';
  liveDemoUrl: string;
  sourceCodeUrl: string;
  metricsLabel: string;
}

export interface GameControlBinding {
  key: string;
  action: string;
}

export interface GameProject {
  id: string;
  codeNumber: string;
  title: string;
  engine: 'Greenfoot' | 'Alice 3';
  engineLabel: Exclude<GameEngineType, 'Semua Game'>;
  year: string;
  genre: string;
  shortDescription: string;
  screenshotUrl: string;
  coreMechanics: string[];
  controls: GameControlBinding[];
  technicalOverview: string;
  architectureNotes: string[];
  codeSnippetTitle: string;
  codeSnippet: string;
  downloadUrl: string;
  downloadLabel: string;
}

export interface CapabilityColumn {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export const DEVELOPER_PROFILE: DeveloperProfile = {
  name: 'Muhammad Hikam',
  monogram: 'MH.',
  roleTag: 'Pengembang Web & Pembuat Game',
  headline: 'Merancang sistem web yang presisi dan simulasi interaktif.',
  bio: 'Saya membangun aplikasi web yang terstruktur, cepat, dan mudah digunakan untuk kebutuhan pendidikan, kuliner, hingga sosial. Di luar pengembangan web, saya merancang simulasi dan gim berorientasi objek menggunakan Greenfoot (Java) dan Alice 3 (3D).',
  availabilityText: 'Terbuka untuk kolaborasi',
  email: 'hikammuhammad0209@gmail.com',
  location: 'Bumiayu, Jawa Tengah',
  portraitUrl: '/src/assets/images/hero_developer_portrait_1796975140025.jpg',
  portraitCaption: 'Fig. 01 — Potret Studio, 2026',
  socials: {
    github: 'https://github.com/Hikamyoi',
    linkedin: 'https://www.linkedin.com/in/muhammad-hikam-052753378',
    instagram: 'https://www.instagram.com/hkmyoi?knvt=MWd0c2E3aTl2OWtxaA==',
    whatsapp: 'https://wa.me/6285293932872?s=t',
  },
};

export const WEB_PROJECTS: WebProject[] = [
  {
    id: 'sma-islam-taallumul-huda',
    indexNumber: '01',
    title: 'Website SMA Islam Ta`allumul Huda Bumiayu',
    year: '2025',
    role: 'Pengembang Frontend',
    category: 'Frontend',
    summary:
      'Menghadirkan antarmuka pusat informasi sekolah yang responsif untuk profil akademik, publikasi berita kegiatan, dan panduan pendaftaran peserta didik baru.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    imageUrl: '/assets/aistudio/image_d1d4084f.png',
    schematicVariant: 'sma-taallumul',
    liveDemoUrl: 'https://website-profil-sma.vercel.app/',
    sourceCodeUrl: 'https://github.com/Hikamyoi',
    metricsLabel: 'Portal Informasi Sekolah (Frontend)',
  },
  {
    id: 'elevenicious',
    indexNumber: '02',
    title: 'Elevenicious',
    year: '2025',
    role: 'Pengembang Full-Stack',
    category: 'Full-Stack',
    summary:
      'Membangun aplikasi web kuliner ujung-ke-ujung dengan katalog menu interaktif, penyaringan kategori hidangan, pengelolaan data backend, dan alur reservasi meja.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    imageUrl: '/assets/aistudio/Screenshot_2027-01-01_190120_221f8804.png',
    schematicVariant: 'elevenicious',
    liveDemoUrl: 'https://elevenicious.vercel.app/',
    sourceCodeUrl: 'https://github.com/Hikamyoi',
    metricsLabel: 'Katalog Menu & Reservasi (Full-Stack)',
  },
  {
    id: 'foodrescue',
    indexNumber: '03',
    title: 'FoodRescue',
    year: '2024',
    role: 'Pengembang Full-Stack',
    category: 'Full-Stack',
    summary:
      'Menghubungkan penyedia makanan berlebih yang masih layak konsumsi dengan pembeli melalui katalog surplus, keranjang, dan pelacakan riwayat pesanan.',
    techStack: ['React', 'TypeScript', 'Express', 'REST API', 'PostgreSQL'],
    imageUrl: '/assets/aistudio/Screenshot_2027-01-01_190140_855e3a42.png',
    schematicVariant: 'foodrescue',
    liveDemoUrl: 'https://foodrescue-nine.vercel.app/',
    sourceCodeUrl: 'https://github.com/Hikamyoi',
    metricsLabel: 'Penyaluran Pangan (Full-Stack)',
  },
  {
    id: 'animevault',
    indexNumber: '04',
    title: 'AnimeVault',
    year: '2026',
    role: 'Pengembang Full-Stack',
    category: 'Full-Stack',
    summary:
      'Platform koleksi dan katalog anime multi-sumber (MyAnimeList, AniList, Kitsu) lengkap dengan filter genre, jadwal musiman, penyusun tier list, statistik, dan kuis.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Node.js'],
    imageUrl: '/assets/aistudio/Screenshot_2027-01-01_190223_d0394a43.png',
    schematicVariant: 'animevault',
    liveDemoUrl: 'https://animevault-hkm.vercel.app/',
    sourceCodeUrl: 'https://github.com/Hikamyoi',
    metricsLabel: 'Koleksi, Tier List & Kuis Anime',
  },
];

export const GAME_PROJECTS: GameProject[] = [
  {
    id: 'the-lost-skulls',
    codeNumber: 'AL-01',
    title: 'The Lost Skulls',
    engine: 'Alice 3',
    engineLabel: 'Alice 3 (3D)',
    year: '2025',
    genre: 'Petualangan & Eksplorasi 3D',
    shortDescription:
      'Gim petualangan 3D berbasis objek di Alice 3 di mana pemain menjelajahi reruntuhan pulau kuno untuk menemukan dan mengumpulkan artefak tengkorak yang hilang.',
    screenshotUrl: '/src/assets/images/game_alice3_lost_skulls_1796975514984.jpg',
    coreMechanics: [
      'Koreografi kamera pengikut 3D (setVehicle & pointAt)',
      'Deteksi kedekatan artefak tengkorak (proximity trigger)',
      'Animasi karakter paralel menggunakan blok DoTogether',
      'Pelacakan jumlah artefak terkumpul menuju kondisi menang',
    ],
    controls: [
      { key: 'W / A / S / D', action: 'Gerakkan karakter penjelajah di arena 3D' },
      { key: 'E', action: 'Ambil / periksa artefak tengkorak di altar' },
      { key: 'C', action: 'Ubah sudut pandang kamera eksplorasi' },
      { key: 'R', action: 'Ulangi adegan pencarian dari titik awal' },
    ],
    technicalOverview:
      'Dibangun di lingkungan pemrograman 3D Alice 3 dengan pendekatan modular berbasis prosedur objek. Setiap tengkorak yang hilang ditempatkan sebagai objek interaktif dengan listener jarak agar animasi pengambilan, pencahayaan lentera, dan pembaruan skor berjalan sinkron.',
    architectureNotes: [
      'Pemisahan metode eksplorasi karakter dan prosedur pemeriksaan altar untuk menjaga keterbacaan alur adegan.',
      'Pemanfaatan event listener papan ketik guna memastikan respon gerak mulus tanpa menghentikan animasi latar.',
      'Validasi batas area reruntuhan agar karakter tetap berada di dalam jalur eksplorasi pulau.',
    ],
    codeSnippetTitle: 'IslandScene.java — Prosedur Pengumpulan Artefak',
    codeSnippet: `public void checkSkullProximity(SkullArtifact skull) {
    if (explorer.getDistanceTo(skull) < 2.0 && !skull.isCollected()) {
        doTogether(
            () -> explorer.reachFor(skull),
            () -> skull.move(MoveDirection.UP, 0.5)
        );
        skull.setOpacity(0.0);
        skull.markCollected();
        collectedCount++;
    }
}`,
    downloadUrl: 'https://github.com/Hikamyoi',
    downloadLabel: 'Unduh Proyek (.a3p)',
  },
  {
    id: 'grandpa-last-garden',
    codeNumber: 'GF-01',
    title: 'GrandpaLastGarden',
    engine: 'Greenfoot',
    engineLabel: 'Greenfoot (Java)',
    year: '2024',
    genre: 'Aksi & Pertahanan Kebun 2D',
    shortDescription:
      'Gim 2D berbasis Java Greenfoot di mana pemain membantu kakek merawat petak kebun terakhirnya sekaligus menghalau serangan hama sebelum tanaman rusak.',
    screenshotUrl: '/src/assets/images/game_greenfoot_grandpa_garden_1796975514741.jpg',
    coreMechanics: [
      'Deteksi tabrakan aktor 2D (isTouching & getOneIntersectingObject)',
      'Sistem gelombang hama bertahap (WaveSpawner)',
      'Manajemen nyawa tanaman, skor panen, dan kondisi Game Over',
      'Pergerakan karakter grid empat arah berbasis Greenfoot.isKeyDown',
    ],
    controls: [
      { key: 'Panah / WASD', action: 'Gerakkan karakter Kakek mengelilingi petak kebun' },
      { key: 'Spasi', action: 'Siram tanaman / usir hama di depan karakter' },
      { key: 'P', action: 'Jeda permainan sementara' },
      { key: 'R', action: 'Mulai ulang ronde pertahanan kebun' },
    ],
    technicalOverview:
      'Mengimplementasikan arsitektur kelas Greenfoot dengan GardenWorld sebagai pengendali siklus spawn hama dan papan skor HUD, serta kelas turunan Actor (Grandpa, PlantCrop, PestBeetle) yang saling berinteraksi melalui deteksi tabrakan di setiap siklus act().',
    architectureNotes: [
      'Pewarisan kelas Actor terstruktur untuk membedakan entitas pasif (tanaman) dan entitas bergerak (pemain & hama).',
      'Pengaturan jeda cooldown penyiraman agar interaksi pemain tetap seimbang dan responsif.',
      'Pembaruan antarmuka skor dan sisa nyawa langsung di kanvas dunia tanpa membebani performa frame.',
    ],
    codeSnippetTitle: 'Grandpa.java — Kontrol Gerak & Interaksi Kebun',
    codeSnippet: `public void act() {
    handleMovement();
    if (Greenfoot.isKeyDown("space") && actionCooldown == 0) {
        PestBeetle pest = (PestBeetle) getOneIntersectingObject(PestBeetle.class);
        if (pest != null) {
            getWorld().removeObject(pest);
            ((GardenWorld) getWorld()).addScore(100);
        }
        actionCooldown = 15;
    }
    if (actionCooldown > 0) actionCooldown--;
}`,
    downloadUrl: 'https://github.com/Hikamyoi',
    downloadLabel: 'Unduh Skenario (.jar)',
  },
];

export const CAPABILITIES: CapabilityColumn[] = [
  {
    index: '01',
    title: 'Rekayasa Aplikasi Web',
    description:
      'Membangun situs web yang responsif dan fungsional—mulai dari portal informasi instansi pendidikan, etalase kuliner, hingga sistem distribusi pangan.',
    tools: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js & Express', 'PostgreSQL'],
  },
  {
    index: '02',
    title: 'Arsitektur Game & Simulasi',
    description:
      'Menerapkan pemrograman berorientasi objek (OOP), deteksi interaksi, dan koreografi adegan 2D/3D menggunakan Greenfoot dan Alice 3.',
    tools: ['Greenfoot (Java)', 'Alice 3 (3D)', 'Pemodelan OOP', 'Collision & Event', 'Koreografi Kamera'],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2024 — Sekarang',
    role: 'Pengembang Web & Proyek Mandiri',
    organization: 'Proyek Klien & Inisiatif Digital',
    summary:
      'Merancang dan membangun Website SMA Islam Ta`allumul Huda Bumiayu (frontend), Elevenicious, FoodRescue, serta AnimeVault (full-stack) dengan fokus pada kejelasan informasi dan kemudahan akses pengguna.',
  },
  {
    period: '2024 — 2025',
    role: 'Pembuat Gim Edukatif & Simulasi Interaktif',
    organization: 'Eksplorasi Greenfoot & Alice 3',
    summary:
      'Mengembangkan gim 2D GrandpaLastGarden di Greenfoot (Java) serta petualangan 3D The Lost Skulls di Alice 3 sebagai implementasi nyata konsep pemrograman berorientasi objek.',
  },
];
