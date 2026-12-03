import { useEffect } from 'react';

/* Gives each route its own <title>, meta description and canonical URL. */
export default function usePageMeta({ title, description }, path = '/') {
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
    if (canonical) canonical.href = new URL(path, canonical.href).href;

    for (const [property, value] of [
      ['og:title', title],
      ['og:description', description],
    ]) {
      document.querySelector(`meta[property="${property}"]`)?.setAttribute('content', value);
    }
  }, [title, description, path]);
}
