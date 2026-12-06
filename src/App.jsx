import { useEffect, useRef, useState } from 'react';
import { About, Contact, Header, Hero, SelectedWork } from './Sections.jsx';
import { ProjectArchive } from './ProjectArchive.jsx';
import { mountPageEffects } from './effects.js';
import { mountSky } from './sky.js';

export function App() {
  const canvas = useRef(null);
  const sky = useRef(null);
  const [interactive, setInteractive] = useState(false);
  const [canPause, setCanPause] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const removePageEffects = mountPageEffects(canvas.current.parentElement);
    const background = mountSky(canvas.current, setCanPause);
    sky.current = background;
    setInteractive(true);
    return () => {
      removePageEffects();
      background?.dispose();
      sky.current = null;
    };
  }, []);

  useEffect(() => {
    sky.current?.setPaused(paused);
  }, [paused]);

  return (
    <>
      <canvas className="night-sky" aria-hidden="true" ref={canvas} />
      <a className="skip" href="#continut">Skip to content</a>
      <Header />
      <main id="continut">
        <Hero />
        <div className="shell">
          <SelectedWork />
          <ProjectArchive interactive={interactive} />
          <About />
          <Contact />
        </div>
      </main>
      <footer className="shell footer flex items-center justify-between">
        <p>Mera Darius</p>
        <div className="footer-actions flex flex-wrap items-center justify-end">
          <button className="motion-control" type="button" aria-pressed={paused} hidden={!canPause} onClick={() => setPaused((value) => !value)}>
            Pause animations
          </button>
          <a className="text-link" href="#sus">Back to top</a>
        </div>
      </footer>
    </>
  );
}
