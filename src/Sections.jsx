function Header() {
  return (
    <header className="site-header">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="shell header-inner flex items-center justify-between">
        <a className="brand" href="#sus" aria-label="Mera Darius, începutul paginii"><span className="brand-mark" aria-hidden="true">md</span>{' '}Mera Darius</a>
        <nav className="flex items-center" aria-label="Navigare principală">
          <a href="#proiecte">Proiecte</a>
          <a href="#despre">Despre</a>
          <a href="#contact">Contact</a>
          <a className="header-github inline-flex items-center" href="https://github.com/meradarius299"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.5-1.3-1.24-1.64-1.24-1.64-1-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.71-1.48-2.5-.29-5.12-1.25-5.12-5.56 0-1.22.44-2.23 1.15-3.02-.11-.3-.5-1.43.11-2.98 0 0 .94-.3 3.1 1.15A10.7 10.7 0 0 1 12 6.17c.95 0 1.9.13 2.8.38 2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.69.12 2.98.71.79 1.14 1.8 1.14 3.02 0 4.32-2.63 5.27-5.14 5.55.4.36.77 1.03.77 2.08v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" /></svg>GitHub</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="sus" aria-labelledby="nume">
      <div className="shell hero-copy">
        <p className="eyebrow"><span className="rule" aria-hidden="true" />MERA DARIUS <span className="separator" aria-hidden="true">/</span> CLUJ-NAPOCA</p>
        <h1 id="nume" aria-label="Construiesc aplicații, de la date la interfață."><span className="hero-word">Construiesc</span>{' '}<span className="hero-word">aplicații,</span><br />
          <span className="hero-word">de la</span>{' '}<em className="hero-word">date</em>{' '}<em className="hero-word">la interfață.</em></h1>
        <p className="intro">Studiez informatica la Universitatea Tehnică din Cluj-Napoca. Lucrez cu Java și Spring Boot pentru backend, React pentru interfețe și SQL pentru date.</p>
        <div className="hero-actions flex flex-wrap">
          <a className="button primary" href="#proiecte">Explorează proiectele</a>
          <a className="button secondary" href="https://github.com/meradarius299">Profil GitHub</a>
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section className="work" id="proiecte" aria-labelledby="work-title">
      <div className="section-head flex justify-between" data-reveal>
        <div><p className="eyebrow"><span className="rule" aria-hidden="true" />PORTOFOLIU GITHUB</p><h2 id="work-title">Proiecte selectate</h2></div>
        <a className="text-link" href="#arhiva">Toate proiectele</a>
      </div>

      <article className="featured" data-reveal aria-labelledby="featured-title">
        <div className="feature-copy">
          <p className="eyebrow">JAVA · SPRING BOOT · GOOGLE MAPS 3D</p>
          <h3 id="featured-title">Hidden<em>Gem</em></h3>
          <p>HiddenGem te ajută să descoperi locuri mai puțin cunoscute și poveștile lor. Pe globul 3D poți roti și înclina camera, apoi poți selecta un loc ca să-l vezi de aproape.</p>
          <a className="text-link" href="https://github.com/meradarius299/HiddenGem">Codul HiddenGem pe GitHub</a>
        </div>
        <div className="feature-art" aria-hidden="true">
          <div className="map-terrain" />
          <div className="map-grid" />
          <div className="map-scan" />
          <div className="map-frame" />
          <div className="map-marker"><i /></div>
          <div className="map-point map-point-a" />
          <div className="map-point map-point-b" />
          <div className="map-label">HiddenGem <small>Ilustrație topografică</small></div>
        </div>
      </article>

      <article className="featured featured-alt" data-reveal aria-labelledby="property-title">
        <div className="feature-copy">
          <p className="eyebrow">REACT · SPRING BOOT · POSTGRESQL</p>
          <h3 id="property-title">Property <em>Management</em></h3>
          <p>O aplicație pentru administrarea proprietăților. Interfața React comunică cu un API Spring Boot, iar datele sunt stocate în PostgreSQL.</p>
          <a className="text-link" href="https://github.com/meradarius299/property-management">Codul Property Management pe GitHub</a>
        </div>
        <div className="system-art">
          <div className="system-glow" aria-hidden="true" />
          <p>Arhitectura aplicației</p>
          <ol>
            <li><span>Interfață</span><strong>React</strong></li>
            <li><span>API</span><strong>Spring Boot</strong></li>
            <li><span>Bază de date</span><strong>PostgreSQL</strong></li>
          </ol>
        </div>
      </article>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="despre" data-reveal aria-labelledby="about-title">
      <div className="about-copy">
        <p className="eyebrow"><span className="rule" aria-hidden="true" />DESPRE MINE</p>
        <h2 id="about-title">Mera Darius</h2>
        <p>Sunt student la informatică la Universitatea Tehnică din Cluj-Napoca. Proiectele mele includ aplicații web full-stack, simulări în Java și baze de date relaționale.</p>
      </div>
      <dl className="stack">
        <div><dt>Backend</dt><dd>Java, Spring Boot</dd></div>
        <div><dt>Frontend</dt><dd>React, JavaScript</dd></div>
        <div><dt>Date</dt><dd>PostgreSQL, T-SQL</dd></div>
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" data-reveal aria-labelledby="contact-title">
      <h2 id="contact-title">Hai să vorbim.</h2>
      <p>Găsești proiectele și activitatea mea pe GitHub.</p>
      <a className="button primary" href="https://github.com/meradarius299">@meradarius299</a>
    </section>
  );
}

export { Header, Hero, SelectedWork, About, Contact };
