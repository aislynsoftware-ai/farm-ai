// Manual overrides for crop titles whose auto-generated slug would be too long
// to read comfortably in a URL. Anything not listed here falls back to an
// auto slug (title lowercased, spaces/punctuation stripped).
const CROP_SLUG_OVERRIDES = {
  'vegetable spinach identification': 'spinachidentification',
  'potted plant identification': 'pottedplantid',
  'offline crop prediction using soil data': 'cropprediction',
  'offline fertilizer recommendation using soil data': 'fertilizerrecommendation',
  'real time crop prediction using soil sensors': 'realtimecropprediction',
  'fertilizer recommendation based soil data real time sensors': 'realtimefertilizer',
  'soil test and data visualization': 'soiltest',
  'image based soil analysis': 'soilanalysis',
};

export function normalizeTitle(title) {
  return (title || '').toLowerCase().trim().replace(/[-_&]+/g, ' ').replace(/\s+/g, ' ');
}

export function slugifyTitle(title) {
  return normalizeTitle(title).replace(/\s+/g, '');
}

export function getCropSlug(title) {
  return CROP_SLUG_OVERRIDES[normalizeTitle(title)] || slugifyTitle(title);
}

export function getSubSlug(title) {
  return slugifyTitle(title);
}

// Clean top-level URLs for agriculture sections, e.g. /aiplant instead of /agriculture/1.
const AGRI_SLUG_OVERRIDES = {
  'ai plant diagnosis': 'aiplant',
  'ai identification': 'aiidentify',
  'ai gradings': 'aigradings',
  'ai soil testing': 'aisoil',
};

export function getAgriSlug(title) {
  return AGRI_SLUG_OVERRIDES[normalizeTitle(title)] || null;
}

export function getAgriPath(agri) {
  if (!agri) return '/agriculture';
  const slug = getAgriSlug(agri.title);
  return slug ? `/${slug}` : `/agriculture/${agri.id}`;
}
