import { useState } from 'react';

// The trait card cycles through these titles.
const SOFT_SKILLS = [
  'Collaboration',
  'Communication',
  'Problem Solving',
  'Adaptability',
  'Time Management',
  'Design Thinking',
  'Leadership',
  'Attention to Detail',
];

export default function About() {
  const [traitIndex, setTraitIndex] = useState(0);

  const showNextTrait = () => {
    setTraitIndex((prev) => (prev + 1) % SOFT_SKILLS.length);
  };

  const handleTraitKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showNextTrait();
    }
  };

  return (
    <section id="about" className="about section">
      <div className="container section-title">
        <span className="eyebrow">About Me</span>
        <h2 className="about-kicker">Problem Solver. Digital Generalist.<span className="blink-caret">|</span></h2>
      </div>

      <div className="container">
        <div className="about-profile-row">
          <img
            src="/assets/img/my-profile-img.jpg"
            className="about-avatar"
            alt="Chheang Samnang"
            width="1102"
            height="1417"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h3 className="about-name">
              Chheang Samnang <i className="bi bi-patch-check-fill about-verified"></i>
            </h3>
            <div className="about-meta-row">
              <div>
                <strong>15+</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>1 yr</strong>
                <span>Experience</span>
              </div>
              <div>
                <strong>2028</strong>
                <span>BSc Graduating</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-body-row">
          <div className="about-body-text">
            <p>
              I am a Computer Science student focused on full-stack web engineering and modern digital solutions.
              With hands-on experience building end-to-end e-commerce and management platforms,
              I emphasize responsive interfaces, maintainable architecture, and intuitive user experiences.
            </p>
            <p>
              My work spans designing secure RESTful backends, database models, payment gateway integrations,
              and comprehensive admin dashboards built to streamline daily operations. Driven by curiosity and practical problem-solving,
              I continuously bridge classroom theory with production-ready software.
            </p>
            <p>
              Curious about my milestones and projects? Let&apos;s review my portfolio!
            </p>

            <div className="currently-row">
              <div className="currently-item">
                <span className="icon-box"><i className="bi bi-code-slash"></i></span>
                <div>
                  <h5>Building</h5>
                  <p>Full-Stack &amp; Scalable Apps</p>
                </div>
              </div>
              <div className="currently-item">
                <span className="icon-box"><i className="bi bi-search"></i></span>
                <div>
                  <h5>Exploring</h5>
                  <p>Software Architecture &amp; QA</p>
                </div>
              </div>
              <div className="currently-item">
                <span className="icon-box"><i className="bi bi-rocket-takeoff"></i></span>
                <div>
                  <h5>Learning</h5>
                  <p>Cloud &amp; DevOps Workflows</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="about-trait-card"
            onClick={showNextTrait}
            onKeyDown={handleTraitKeyDown}
            role="button"
            tabIndex={0}
            aria-label={`Trait: ${SOFT_SKILLS[traitIndex]}. Activate to show the next trait.`}
          >
            <span className="about-trait-label">Trait</span>
            <span key={traitIndex} className="about-trait-word" aria-live="polite">
              {SOFT_SKILLS[traitIndex]}
              <span className="about-trait-sparkle" aria-hidden="true">✦</span>
            </span>

            {/* dots row — purely visual */}
            <div className="about-trait-dots" aria-hidden="true">
              {SOFT_SKILLS.map((_, i) => (
                <span
                  key={i}
                  className={`about-trait-dot ${i === traitIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
