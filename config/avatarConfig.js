// Configuration centralisée pour les avatars DiceBear
export const AVATAR_CONFIG = {
  // Base URL de l'API DiceBear v9 (version la plus récente)
  BASE_URL: 'https://api.dicebear.com/9.x',
  
  // Types d'avatars disponibles
  AVATAR_TYPES: {
    ADVENTURE: 'adventurer',
    ADVENTURER_NEUTRAL: 'adventurer-neutral',
    AVATAAARS: 'avataaars',
    BIG_EARS: 'big-ears',
    BIG_SMILE: 'big-smile',
    BOTTTS: 'bottts',
    CROODLES: 'croodles',
    CROODLES_NATURAL: 'croodles-neutral',
    LORELEI: 'lorelei',
    MICAH: 'micah',
    MINIAVS: 'miniavs',
    NOTIONISTS: 'notionists',
    OPEN_PEEPS: 'open-peeps',
    PERSONAS: 'personas',
    PIXEL_ART: 'pixel-art'
  },
  
  // Format de sortie
  OUTPUT_FORMAT: 'svg'
};

/**
 * Génère l'URL complète pour un avatar DiceBear
 * @param {string} avatarType - Type d'avatar (ex: 'big-ears', 'avataaars')
 * @param {string} seed - Nom ou texte pour générer l'avatar
 * @returns {string} URL complète de l'avatar
 */
export const generateAvatarUrl = (avatarType, seed) => {
  if (!seed || seed.trim() === '') {
    return `${AVATAR_CONFIG.BASE_URL}/${avatarType}/${AVATAR_CONFIG.OUTPUT_FORMAT}`;
  }
  
  return `${AVATAR_CONFIG.BASE_URL}/${avatarType}/${AVATAR_CONFIG.OUTPUT_FORMAT}?seed=${encodeURIComponent(seed)}`;
};

/**
 * Configuration des pages d'avatar avec leurs métadonnées
 */
export const AVATAR_PAGES = {
  [AVATAR_CONFIG.AVATAR_TYPES.ADVENTURE]: {
    title: 'Adventure Avatar',
    description: 'Create an adventure avatar for your name',
    componentName: 'Adventure'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.ADVENTURER_NEUTRAL]: {
    title: 'Adventurer Neutral Avatar',
    description: 'Create an adventurer neutral avatar for your name',
    componentName: 'Adventurerneutral'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.AVATAAARS]: {
    title: 'Avataaars Avatar',
    description: 'Create an avataaars avatar for your name',
    componentName: 'Avataaars'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.BIG_EARS]: {
    title: 'Big Ears Avatar',
    description: 'Create a big ears avatar for your name',
    componentName: 'Bigears'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.BIG_SMILE]: {
    title: 'Big Smile Avatar',
    description: 'Create a big smile avatar for your name',
    componentName: 'Bigsmile'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.BOTTTS]: {
    title: 'Bottts Avatar',
    description: 'Create a bottts avatar for your name',
    componentName: 'Bottts'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.CROODLES]: {
    title: 'Croodles Avatar',
    description: 'Create a croodles avatar for your name',
    componentName: 'Croodles'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.CROODLES_NATURAL]: {
    title: 'Croodles Neutral Avatar',
    description: 'Create a croodles neutral avatar for your name',
    componentName: 'Croodlesnatural'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.LORELEI]: {
    title: 'Lorelei Avatar',
    description: 'Create a beautiful Lorelei avatar for your name',
    componentName: 'Lorelei'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.MICAH]: {
    title: 'Micah Avatar',
    description: 'Create a micah avatar for your name',
    componentName: 'Micah'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.MINIAVS]: {
    title: 'Miniavs Avatar',
    description: 'Create a miniavs avatar for your name',
    componentName: 'Miniavs'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.NOTIONISTS]: {
    title: 'Notionists Avatar',
    description: 'Create a modern Notionists avatar for your name',
    componentName: 'Notionists'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.OPEN_PEEPS]: {
    title: 'Open Peeps Avatar',
    description: 'Create an open peeps avatar for your name',
    componentName: 'Openpeeps'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.PERSONAS]: {
    title: 'Personas Avatar',
    description: 'Create a personas avatar for your name',
    componentName: 'Personas'
  },
  [AVATAR_CONFIG.AVATAR_TYPES.PIXEL_ART]: {
    title: 'Pixel Art Avatar',
    description: 'Create a pixel art avatar for your name',
    componentName: 'Pixelart'
  }
};
