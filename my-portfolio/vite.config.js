import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { THEMES } from './src/theme/themes.js'
import { ABOUT, CERTIFICATIONS, CONTACT_DETAILS, EDUCATION, HACKATHONS, HERO, NAV_LINKS, POSITIONS, PROJECTS, SERVICES, SITE, SKILLS, SOCIAL_LINKS } from './src/data/portfolio.js'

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
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteMeta()],
})
