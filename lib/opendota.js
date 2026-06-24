const API_BASE_URL = 'https://api.opendota.com/api';
const STEAM_CDN_URL = 'https://cdn.cloudflare.steamstatic.com';

let heroStatsCache = null;

export const HERO_ATTRIBUTES = [
  { value: 'any', label: 'Todos' },
  { value: 'str', label: 'Fuerza' },
  { value: 'agi', label: 'Agilidad' },
  { value: 'int', label: 'Inteligencia' },
  { value: 'all', label: 'Universal' },
];

export const ATTRIBUTE_META = {
  str: { label: 'Fuerza', shortLabel: 'STR', color: '#e45757' },
  agi: { label: 'Agilidad', shortLabel: 'AGI', color: '#66b36f' },
  int: { label: 'Inteligencia', shortLabel: 'INT', color: '#5d93d8' },
  all: { label: 'Universal', shortLabel: 'UNI', color: '#c89b3c' },
};

function buildImageUrl(path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${STEAM_CDN_URL}${path}`;
}

function getWinRate(wins, picks) {
  if (!picks) return 0;
  return Number(((wins / picks) * 100).toFixed(1));
}

function normalizeHero(hero) {
  const attr = ATTRIBUTE_META[hero.primary_attr] ?? ATTRIBUTE_META.all;

  return {
    id: hero.id,
    name: hero.name,
    localizedName: hero.localized_name,
    primaryAttr: hero.primary_attr,
    primaryAttrLabel: attr.label,
    primaryAttrShortLabel: attr.shortLabel,
    primaryAttrColor: attr.color,
    attackType: hero.attack_type,
    roles: hero.roles ?? [],
    image: buildImageUrl(hero.img),
    icon: buildImageUrl(hero.icon),
    baseHealth: hero.base_health,
    baseHealthRegen: hero.base_health_regen,
    baseMana: hero.base_mana,
    baseManaRegen: hero.base_mana_regen,
    baseArmor: hero.base_armor,
    baseMagicResistance: hero.base_mr,
    baseAttackMin: hero.base_attack_min,
    baseAttackMax: hero.base_attack_max,
    baseStrength: hero.base_str,
    strengthGain: hero.str_gain,
    baseAgility: hero.base_agi,
    agilityGain: hero.agi_gain,
    baseIntelligence: hero.base_int,
    intelligenceGain: hero.int_gain,
    attackRange: hero.attack_range,
    attackRate: hero.attack_rate,
    moveSpeed: hero.move_speed,
    projectileSpeed: hero.projectile_speed,
    pubPicks: hero.pub_pick ?? 0,
    pubWins: hero.pub_win ?? 0,
    proPicks: hero.pro_pick ?? 0,
    proWins: hero.pro_win ?? 0,
    proBans: hero.pro_ban ?? 0,
    turboPicks: hero.turbo_picks ?? 0,
    turboWins: hero.turbo_wins ?? 0,
    winRate: getWinRate(hero.pub_win, hero.pub_pick),
  };
}

export async function getHeroStats() {
  if (heroStatsCache) return heroStatsCache;

  const response = await fetch(`${API_BASE_URL}/heroStats`);

  if (!response.ok) {
    throw new Error('No se pudieron cargar los heroes de OpenDota.');
  }

  const heroes = await response.json();

  heroStatsCache = heroes
    .map(normalizeHero)
    .sort((a, b) => a.localizedName.localeCompare(b.localizedName));

  return heroStatsCache;
}

export async function getHeroById(id) {
  const heroes = await getHeroStats();
  return heroes.find((hero) => String(hero.id) === String(id)) ?? null;
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value ?? 0);
}
