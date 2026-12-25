import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

/* Only CV visitors download the CV page and its print styles. */
const Cv = lazy(() => import('./components/Cv'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Shared Navbar + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {/* Services now lives on About; Vercel also redirects /services. */}
          <Route path="/services" element={<Navigate to="/about#services" replace />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* The CV is a printable document with its own bar. */}
        <Route
          path="/cv"
          element={
            <Suspense fallback={null}>
              <Cv />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
