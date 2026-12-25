import { Link } from 'react-router-dom';
import { PAGE_META } from '../data/portfolio';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta(PAGE_META.notFound, '/', { noindex: true });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-brand-deep px-6 text-center text-white">
      <p className="font-heading text-8xl font-bold text-brand-accent-light sm:text-9xl">404</p>
      <h1 className="mt-4 text-3xl font-bold text-white">Page not found</h1>
      <p className="mt-3 max-w-md text-white/80">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </main>
  );
}
