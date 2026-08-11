import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const routes = [
  { url: '/', priority: 1.0 },
  { url: '/blog', priority: 0.8 },
  { url: '/sinag-contacto', priority: 0.7 },
];

async function generateSitemap() {
  const sitemap = new SitemapStream({ hostname: 'https://sinag.online' });

  routes.forEach((route) => {
    sitemap.write(route);
  });

  sitemap.end();
  const sitemapXML = await streamToPromise(sitemap);
  createWriteStream('./public/sitemap.xml').write(sitemapXML.toString());
}

generateSitemap()
  .then(() => console.log('✅ Sitemap generado correctamente.'))
  .catch(console.error);