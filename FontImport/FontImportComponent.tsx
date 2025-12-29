import * as React from 'react';
export interface IFontImportProps {
  fonts:Array<Font>
}

export type Font ={
  name: string;
  url: string;
}

export class FontImportComponent extends React.Component<IFontImportProps> {
  constructor(props: IFontImportProps) {
    super(props);
  }

  /**
   * Renders the the style tag with the font definitions
   * @returns react node with the style information
   */
  public render(): React.ReactNode {
    const projects = [
      {
        title: 'Cinematic Product Launch',
        description: 'High-impact reveal sequence with immersive light studies and kinetic typography.',
        image: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=80',
        tag: 'Motion Direction'
      },
      {
        title: 'Luxury Experience Platform',
        description: 'A refined web presence for a global brand, optimized for 60fps storytelling.',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        tag: 'Experience Design'
      },
      {
        title: 'Immersive Data Narrative',
        description: 'Fluid data visualization layered with cinematic transitions and dramatic focus shifts.',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        tag: 'Interactive Storytelling'
      }
    ];

    return (
      <div className="portfolio-root">
        <style>
          {this.props.fonts.map((font:Font)=>{
            return `@font-face {font-family: ${font.name};src: url(${font.url});}`;
          }).concat('')}
          {`
            :root {
              --ink: #07080c;
              --obsidian: #0b0d13;
              --noir: #0f1219;
              --steel: #9aa2b1;
              --mist: rgba(255,255,255,0.7);
              --light: rgba(255,255,255,0.92);
              --accent: #8dd1ff;
              --accent-2: #caa9ff;
              --line: rgba(255,255,255,0.1);
              --glow: 0 0 60px rgba(141, 209, 255, 0.25);
              --font-display: ${this.props.fonts[0]?.name || 'Helvetica Neue'};
            }

            * {
              box-sizing: border-box;
            }

            .portfolio-root {
              font-family: var(--font-display), "Inter", "Helvetica Neue", sans-serif;
              color: var(--light);
              background: radial-gradient(circle at top, rgba(40, 45, 70, 0.4), transparent 55%),
                linear-gradient(180deg, var(--ink) 0%, var(--obsidian) 55%, #060608 100%);
              min-height: 100vh;
              display: flex;
              flex-direction: column;
              overflow-x: hidden;
              position: relative;
            }

            .ambient-glow {
              position: absolute;
              inset: 0;
              background: radial-gradient(circle at 20% 20%, rgba(141, 209, 255, 0.18), transparent 45%),
                radial-gradient(circle at 80% 0%, rgba(202, 169, 255, 0.2), transparent 40%),
                radial-gradient(circle at 50% 80%, rgba(118, 221, 255, 0.12), transparent 50%);
              pointer-events: none;
              z-index: 0;
            }

            header {
              position: sticky;
              top: 0;
              z-index: 20;
              backdrop-filter: blur(18px);
              background: rgba(8, 10, 15, 0.82);
              border-bottom: 1px solid var(--line);
            }

            .nav {
              display: flex;
              align-items: center;
              justify-content: space-between;
              max-width: 1200px;
              margin: 0 auto;
              padding: 18px 28px;
            }

            .nav-brand {
              font-size: 18px;
              letter-spacing: 0.16em;
              text-transform: uppercase;
              color: var(--light);
            }

            .nav-links {
              display: flex;
              gap: 24px;
              font-size: 14px;
              color: var(--mist);
            }

            .nav-links a {
              color: inherit;
              text-decoration: none;
              position: relative;
              padding-bottom: 4px;
            }

            .nav-links a::after {
              content: "";
              position: absolute;
              left: 0;
              bottom: 0;
              width: 100%;
              height: 1px;
              background: linear-gradient(90deg, var(--accent), transparent);
              transform: scaleX(0);
              transform-origin: left;
              transition: transform 0.4s ease;
            }

            .nav-links a:hover::after {
              transform: scaleX(1);
            }

            .hero {
              position: relative;
              z-index: 1;
              padding: 120px 28px 90px;
              max-width: 1200px;
              margin: 0 auto;
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
              gap: 40px;
              align-items: center;
            }

            .hero h1 {
              font-size: clamp(2.4rem, 4vw, 4rem);
              line-height: 1.1;
              margin-bottom: 20px;
              color: var(--light);
            }

            .hero p {
              color: var(--mist);
              font-size: 1rem;
              line-height: 1.7;
              max-width: 520px;
            }

            .hero-cta {
              margin-top: 32px;
              display: flex;
              gap: 16px;
              flex-wrap: wrap;
            }

            .btn {
              padding: 12px 22px;
              border-radius: 999px;
              text-transform: uppercase;
              font-size: 12px;
              letter-spacing: 0.2em;
              border: 1px solid rgba(255,255,255,0.15);
              color: var(--light);
              background: transparent;
              transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
              text-decoration: none;
            }

            .btn.primary {
              background: linear-gradient(120deg, rgba(141, 209, 255, 0.18), rgba(202, 169, 255, 0.25));
              box-shadow: var(--glow);
              border-color: rgba(141, 209, 255, 0.4);
            }

            .btn:hover {
              transform: translateY(-2px);
              box-shadow: 0 20px 50px rgba(0,0,0,0.4);
              border-color: rgba(255,255,255,0.3);
            }

            .hero-panel {
              border: 1px solid var(--line);
              border-radius: 24px;
              padding: 32px;
              background: rgba(12, 15, 22, 0.72);
              box-shadow: 0 40px 80px rgba(0, 0, 0, 0.45);
              display: grid;
              gap: 18px;
              animation: float 8s ease-in-out infinite;
            }

            .hero-panel span {
              font-size: 14px;
              color: var(--steel);
              text-transform: uppercase;
              letter-spacing: 0.2em;
            }

            .hero-panel h2 {
              font-size: 24px;
              margin: 0;
            }

            .metrics {
              display: grid;
              grid-template-columns: repeat(3, minmax(0, 1fr));
              gap: 20px;
              margin-top: 24px;
            }

            .metric {
              padding: 18px;
              border-radius: 16px;
              background: rgba(255,255,255,0.04);
              border: 1px solid var(--line);
              transition: transform 0.4s ease, background 0.4s ease;
            }

            .metric:hover {
              transform: translateY(-6px);
              background: rgba(141, 209, 255, 0.08);
            }

            .metric h3 {
              margin: 0;
              font-size: 20px;
            }

            .metric p {
              margin: 6px 0 0;
              color: var(--steel);
              font-size: 12px;
            }

            section {
              position: relative;
              z-index: 1;
              padding: 80px 28px;
              max-width: 1200px;
              margin: 0 auto;
            }

            .section-label {
              font-size: 12px;
              letter-spacing: 0.3em;
              text-transform: uppercase;
              color: var(--accent);
              margin-bottom: 16px;
            }

            .section-title {
              font-size: clamp(1.8rem, 3vw, 2.6rem);
              margin-bottom: 24px;
            }

            .about-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
              gap: 24px;
            }

            .about-card {
              padding: 24px;
              border-radius: 18px;
              background: rgba(12, 14, 20, 0.78);
              border: 1px solid var(--line);
              transition: transform 0.4s ease, border-color 0.4s ease;
            }

            .about-card:hover {
              transform: translateY(-8px);
              border-color: rgba(141, 209, 255, 0.4);
            }

            .projects-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
              gap: 26px;
            }

            .project-card {
              position: relative;
              overflow: hidden;
              border-radius: 24px;
              border: 1px solid var(--line);
              background: rgba(9, 11, 16, 0.92);
              transition: transform 0.5s ease;
            }

            .project-card::before {
              content: "";
              position: absolute;
              inset: 0;
              background: linear-gradient(120deg, rgba(141, 209, 255, 0.2), transparent 60%);
              opacity: 0;
              transition: opacity 0.5s ease;
            }

            .project-card:hover {
              transform: translateY(-10px);
            }

            .project-card:hover::before {
              opacity: 1;
            }

            .project-image {
              height: 240px;
              overflow: hidden;
              position: relative;
            }

            .project-image img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              transform: scale(1.05);
              transition: transform 0.7s ease;
            }

            .project-card:hover .project-image img {
              transform: scale(1.12);
            }

            .project-body {
              padding: 24px;
              display: grid;
              gap: 12px;
            }

            .project-tag {
              font-size: 12px;
              color: var(--accent);
              text-transform: uppercase;
              letter-spacing: 0.2em;
            }

            .project-body p {
              color: var(--mist);
              margin: 0;
            }

            .footer {
              border-top: 1px solid var(--line);
              padding: 40px 28px 60px;
              text-align: center;
              color: var(--steel);
              font-size: 13px;
            }

            .marquee {
              display: flex;
              gap: 32px;
              white-space: nowrap;
              overflow: hidden;
              border-top: 1px solid var(--line);
              border-bottom: 1px solid var(--line);
              padding: 18px 0;
              color: var(--mist);
              font-size: 13px;
            }

            .marquee span {
              display: inline-block;
              animation: slide 14s linear infinite;
            }

            @keyframes slide {
              0% { transform: translateX(0); }
              100% { transform: translateX(-100%); }
            }

            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-12px); }
            }

            @media (max-width: 768px) {
              .nav {
                flex-direction: column;
                gap: 12px;
              }
              .metrics {
                grid-template-columns: 1fr;
              }
            }
          `}
        </style>

        <div className="ambient-glow" />

        <header>
          <div className="nav">
            <div className="nav-brand">Joseph Dov Kohan</div>
            <nav className="nav-links">
              <a href="#work">Work</a>
              <a href="#expertise">Expertise</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </header>

        <main>
          <section className="hero" id="work">
            <div>
              <div className="section-label">Portfolio</div>
              <h1>Motion-led digital experiences shaped with cinematic precision.</h1>
              <p>
                Joseph Dov Kohan blends product vision, interaction design, and storytelling to craft premium
                interfaces that feel alive. Inspired by his award-winning work, each experience is engineered
                for fluid, 60fps motion and dramatic lighting.
              </p>
              <div className="hero-cta">
                <a className="btn primary" href="#projects">Explore Projects</a>
                <a className="btn" href="#contact">Start a Collaboration</a>
              </div>
            </div>
            <div className="hero-panel">
              <span>Design Direction</span>
              <h2>Craft-driven transitions, premium digital presence, and bold motion choreography.</h2>
              <div className="metrics">
                <div className="metric">
                  <h3>12+</h3>
                  <p>Years leading motion strategy</p>
                </div>
                <div className="metric">
                  <h3>45</h3>
                  <p>Global product launches</p>
                </div>
                <div className="metric">
                  <h3>60fps</h3>
                  <p>Performance-first animation</p>
                </div>
              </div>
            </div>
          </section>

          <div className="marquee">
            <span>Experience Design • Motion Direction • Product Strategy • Cinematic UI • Storytelling • Premium Experiences •</span>
          </div>

          <section id="expertise">
            <div className="section-label">Expertise</div>
            <div className="section-title">Elevating brands through immersive storytelling.</div>
            <div className="about-grid">
              <div className="about-card">
                <h3>Vision &amp; Strategy</h3>
                <p>Guiding leadership teams toward high-impact digital narratives that align business and creative goals.</p>
              </div>
              <div className="about-card">
                <h3>Motion Craft</h3>
                <p>Designing fluid, performance-first transitions that feel cinematic and effortlessly responsive.</p>
              </div>
              <div className="about-card">
                <h3>Premium Interaction</h3>
                <p>Building layered, immersive interfaces that evoke depth, lighting, and dimensionality.</p>
              </div>
            </div>
          </section>

          <section id="projects">
            <div className="section-label">Featured Projects</div>
            <div className="section-title">Signature work with refined motion storytelling.</div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                  </div>
                  <div className="project-body">
                    <div className="project-tag">{project.tag}</div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="contact">
            <div className="section-label">Let’s Collaborate</div>
            <div className="section-title">Ready to design a cinematic digital experience?</div>
            <p>
              Reach out to build a premium portfolio experience inspired by Joseph’s signature motion-led
              storytelling and craft-driven execution.
            </p>
            <div className="hero-cta">
              <a className="btn primary" href="mailto:hello@yosidov.com">Schedule a Creative Call</a>
              <a className="btn" href="https://www.linkedin.com/in/joseph-dov-kohan/">Connect on LinkedIn</a>
            </div>
          </section>
        </main>

        <footer className="footer">
          © 2024 Joseph Dov Kohan. Crafted with cinematic motion &amp; refined detail.
        </footer>
      </div>
    );
  }
}
