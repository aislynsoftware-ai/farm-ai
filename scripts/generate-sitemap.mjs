import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_URL = 'https://www.farmlytai.in';
const API_URL = 'https://aislyn.in/admin/admin/farmly_api.php';

const staticPages = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/about', priority: '0.8', changefreq: 'monthly' },
  { loc: '/services', priority: '0.8', changefreq: 'monthly' },
  { loc: '/ai-plant', priority: '0.8', changefreq: 'monthly' },
  { loc: '/ai-identify', priority: '0.8', changefreq: 'monthly' },
  { loc: '/ai-gradings', priority: '0.8', changefreq: 'monthly' },
  { loc: '/ai-soil', priority: '0.8', changefreq: 'monthly' },
  { loc: '/services/leaf-detection', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/fruit-detection', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/vegetable-detection', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/flower-detection', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/potted-plant-diagnosis', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/spinach-identification', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/potted-plant-id', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/plant-identification', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/food-identification', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/food-gradings', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/fruit-grading', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/crop-prediction', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/fertilizer-recommendation', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/realtime-crop-prediction', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/realtime-fertilizer', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/soil-test', priority: '0.7', changefreq: 'monthly' },
  { loc: '/services/soil-analysis', priority: '0.7', changefreq: 'monthly' },
  { loc: '/features', priority: '0.8', changefreq: 'monthly' },
  { loc: '/research', priority: '0.7', changefreq: 'monthly' },
  { loc: '/predict', priority: '0.7', changefreq: 'monthly' },
  { loc: '/contact', priority: '0.7', changefreq: 'monthly' },
  { loc: '/blogs', priority: '0.9', changefreq: 'weekly' },
  { loc: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { loc: '/terms', priority: '0.4', changefreq: 'yearly' },
  { loc: '/cookies', priority: '0.3', changefreq: 'yearly' },
  { loc: '/landing', priority: '0.8', changefreq: 'monthly' },
];

async function generateSitemap() {
  let blogUrls = [];

  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const blogs = data?.blogs || [];
    blogUrls = blogs.map((b) => ({
      loc: `/blog/${b.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: b.published_at || b.created_at || '',
    }));
  } catch (e) {
    console.warn('Failed to fetch blogs for sitemap:', e.message);
  }

  const urls = [...staticPages, ...blogUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString().split('T')[0]}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  const outPath = resolve(__dirname, '..', 'public', 'sitemap.xml');
  writeFileSync(outPath, xml, 'utf-8');
  console.log(`Sitemap generated: ${outPath} (${urls.length} URLs)`);
}

generateSitemap();
