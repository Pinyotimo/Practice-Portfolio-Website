import { useEffect } from 'react';

/* Keeps <title>, meta description, canonical and social tags in step with
   the route during client-side navigation. The built HTML for each route
   already carries the same values (vite.config.js, pageHtml). Pass
   `noindex` for pages search engines should skip, such as the 404. */
export default function usePageMeta({ title, description }, path = '/', { noindex = false } = {}) {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;

    const canonical = document.querySelector('link[rel="canonical"]');
    const url = canonical ? new URL(path, canonical.href).href : null;
    if (canonical) canonical.href = url;

    for (const [property, value] of [
      ['og:title', title],
      ['og:description', description],
      ['og:url', url],
    ]) {
      if (value) document.querySelector(`meta[property="${property}"]`)?.setAttribute('content', value);
    }

    let robots = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex';
    } else {
      robots?.remove();
    }
  }, [title, description, path, noindex]);
}
