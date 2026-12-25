export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'WAVE_UPGRADE' | 'GAME_OVER';

export type ShipId =
  | 'garuda'
  | 'benteng'
  | 'valkyrie'
  | 'phoenix'
  | 'titan'
  | 'nebula'
  | 'orion'
  | 'pulsar'
  | 'quasar'
  | 'comet'
  | 'strikefire'
  | 'eclipse'
  | 'nova'
  | 'zenith'
  | 'phantom'
  | 'vanguard'
  | 'saber'
  | 'typhoon'
  | 'raptor'
  | 'horizon'
  | 'centurion'
  | 'dragon'
  | 'viper'
  | 'stalker'
  | 'thunder'
  | 'tempest'
  | 'sentinel'
  | 'apex'
  | 'inferno'
  | 'celestial';

export interface ShipConfig {
  id: ShipId;
  name: string;
  role: string;
  summary: string;
  imageSrc: string;
  maxHp: number;
  moveSpeed: number;
  fireInterval: number; // seconds
  bulletDamage: number;
  bulletCount: number;
  shieldDuration: number;
  accentColor: string;
  hullColor: string;
  shapeStyle: number; // 0 to 5
}

export const SHIPS: Record<ShipId, ShipConfig> = {
  garuda: {
    id: 'garuda',
    name: 'Garuda-X1',
    role: 'Pencegat Lincah',
    summary: 'Tembakan sangat cepat dan pergerakan lincah untuk menghindari rentetan peluru.',
    imageSrc: '/src/assets/images/ship_garuda_emblem_1798149878817.jpg',
    maxHp: 4,
    moveSpeed: 420,
    fireInterval: 0.16,
    bulletDamage: 1,
    bulletCount: 1,
    shieldDuration: 3.5,
    accentColor: '#F59E0B',
    hullColor: '#94A3B8',
    shapeStyle: 0,
  },
  benteng: {
    id: 'benteng',
    name: 'Benteng-9',
    role: 'Penyerang Berat',
    summary: 'Meriam kembar berdaya rusak tinggi dengan lambung tebal dan perisai lebih lama.',
    imageSrc: '/src/assets/images/ship_benteng_emblem_1798149879570.jpg',
    maxHp: 6,
    moveSpeed: 330,
    fireInterval: 0.25,
    bulletDamage: 1.5,
    bulletCount: 2,
    shieldDuration: 4.8,
    accentColor: '#38BDF8',
    hullColor: '#475569',
    shapeStyle: 1,
  },
  valkyrie: {
    id: 'valkyrie',
    name: 'Valkyrie-MK2',
    role: 'Pemburu Cepat',
    summary: 'Dilengkapi bilah plasma kembar dengan kecepatan tembak tinggi dan manuver lincah.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 440,
    fireInterval: 0.15,
    bulletDamage: 1.1,
    bulletCount: 1,
    shieldDuration: 3.2,
    accentColor: '#EC4899',
    hullColor: '#64748B',
    shapeStyle: 2,
  },
  phoenix: {
    id: 'phoenix',
    name: 'Phoenix-V',
    role: 'Burung Api Kosmik',
    summary: 'Pesawat legendaris dengan hulu ledak termal dan regenerasi energi stabil.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 390,
    fireInterval: 0.18,
    bulletDamage: 1.3,
    bulletCount: 1,
    shieldDuration: 4.0,
    accentColor: '#EF4444',
    hullColor: '#334155',
    shapeStyle: 3,
  },
  titan: {
    id: 'titan',
    name: 'Titan-Heavy',
    role: 'Dreadnought Baja',
    summary: 'Lambung super tebal berlapis titanium dengan daya tahan tertinggi di medan laga.',
    imageSrc: '',
    maxHp: 8,
    moveSpeed: 300,
    fireInterval: 0.28,
    bulletDamage: 1.8,
    bulletCount: 2,
    shieldDuration: 5.5,
    accentColor: '#6366F1',
    hullColor: '#1E293B',
    shapeStyle: 1,
  },
  nebula: {
    id: 'nebula',
    name: 'Nebula-Stalker',
    role: 'Pengintai Senyap',
    summary: 'Sayap delta aerodinamis dengan tembakan terfokus dan kecepatan luncur tinggi.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 430,
    fireInterval: 0.17,
    bulletDamage: 1.2,
    bulletCount: 1,
    shieldDuration: 3.5,
    accentColor: '#10B981',
    hullColor: '#475569',
    shapeStyle: 2,
  },
  orion: {
    id: 'orion',
    name: 'Orion-Prime',
    role: 'Komandan Sektor',
    summary: 'Unit komando elit dengan keseimbangan sempurna antara kecepatan dan daya rusak.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 400,
    fireInterval: 0.18,
    bulletDamage: 1.3,
    bulletCount: 1,
    shieldDuration: 4.0,
    accentColor: '#FBBF24',
    hullColor: '#64748B',
    shapeStyle: 0,
  },
  pulsar: {
    id: 'pulsar',
    name: 'Pulsar-Ray',
    role: 'Pemberantas Gelombang',
    summary: 'Memancarkan gelombang pulsa elektromagnetik untuk menghancurkan musuh berkerumun.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 410,
    fireInterval: 0.16,
    bulletDamage: 1.2,
    bulletCount: 2,
    shieldDuration: 3.6,
    accentColor: '#06B6D4',
    hullColor: '#334155',
    shapeStyle: 4,
  },
  quasar: {
    id: 'quasar',
    name: 'Quasar-Core',
    role: 'Reaktor Super',
    summary: 'Menghasilkan daya tembak masif dari inti reaktor plasma bertekanan tinggi.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 360,
    fireInterval: 0.22,
    bulletDamage: 1.6,
    bulletCount: 2,
    shieldDuration: 4.2,
    accentColor: '#8B5CF6',
    hullColor: '#1E293B',
    shapeStyle: 5,
  },
  comet: {
    id: 'comet',
    name: 'Comet-Dash',
    role: 'Peluncur Kilat',
    summary: 'Kecepatan luar biasa memungkinkan manuver darurat tercepat di antara hujan peluru.',
    imageSrc: '',
    maxHp: 3,
    moveSpeed: 480,
    fireInterval: 0.15,
    bulletDamage: 1.0,
    bulletCount: 1,
    shieldDuration: 3.0,
    accentColor: '#34D399',
    hullColor: '#64748B',
    shapeStyle: 2,
  },
  strikefire: {
    id: 'strikefire',
    name: 'Strikefire-01',
    role: 'Pesawat Serbu',
    summary: 'Andalan garis depan dengan meriam serbu otomatis dan stabilitas tinggi.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 390,
    fireInterval: 0.19,
    bulletDamage: 1.3,
    bulletCount: 1,
    shieldDuration: 3.8,
    accentColor: '#F87171',
    hullColor: '#475569',
    shapeStyle: 0,
  },
  eclipse: {
    id: 'eclipse',
    name: 'Eclipse-Shadow',
    role: 'Bayangan Gerhana',
    summary: 'Pesawat siluman dengan balutan peredam radar dan serangan presisi tinggi.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 420,
    fireInterval: 0.17,
    bulletDamage: 1.4,
    bulletCount: 1,
    shieldDuration: 3.7,
    accentColor: '#A78BFA',
    hullColor: '#1E293B',
    shapeStyle: 3,
  },
  nova: {
    id: 'nova',
    name: 'Nova-Flare',
    role: 'Ledakan Supernova',
    summary: 'Dilengkapi modul peledak termal yang menyapu bersih musuh di sekitar.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 380,
    fireInterval: 0.20,
    bulletDamage: 1.5,
    bulletCount: 2,
    shieldDuration: 4.0,
    accentColor: '#FB923C',
    hullColor: '#334155',
    shapeStyle: 4,
  },
  zenith: {
    id: 'zenith',
    name: 'Zenith-Apex',
    role: 'Sniper Angkasa',
    summary: 'Menembakkan proyektil jarak jauh berkecepatan tinggi dengan penetrasi maksimal.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 370,
    fireInterval: 0.24,
    bulletDamage: 1.7,
    bulletCount: 1,
    shieldDuration: 4.2,
    accentColor: '#38BDF8',
    hullColor: '#475569',
    shapeStyle: 5,
  },
  phantom: {
    id: 'phantom',
    name: 'Phantom-X',
    role: 'Hantu Angkasa',
    summary: 'Dilengkapi pelapis fase kuantum untuk menembus pertahanan musuh dengan mudah.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 450,
    fireInterval: 0.16,
    bulletDamage: 1.2,
    bulletCount: 1,
    shieldDuration: 3.4,
    accentColor: '#2DD4BF',
    hullColor: '#1E293B',
    shapeStyle: 2,
  },
  vanguard: {
    id: 'vanguard',
    name: 'Vanguard-Leader',
    role: 'Pemimpin Barisan',
    summary: 'Kapal penjelajah taktis dengan sistem pertahanan dan serangan seimbang.',
    imageSrc: '',
    maxHp: 6,
    moveSpeed: 350,
    fireInterval: 0.21,
    bulletDamage: 1.4,
    bulletCount: 2,
    shieldDuration: 4.5,
    accentColor: '#F43F5E',
    hullColor: '#475569',
    shapeStyle: 1,
  },
  saber: {
    id: 'saber',
    name: 'Saber-Edge',
    role: 'Pedang Kosmik',
    summary: 'Bilah energi depan memotong formasi musuh dengan presisi mematikan.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 410,
    fireInterval: 0.17,
    bulletDamage: 1.3,
    bulletCount: 1,
    shieldDuration: 3.6,
    accentColor: '#FACC15',
    hullColor: '#334155',
    shapeStyle: 0,
  },
  typhoon: {
    id: 'typhoon',
    name: 'Typhoon-Storm',
    role: 'Badai Angkasa',
    summary: 'Menyebarkan hujan peluru ke berbagai arah untuk menguasai medan pertempuran.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 380,
    fireInterval: 0.18,
    bulletDamage: 1.2,
    bulletCount: 2,
    shieldDuration: 4.0,
    accentColor: '#38BDF8',
    hullColor: '#475569',
    shapeStyle: 4,
  },
  raptor: {
    id: 'raptor',
    name: 'Raptor-Alpha',
    role: 'Elang Tempur',
    summary: 'Pemburu agresif dengan daya cengkeram tembak yang sangat stabil.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 430,
    fireInterval: 0.16,
    bulletDamage: 1.3,
    bulletCount: 1,
    shieldDuration: 3.5,
    accentColor: '#FB7185',
    hullColor: '#334155',
    shapeStyle: 2,
  },
  horizon: {
    id: 'horizon',
    name: 'Horizon-Voyager',
    role: 'Penjelajah Sektor',
    summary: 'Dirancang untuk misi jarak jauh dengan sistem navigasi dan perisai optimal.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 390,
    fireInterval: 0.20,
    bulletDamage: 1.4,
    bulletCount: 1,
    shieldDuration: 4.2,
    accentColor: '#818CF8',
    hullColor: '#475569',
    shapeStyle: 5,
  },
  centurion: {
    id: 'centurion',
    name: 'Centurion-Guard',
    role: 'Pengawal Kaisar',
    summary: 'Pertahanan kokoh dengan perisai tebal untuk melindungi armada utama.',
    imageSrc: '',
    maxHp: 7,
    moveSpeed: 320,
    fireInterval: 0.24,
    bulletDamage: 1.5,
    bulletCount: 2,
    shieldDuration: 5.0,
    accentColor: '#34D399',
    hullColor: '#1E293B',
    shapeStyle: 1,
  },
  dragon: {
    id: 'dragon',
    name: 'Dragon-Flame',
    role: 'Naga Bintang',
    summary: 'Menyemburkan energi panas membara yang melelehkan lambung musuh seketika.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 370,
    fireInterval: 0.18,
    bulletDamage: 1.6,
    bulletCount: 1,
    shieldDuration: 4.0,
    accentColor: '#EF4444',
    hullColor: '#1E293B',
    shapeStyle: 3,
  },
  viper: {
    id: 'viper',
    name: 'Viper-Sting',
    role: 'Ular Berbisa',
    summary: 'Serangan kilat mematikan dengan kelincahan tingkat tinggi.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 460,
    fireInterval: 0.15,
    bulletDamage: 1.2,
    bulletCount: 1,
    shieldDuration: 3.2,
    accentColor: '#4ADE80',
    hullColor: '#334155',
    shapeStyle: 2,
  },
  stalker: {
    id: 'stalker',
    name: 'Stalker-Gale',
    role: 'Pengintai Badai',
    summary: 'Bergerak tanpa suara di antara badai bintang dengan efisiensi reaktor tinggi.',
    imageSrc: '',
    maxHp: 4,
    moveSpeed: 420,
    fireInterval: 0.17,
    bulletDamage: 1.3,
    bulletCount: 1,
    shieldDuration: 3.5,
    accentColor: '#C084FC',
    hullColor: '#475569',
    shapeStyle: 3,
  },
  thunder: {
    id: 'thunder',
    name: 'Thunder-Strike',
    role: 'Petir Langit',
    summary: 'Muatan listrik bertegangan tinggi melumpuhkan musuh dalam sekejap.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 400,
    fireInterval: 0.17,
    bulletDamage: 1.4,
    bulletCount: 2,
    shieldDuration: 3.8,
    accentColor: '#FACC15',
    hullColor: '#1E293B',
    shapeStyle: 4,
  },
  tempest: {
    id: 'tempest',
    name: 'Tempest-Grip',
    role: 'Pusaran Badai',
    summary: 'Penjelajah berat dengan stabilitas tembak luar biasa di tengah kekacauan.',
    imageSrc: '',
    maxHp: 6,
    moveSpeed: 340,
    fireInterval: 0.22,
    bulletDamage: 1.5,
    bulletCount: 2,
    shieldDuration: 4.6,
    accentColor: '#60A5FA',
    hullColor: '#334155',
    shapeStyle: 1,
  },
  sentinel: {
    id: 'sentinel',
    name: 'Sentinel-Shield',
    role: 'Penjaga Gerbang',
    summary: 'Benteng pertahanan bergerak dengan perisai energi berlapis ganda.',
    imageSrc: '',
    maxHp: 7,
    moveSpeed: 310,
    fireInterval: 0.25,
    bulletDamage: 1.4,
    bulletCount: 2,
    shieldDuration: 5.2,
    accentColor: '#38BDF8',
    hullColor: '#1E293B',
    shapeStyle: 1,
  },
  apex: {
    id: 'apex',
    name: 'Apex-Predator',
    role: 'Pemangsa Puncak',
    summary: 'Puncak evolusi pesawat tempur dengan daya serang dan kecepatan tanpa tanding.',
    imageSrc: '',
    maxHp: 6,
    moveSpeed: 430,
    fireInterval: 0.15,
    bulletDamage: 1.7,
    bulletCount: 2,
    shieldDuration: 4.5,
    accentColor: '#F59E0B',
    hullColor: '#1E293B',
    shapeStyle: 0,
  },
  inferno: {
    id: 'inferno',
    name: 'Inferno-Core',
    role: 'Inti Magma',
    summary: 'Membakar musuh dengan suhu plasma ekstrem dari inti magmatis.',
    imageSrc: '',
    maxHp: 5,
    moveSpeed: 380,
    fireInterval: 0.18,
    bulletDamage: 1.6,
    bulletCount: 1,
    shieldDuration: 3.9,
    accentColor: '#FF5722',
    hullColor: '#334155',
    shapeStyle: 3,
  },
  celestial: {
    id: 'celestial',
    name: 'Celestial-God',
    role: 'Kapal Surgawi',
    summary: 'Mahakarya teknologi antariksa kuno dengan kekuatan kosmik tak terbatas.',
    imageSrc: '',
    maxHp: 8,
    moveSpeed: 420,
    fireInterval: 0.14,
    bulletDamage: 2.0,
    bulletCount: 3,
    shieldDuration: 6.0,
    accentColor: '#E2E8F0',
    hullColor: '#0F172A',
    shapeStyle: 5,
  },
};

export type UpgradeId =
  | 'multishot'
  | 'firerate'
  | 'damage'
  | 'heal'
  | 'drone'
  | 'cooldown';

export interface UpgradeOption {
  id: UpgradeId;
  title: string;
  description: string;
  tag: string;
}

export const UPGRADE_CATALOG: UpgradeOption[] = [
  {
    id: 'multishot',
    title: 'Meriam Tambahan',
    description: 'Menambah +1 jalur peluru setiap tembakan (maksimal 5 jalur).',
    tag: 'Serangan',
  },
  {
    id: 'firerate',
    title: 'Pendingin Laras',
    description: 'Meningkatkan kecepatan tembak sebesar 20% secara permanen.',
    tag: 'Kecepatan',
  },
  {
    id: 'damage',
    title: 'Hulu Ledak Plasma',
    description: 'Meningkatkan daya rusak peluru sebesar +35%.',
    tag: 'Daya Rusak',
  },
  {
    id: 'heal',
    title: 'Perbaikan Lambung',
    description: 'Memulihkan +2 Nyawa dan menambah +1 Nyawa maksimal.',
    tag: 'Pertahanan',
  },
  {
    id: 'drone',
    title: 'Drone Pengawal',
    description: 'Menambah 1 drone otomatis di sisi pesawat yang ikut menembak.',
    tag: 'Pendamping',
  },
  {
    id: 'cooldown',
    title: 'Reaktor Efisien',
    description: 'Mempercepat isi ulang Perisai dan Gelombang Nova sebesar 22%.',
    tag: 'Keahlian',
  },
];

export interface HudSnapshot {
  score: number;
  wave: number;
  hp: number;
  maxHp: number;
  kills: number;
  waveProgress: number; // 0 to 1
  shieldActiveTime: number;
  shieldCooldownRemaining: number;
  shieldCooldownMax: number;
  novaCooldownRemaining: number;
  novaCooldownMax: number;
  overdriveTime: number;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
  activeUpgrades: Record<string, number>;
}

export interface PersistedStats {
  highScore: number;
  bestWave: number;
  totalKills: number;
  soundEnabled: boolean;
  selectedShip: ShipId;
  touchArrowsVisible: boolean;
}
