// Manual overrides for crop titles whose auto-generated slug would still be
// too long to read comfortably in a URL. Anything not listed here falls back
// to an auto slug (title lowercased, words joined with hyphens), e.g.
// "Leaf Detection" -> "leaf-detection".
const CROP_SLUG_OVERRIDES = {
  'vegetable spinach identification': 'spinach-identification',
  'potted plant identification': 'potted-plant-id',
  'offline crop prediction using soil data': 'crop-prediction',
  'offline fertilizer recommendation using soil data': 'fertilizer-recommendation',
  'real time crop prediction using soil sensors': 'realtime-crop-prediction',
  'fertilizer recommendation based soil data real time sensors': 'realtime-fertilizer',
  'soil test and data visualization': 'soil-test',
  'image based soil analysis': 'soil-analysis',
};

export function normalizeTitle(title) {
  return (title || '').toLowerCase().trim().replace(/[-_&]+/g, ' ').replace(/\s+/g, ' ');
}

export function slugifyTitle(title) {
  return normalizeTitle(title).replace(/\s+/g, '-');
}

export function getCropSlug(title) {
  return CROP_SLUG_OVERRIDES[normalizeTitle(title)] || slugifyTitle(title);
}

export function getSubSlug(title) {
  return slugifyTitle(title);
}

// Clean top-level URLs for agriculture sections, e.g. /ai-plant instead of /agriculture/1.
const AGRI_SLUG_OVERRIDES = {
  'ai plant diagnosis': 'ai-plant',
  'ai identification': 'ai-identify',
  'ai gradings': 'ai-gradings',
  'ai soil testing': 'ai-soil',
};

export function getAgriSlug(title) {
  return AGRI_SLUG_OVERRIDES[normalizeTitle(title)] || null;
}

export function getAgriPath(agri) {
  if (!agri) return '/agriculture';
  const slug = getAgriSlug(agri.title);
  return slug ? `/${slug}` : `/agriculture/${agri.id}`;
}
