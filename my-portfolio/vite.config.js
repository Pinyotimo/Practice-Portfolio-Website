import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { THEMES } from './src/theme/themes.js'
import { ABOUT, CERTIFICATIONS, CONTACT_DETAILS, EDUCATION, HACKATHONS, HERO, NAV_LINKS, PAGE_META, POSITIONS, PROJECTS, SERVICES, SITE, SKILLS, SOCIAL_LINKS } from './src/data/portfolio.js'

const escapeHtml = (text) =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

/* JSON that is safe inside an inline <script>: no "</script>" breakouts. */
const inlineJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

const absolute = (path) => new URL(path, SITE.url).href

/* Pages a search engine should index — keep in step with App.jsx routes. */
const PAGES = [...NAV_LINKS.map((link) => link.to), SITE.cvUrl]

/* PAGE_META key for each page; '/' is home, '/about' is about, and so on. */
const metaKeyOf = (page) => (page === '/' ? 'home' : page.slice(1))

/* schema.org Person: lets search engines tie the name to the profiles. */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  image: absolute(SITE.ogImage),
  jobTitle: SITE.role,
  description: SITE.description,
  email: `mailto:${SITE.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.location.split(',')[0].trim(),
    addressCountry: 'KE',
  },
  homeLocation: { '@type': 'Place', name: SITE.location },
  areaServed: [{ '@type': 'City', name: 'Nairobi' }, { '@type': 'Country', name: 'Kenya' }],
  alumniOf: EDUCATION.filter((item) => item.kind === 'degree').map((item) => ({
    '@type': 'EducationalOrganization',
    name: item.institution,
  })),
  knowsAbout: HERO.tools,
  sameAs: SOCIAL_LINKS.map((link) => link.href),
}

/* Raw values are inserted verbatim (already JSON); everything else is
   HTML-escaped. */
const TOKENS = {
  'site.title': SITE.title,
  'site.description': SITE.metaDescription,
  'site.name': SITE.name,
  'site.url': SITE.url,
  'site.ogTitle': `${SITE.name} — ${SITE.role}`,
  'site.socialCard': absolute(SITE.socialCard),
  'site.photo': SITE.photo,
  'site.photo320': SITE.photo.replace(/\.webp$/, '-320.webp'),
  'site.photo512': SITE.photo.replace(/\.webp$/, '-512.webp'),
}

/* Crawlers that don't run JavaScript only see index.html, so the core
   content is written into #root here. React replaces it on load; it is
   visually hidden only because the live page renders the same content. */
/* "Event, Project (period): Result. Description" — optional parts are left
   out rather than printed as "undefined". */
const hackathonLine = (h) =>
  `${h.event}, ${h.project}${h.period ? ` (${h.period})` : ''}${h.result ? `: ${h.result}` : ''}. ${h.desc}`

const snapshotHtml = () => {
  const li = (text, href) => `<li>${href ? `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>` : escapeHtml(text)}</li>`
  return `<div class="prerender" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap">
<header><h1>${escapeHtml(`${SITE.name} — ${SITE.role} in ${SITE.location}`)}</h1>
<p>${escapeHtml(HERO.lead)}</p>
<nav><ul>${NAV_LINKS.map((l) => li(l.label, l.to)).join('')}${li('Curriculum vitae (CV)', SITE.cvUrl)}</ul></nav></header>
<main><section><h2>About</h2><p>${escapeHtml(SITE.description)}</p><p>${escapeHtml(ABOUT.body)}</p>
<p>${escapeHtml(`${SITE.name} is a ${SITE.role.toLowerCase()} based in ${SITE.location}, building web apps, AI tools and automation for clients and teams in Nairobi and Kenya. ${HERO.kicker}.`)} Tools: ${escapeHtml(HERO.tools.join(', '))}.</p></section>
<section><h2>Experience</h2><ul>${POSITIONS.map((e) => li(`${e.role}, ${e.company} (${e.period}): ${e.highlights.join(' ')}`, e.link)).join('')}</ul></section>
<section><h2>Hackathons</h2><ul>${HACKATHONS.map((h) => li(hackathonLine(h))).join('')}</ul></section>
<section><h2>Skills</h2><ul>${SKILLS.map((k) => li(`${k.title}: ${k.desc}`)).join('')}</ul></section>
<section><h2>Certifications</h2><ul>${CERTIFICATIONS.map((c) => li(`${c.text} (${c.area})`)).join('')}</ul></section>
<section><h2>Education</h2><ul>${EDUCATION.map((e) => li(`${e.title}, ${e.institution}`)).join('')}</ul></section>
<section><h2>Services</h2><ul>${SERVICES.map((s) => li(`${s.title}: ${s.desc}`)).join('')}</ul></section>
<section><h2>Projects</h2><ul>${PROJECTS.map((p) => `<li>${p.href ? `<a href="${escapeHtml(p.href)}">${escapeHtml(p.title)}</a>` : escapeHtml(p.title)}<img src="${escapeHtml(p.img)}" width="${p.imgWidth}" height="${p.imgHeight}" alt="${escapeHtml(`Screenshot of ${p.title}`)}" loading="lazy"> ${escapeHtml(p.desc)}</li>`).join('')}</ul></section>
<section><h2>Contact ${escapeHtml(SITE.name)} in ${escapeHtml(SITE.location)}</h2><p><a href="mailto:${escapeHtml(SITE.email)}">Email ${escapeHtml(SITE.name)} to start a project</a>.</p>
<ul>${CONTACT_DETAILS.filter((d) => d.href && d.label !== 'Email').map((d) => li(`${d.label}: ${d.value}`, d.href)).join('')}${SOCIAL_LINKS.filter((l) => ['linkedin', 'github'].includes(l.id)).map((l) => li(l.label, l.href)).join('')}</ul></section>
</main>
</div>`
}

const RAW_TOKENS = {
  'site.snapshot': snapshotHtml(),
  'site.jsonLd': inlineJson(personJsonLd),
  'theme.ids': inlineJson(THEMES.map((t) => t.id)),
}

/* Fills {{…}} tokens in index.html from src/data/portfolio.js and
   src/theme/themes.js, and emits robots.txt and sitemap.xml, so none of
   them can drift from the source. Unknown tokens fail the build. */
function siteMeta() {
  return {
    name: 'site-meta',
    transformIndexHtml(html, ctx) {
      /* /_vercel/insights/script.js only exists on Vercel, so the dev server
         would log a 404 for it. */
      if (ctx.server) html = html.replace(/<script defer src="\/_vercel\/insights\/script\.js"><\/script>\s*/, '')
      return html.replace(/\{\{([\w.]+)\}\}/g, (token, key) => {
        if (key in RAW_TOKENS) return RAW_TOKENS[key]
        if (key in TOKENS) return escapeHtml(TOKENS[key])
        throw new Error(`index.html: unknown token ${token}`)
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`,
      })
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = PAGES.map((page) => `  <url><loc>${absolute(page)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

/* Swaps one attribute value or element body in the built index.html, and
   fails the build if the tag isn't there exactly once, so a change to
   index.html can't silently leave every page with the home page's tags. */
const swap = (html, pattern, value, label) => {
  const matches = html.match(new RegExp(pattern.source, 'g')) ?? []
  if (matches.length !== 1) throw new Error(`page-html: expected one ${label} in index.html, found ${matches.length}`)
  return html.replace(pattern, (_, open, close) => `${open}${escapeHtml(value)}${close}`)
}

const withMeta = (html, { title, description }, url) => {
  let out = swap(html, /(<title>)[^<]*(<\/title>)/, title, '<title>')
  out = swap(out, /(<meta\s+name="description"\s+content=")[^"]*(")/, description, 'meta description')
  out = swap(out, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, title, 'og:title')
  out = swap(out, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, description, 'og:description')
  out = swap(out, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url, 'og:url')
  return swap(out, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url, 'canonical link')
}

/* The hero portrait preload only helps the home page; elsewhere it spends
   bandwidth on an image the page never shows. */
const HERO_PRELOAD = /\s*<!--[^>]*?LCP[\s\S]*?-->\s*<link\s+rel="preload"\s+as="image"[\s\S]*?\/>/

/* Every route gets its own HTML file with its own title, description,
   canonical and social tags in the raw HTML, so search engines and link
   previews don't see the home page's tags on every page. Vercel serves
   /about from about/index.html; unknown URLs get 404.html with a real 404
   status. The React app boots the same way from any of these files. */
function pageHtml() {
  let outDir = 'dist'
  return {
    name: 'page-html',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    writeBundle() {
      const indexHtml = readFileSync(join(outDir, 'index.html'), 'utf8')
      if (!HERO_PRELOAD.test(indexHtml)) throw new Error('page-html: hero preload not found in index.html')
      for (const page of PAGES) {
        const meta = PAGE_META[metaKeyOf(page)]
        if (!meta) throw new Error(`page-html: no PAGE_META entry for ${page}`)
        let html = withMeta(indexHtml, meta, absolute(page))
        if (page === '/') {
          writeFileSync(join(outDir, 'index.html'), html)
          continue
        }
        html = html.replace(HERO_PRELOAD, '')
        mkdirSync(join(outDir, page.slice(1)), { recursive: true })
        writeFileSync(join(outDir, page.slice(1), 'index.html'), html)
      }
      let notFound = withMeta(indexHtml, PAGE_META.notFound, SITE.url).replace(HERO_PRELOAD, '')
      notFound = notFound
        .replace(/\s*<link\s+rel="canonical"[^>]*>/, '')
        .replace(/(<meta\s+name="description")/, '<meta name="robots" content="noindex" />\n    $1')
      writeFileSync(join(outDir, '404.html'), notFound)
    },
  }
}

/* /llms.txt: a plain-text summary for AI assistants and agentic browsers
   (llmstxt.org), built from the same data as the site. */
const llmsTxt = () =>
  [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.role} based in ${SITE.location}. ${HERO.kicker}.`,
    '',
    '## Pages',
    '',
    ...PAGES.map((page) => {
      const meta = PAGE_META[metaKeyOf(page)]
      return `- [${meta.title}](${absolute(page)}): ${meta.description}`
    }),
    '',
    '## Projects',
    '',
    ...PROJECTS.map((p) => `- ${p.href ? `[${p.title}](${p.href})` : p.title} (${p.type}): ${p.desc}`),
    '',
    '## Experience',
    '',
    ...POSITIONS.map((e) => `- ${e.role}, ${e.company} (${e.period})`),
    '',
    '## Contact',
    '',
    `- Email: ${SITE.email}`,
    ...SOCIAL_LINKS.map((l) => `- ${l.label}: ${l.href}`),
    '',
  ].join('\n')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteMeta(), pageHtml()],
})
