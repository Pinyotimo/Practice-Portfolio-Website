import Impact from './Impact';
import Services from './Services';
import Projects from './Projects';
import Contact from './Contact';

/* Everything under the hero, as one lazy chunk: the hero (the mobile LCP)
   doesn't wait on the charts and project grid, and the page makes one JS
   and one CSS request for them instead of four of each. */
export default function BelowFold() {
  return (
    <>
      <Impact />
      <Services />
      <Projects />
      <Contact />
    </>
  );
}
