import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SITE_URL = 'https://slasscom.github.io/initiatives'

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Generates static HTML entry files for standalone sub-pages with route-specific
 * Open Graph / Twitter meta tags so social link previews work on GitHub Pages.
 */
function standalonePageMeta() {
  return {
    name: 'standalone-page-meta',
    closeBundle() {
      const distDir = path.resolve('dist')
      const baseHtmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(baseHtmlPath)) return

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8')
      const reportData = JSON.parse(
        fs.readFileSync(path.resolve('src/content/compBenSurvey2026.json'), 'utf8'),
      )

      const pages = [
        {
          route: 'compensation-benefits-report',
          docTitle: `${reportData.meta.title} | SLASSCOM`,
          ogTitle: `SLASSCOM ${reportData.meta.title}`,
          description: reportData.hero.banner.alt,
          image: `${SITE_URL}/${reportData.hero.banner.src}`,
          imageType: 'image/jpeg',
          imageWidth: String(reportData.hero.banner.width),
          imageHeight: String(reportData.hero.banner.height),
          imageAlt: reportData.hero.banner.alt,
        },
      ]

      for (const page of pages) {
        const url = `${SITE_URL}/${page.route}`
        const html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(page.docTitle)}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${escapeAttr(page.description)}" />`,
          )
          .replace(
            /<meta\s+property="og:title"[\s\S]*?\/>/,
            `<meta property="og:title" content="${escapeAttr(page.ogTitle)}" />`,
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
          )
          .replace(
            /<meta\s+property="og:url"[\s\S]*?\/>/,
            `<meta property="og:url" content="${escapeAttr(url)}" />`,
          )
          .replace(
            /<meta\s+property="og:image"[\s\S]*?\/>/,
            `<meta property="og:image" content="${escapeAttr(page.image)}" />`,
          )
          .replace(
            /<meta\s+property="og:image:type"[\s\S]*?\/>/,
            `<meta property="og:image:type" content="${escapeAttr(page.imageType)}" />`,
          )
          .replace(
            /<meta\s+property="og:image:width"[\s\S]*?\/>/,
            `<meta property="og:image:width" content="${escapeAttr(page.imageWidth)}" />`,
          )
          .replace(
            /<meta\s+property="og:image:height"[\s\S]*?\/>/,
            `<meta property="og:image:height" content="${escapeAttr(page.imageHeight)}" />`,
          )
          .replace(
            /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
            `<meta property="og:image:alt" content="${escapeAttr(page.imageAlt)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:title"[\s\S]*?\/>/,
            `<meta name="twitter:title" content="${escapeAttr(page.ogTitle)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?\/>/,
            `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:image"[\s\S]*?\/>/,
            `<meta name="twitter:image" content="${escapeAttr(page.image)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
            `<meta name="twitter:image:alt" content="${escapeAttr(page.imageAlt)}" />`,
          )

        const routeDir = path.join(distDir, page.route)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html)
        fs.writeFileSync(path.join(distDir, `${page.route}.html`), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), standalonePageMeta()],
  base: '/initiatives/',
})
