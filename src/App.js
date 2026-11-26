import React from 'react';
import './App.css';

const PROJECT_ICONS = {
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
    </>
  ),
  shop: (
    <>
      <path d="M3 4h2l2.4 10.2a1.5 1.5 0 0 0 1.5 1.1h8.3a1.5 1.5 0 0 0 1.5-1.1L20 8H6.2" />
      <circle cx="9.5" cy="19.5" r="1.2" />
      <circle cx="17" cy="19.5" r="1.2" />
    </>
  ),
  cake: (
    <>
      <path d="M4 21h16" />
      <path d="M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7" />
      <path d="M5 16c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0" />
      <path d="M12 12V9" />
      <path d="M12 6.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5z" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 9v11" />
    </>
  ),
  hospital: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 7v6M9 10h6" />
      <path d="M10 21v-4h4v4" />
    </>
  ),
  graphics: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 16l-5-5L5 20" />
    </>
  ),
};

function ProjectArt({ icon, label }) {
  return (
    <div className={`project-art project-art--${icon}`}>
      <div className="project-art-window">
        <div className="project-art-bar">
          <span /><span /><span />
          <em>{label}</em>
        </div>
        <div className="project-art-body">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {PROJECT_ICONS[icon]}
          </svg>
          <div className="project-art-lines"><i /><i /></div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>

      {/* NAV */}
      <nav>
        <a className="nav-logo" href="#home">CG</a>
        <ul className="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home" style={{ border: 'none' }}>
        <div className="hero-text">
          <div className="hero-label">Available for opportunities</div>
          <h1 className="hero-name">Carmina<br /><em>Gordula</em></h1>
          <p className="hero-role">Full Stack Developer &nbsp;/&nbsp; UI Engineer</p>
          <p className="hero-bio">
            Developer with a strong foundation in full-stack web development,
            AWS cloud infrastructure, and UI/UX design. Passionate about building
            clean, performant applications from concept to deployment.
          </p>
          <div className="hero-cta">
            <a href="https://drive.google.com/file/d/1fBAViv5-w3PR8uJE1gmfSaxCz7gDdvWW/view?usp=sharing" target="_blank" rel="noreferrer" className="btn btn-primary">Download Resume</a>
            <a href="#experience" className="btn btn-ghost">View work</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-wrapper">
            <div className="avatar-frame">
              <div className="avatar-placeholder">
                <div className="avatar-icon">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="14" r="7" stroke="#c8b89a" strokeWidth="1.5" />
                    <path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="#c8b89a" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="avatar-initials">CG</div>
                <div className="avatar-tag">Developer · Philippines</div>
              </div>
            </div>
            <div className="float-tag ft-1"><span>◆</span>AWS Certified</div>
            <div className="float-tag ft-2"><span>◆</span>React · Laravel</div>
            <div className="float-tag ft-3"><span>◆</span>Full Stack</div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-header">
          <span className="section-num">01</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>
        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-category">🖥️ Frontend</div>
            <div className="skill-tags">
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">Bootstrap</span>
              <span className="skill-tag">Tailwind CSS</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">ReactJS</span>
              <span className="skill-tag">jQuery</span>
              <span className="skill-tag">AJAX</span>
            </div>
          </div>
          <div className="skill-card">
            <div className="skill-category">⚙️ Backend</div>
            <div className="skill-tags">
              <span className="skill-tag">PHP</span>
              <span className="skill-tag">Laravel</span>
              <span className="skill-tag">CodeIgniter</span>
              <span className="skill-tag">NodeJS</span>
              <span className="skill-tag">ExpressJS</span>
            </div>
          </div>
          <div className="skill-card">
            <div className="skill-category">🗄️ Database &amp; Cloud</div>
            <div className="skill-tags">
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">AWS</span>
              <span className="skill-tag">DigitalOcean</span>
            </div>
          </div>
          <div className="skill-card">
            <div className="skill-category">🔗 API &amp; System Architecture</div>
            <div className="skill-tags">
              <span className="skill-tag">RESTful API Design</span>
              <span className="skill-tag">API Integration</span>
              <span className="skill-tag">System Architecture Basics</span>
            </div>
          </div>
          <div className="skill-card">
            <div className="skill-category">🤖 AI Tools</div>
            <div className="skill-tags">
              <span className="skill-tag">Claude</span>
              <span className="skill-tag">ChatGPT</span>
              <span className="skill-tag">Cursor</span>
            </div>
          </div>
          <div className="skill-card">
            <div className="skill-category">🎨 Design &amp; Tools</div>
            <div className="skill-tags">
              <span className="skill-tag">Figma</span>
              <span className="skill-tag">Photoshop</span>
              <span className="skill-tag">Illustrator</span>
              <span className="skill-tag">WordPress</span>
              <span className="skill-tag">Postman</span>
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2 className="section-title">Services</h2>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🎨</div>
            <h3 className="service-title">Graphic Design</h3>
            <ul className="service-list">
              <li>Logos and branded elements</li>
              <li>Business cards, letterhead &amp; envelopes</li>
              <li>Posters, banners and signage</li>
              <li>Social media &amp; digital marketing graphics</li>
            </ul>
          </div>
          <div className="service-card">
            <div className="service-icon">💻</div>
            <h3 className="service-title">Web Development</h3>
            <ul className="service-list">
              <li>Responsive website</li>
              <li>UI/UX design</li>
              <li>Mockup design</li>
              <li>Web application</li>
              <li>Web hosting &amp; deployment</li>
              <li>SEO, GEO &amp; content optimization</li>
            </ul>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3 className="service-title">Mobile Application</h3>
            <ul className="service-list">
              <li>Android &amp; iOS apps with React Native</li>
              <li>Attendance &amp; HR tracking apps</li>
              <li>App UI/UX design</li>
              <li>App store deployment support</li>
            </ul>
          </div>
          <div className="service-card">
            <div className="service-icon">🛠️</div>
            <h3 className="service-title">Maintenance &amp; Support</h3>
            <ul className="service-list">
              <li>Website updates &amp; bug fixes</li>
              <li>Performance optimization</li>
              <li>Server &amp; deployment management</li>
            </ul>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="section-header">
          <span className="section-num">03</span>
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="exp-list">

          {/*
          <div className="exp-item">
            <div className="exp-meta">
              <div className="exp-date">Feb 2023 – Present</div>
              <div className="exp-company">RevenueAds<br />Oklahoma, USA</div>
            </div>
            <div className="exp-content">
              <h3 className="exp-title">💻 Developer</h3>
              <ul className="exp-desc">
                <li>Designed and developed responsive, user-centered front-end interfaces with a strong focus on UI/UX</li>
                <li>Architected and built full-stack features using PHP (CodeIgniter, Laravel), JavaScript, React, AJAX, and jQuery</li>
                <li>Owned end-to-end software delivery — from design and development to deployment and post-launch support</li>
                <li>Provisioned and managed production servers on AWS and DigitalOcean, streamlining deployment workflows</li>
                <li>Designed, optimized, and administered MySQL databases for performance and reliability</li>
                <li>Crafted mockups and graphic design assets that shaped the visual direction of team projects</li>
                <li>Mentored newly hired developers on codebase standards, best practices, and team workflows</li>
                <li>Authored clear technical documentation to support long-term maintainability and team knowledge-sharing</li>
              </ul>
            </div>
          </div>
          */}

          <div className="exp-item">
            <div className="exp-meta">
              <div className="exp-date">Oct 2023 – Present</div>
              <div className="exp-company">Yanhee International Hospital<br />Bangkok, Thailand</div>
            </div>
            <div className="exp-content">
              <h3 className="exp-title">💻 Web Developer &amp; Digital Content Specialist</h3>
              <ul className="exp-desc">
                <li>Build and maintain the hospital website on WordPress with Divi, extended with custom code (PHP, JavaScript, CSS)</li>
                <li>Designed the hospital website from scratch in Figma, then built it out in WordPress</li>
                <li>Develop custom interactive page features and schema markup to improve search visibility</li>
                <li>Manage the hospital's social media platforms, planning and publishing posts</li>
                <li>Create graphic design assets for social media, website banners, and promotions</li>
                <li>Write captions, web content, and blog articles</li>
                <li>Troubleshoot website issues, including plugin conflicts, layout bugs, and performance problems</li>
              </ul>
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-meta">
              <div className="exp-date">2012 – 2015</div>
              <div className="exp-company">Datascope Communication Phils. Inc.<br />Philippines</div>
            </div>
            <div className="exp-content">
              <h3 className="exp-title">🖧 System Administrator</h3>
              <ul className="exp-desc">
                <li>Managed and maintained company systems and network infrastructure</li>
                <li>Provided technical support and ensured uptime of critical systems</li>
                <li>Troubleshot hardware, software, and network issues across the organization</li>
                <li>Created and managed user accounts, logins, and access permissions</li>
                <li>Performed regular data backups and maintained backup servers</li>
                <li>Installed, configured, and maintained workstations and office equipment</li>
                <li>Monitored network security and enforced IT policies</li>
              </ul>
            </div>
          </div>

        </div>
      </section>


      {/* PROJECTS */}
      <section id="projects">
        <div className="section-header">
          <span className="section-num">04</span>
          <h2 className="section-title">Projects</h2>
        </div>
        <div className="projects-grid">
 
          <div className="project-card">
            <div className="project-image">
              <ProjectArt icon="web" label="portfolio" />
              <div className="project-overlay">
                <a href="https://cgordula.github.io/gordula-capstone-1/" target="_blank" rel="noreferrer" className="project-live">↗ Live Demo</a>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">Personal Web Portfolio</h3>
              <div className="project-links">
                <a href="https://github.com/cgordula/gordula-capstone-1" target="_blank" rel="noreferrer" className="project-link">
                  <span>⌥</span> GitHub
                </a>
                <a href="https://cgordula.github.io/gordula-capstone-1/" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Live Demo
                </a>
              </div>
            </div>
          </div>
 
          <div className="project-card">
            <div className="project-image">
              <ProjectArt icon="shop" label="api" />
              <div className="project-overlay">
                <a href="https://ecommerce-capstone-2-gordula.onrender.com/products" target="_blank" rel="noreferrer" className="project-live">↗ Live Demo</a>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">Ecommerce Backend API</h3>
              <div className="project-links">
                <a href="https://gitlab.com/batch-211-carmina/capstone-2-gordula" target="_blank" rel="noreferrer" className="project-link">
                  <span>⌥</span> GitLab
                </a>
                <a href="https://ecommerce-capstone-2-gordula.onrender.com/products" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Live Demo
                </a>
              </div>
            </div>
          </div>
 
          <div className="project-card">
            <div className="project-image">
              <ProjectArt icon="cake" label="shop" />
              <div className="project-overlay">
                <a href="https://carmaj-swittut-cakeshop.vercel.app/" target="_blank" rel="noreferrer" className="project-live">↗ Live Demo</a>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">Cake Online Shop</h3>
              <div className="project-links">
                <a href="https://gitlab.com/batch-211-carmina/capstone-3-gordula" target="_blank" rel="noreferrer" className="project-link">
                  <span>⌥</span> GitLab
                </a>
                <a href="https://carmaj-swittut-cakeshop.vercel.app/" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Live Demo
                </a>
              </div>
            </div>
          </div>
 
          <div className="project-card">
            <div className="project-image">
              <ProjectArt icon="layout" label="ui design" />
              <div className="project-overlay">
                <a href="https://www.figma.com/proto/4EIm1kZ4TO6os9QQOEAM7e/Datagenetx?node-id=1-2&starting-point-node-id=32%3A70" target="_blank" rel="noreferrer" className="project-live">↗ Live Demo</a>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">Company Web App — UI Design Mockup</h3>
              <div className="project-links">
                <a href="https://www.figma.com/" target="_blank" rel="noreferrer" className="project-link">
                  <span>⌥</span> Figma
                </a>
                <a href="https://www.figma.com/proto/4EIm1kZ4TO6os9QQOEAM7e/Datagenetx?node-id=1-2&starting-point-node-id=32%3A70" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Live Demo
                </a>
              </div>
            </div>
          </div>
 
          <div className="project-card">
            <div className="project-image">
              <ProjectArt icon="hospital" label="ui design" />
              <div className="project-overlay">
                <a href="https://www.figma.com/proto/ofp0fN24GKrycxeNpv6sAI/Yanhee-International-Hospital?node-id=1-2" target="_blank" rel="noreferrer" className="project-live">↗ Live Demo</a>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">Hospital Website — UI Design Mockup</h3>
              <div className="project-links">
                <a href="https://www.figma.com/" target="_blank" rel="noreferrer" className="project-link">
                  <span>⌥</span> Figma
                </a>
                <a href="https://www.figma.com/proto/ofp0fN24GKrycxeNpv6sAI/Yanhee-International-Hospital?node-id=1-2" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Live Demo
                </a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <ProjectArt icon="graphics" label="graphics" />
              <div className="project-overlay">
                <a href="https://drive.google.com/file/d/1DqtCz6xcQLPSrm2IMUDmiDqZ7htdBqPn/view?usp=sharing" target="_blank" rel="noreferrer" className="project-live">↗ Live Demo</a>
              </div>
            </div>
            <div className="project-info">
              <h3 className="project-title">Graphic Design Samples</h3>
              <div className="project-links">
                <a href="https://drive.google.com/file/d/1DqtCz6xcQLPSrm2IMUDmiDqZ7htdBqPn/view?usp=sharing" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Sample 1
                </a>
                <a href="https://drive.google.com/file/d/1HKx7jZjqTlV6MlRZbWKeDSaX_NuDLk4L/view?usp=sharing" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Sample 2
                </a>
                <a href="https://drive.google.com/file/d/1E_nDvBuXa8jiOtoN0TfcAxE_352rLbN0/view?usp=sharing" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Sample 3
                </a>
                <a href="https://drive.google.com/file/d/1iSKliRpCS1gDXOe5Dk4gd-eWDjUA5H5e/view?usp=sharing" target="_blank" rel="noreferrer" className="project-link project-link-primary">
                  ↗ Sample 4
                </a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <img src={`${process.env.PUBLIC_URL}/attendance-app.png`} alt="Attendance App sign-in screen" className="project-img" />
            </div>
            <div className="project-info">
              <h3 className="project-title">Attendance App</h3>
              <p className="project-desc">Mobile attendance tracking app built with React Native for employee check-in/check-out and attendance records.</p>
              <div className="project-status">Private project</div>
            </div>
          </div>
        </div>

      {/* EDUCATION */}
      </section>
      <section id="education">
        <div className="section-header">
          <span className="section-num">05</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </div>
        <div className="edu-grid">
          <div className="edu-card">
            <div className="edu-year">2006 – 2011</div>
            <div className="edu-degree">BS in Computer Engineering</div>
            <div className="edu-school">International Electronics and Technical Institute (IETI)</div>
          </div>
          <div className="edu-card">
            <div className="edu-year">Sep – Dec 2022</div>
            <div className="edu-degree">Full Stack Software Development</div>
            <div className="edu-school">Zuitt Learning Institute (Coding Bootcamp)</div>
          </div>
          <div className="edu-card">
            <div className="edu-year">Mar – Jun 2022</div>
            <div className="edu-degree">AWS re/Start Program</div>
            <div className="edu-school">Edukasyon.PH</div>
          </div>
          <div className="edu-card">
            <div className="edu-year">Issued Jul 2022</div>
            <div className="edu-degree">AWS Certified Cloud Practitioner</div>
            <div className="edu-school">Amazon Web Services (AWS)<br />Official certification in cloud fundamentals</div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner">
          <div className="contact-text">
            <h2 className="big-text">Let's build<br /><em>something</em><br />together.</h2>
            <p>Open to full-time, contract, or freelance roles in full-stack development, front-end engineering, or cloud infrastructure.</p>
            <a href="mailto:carminagordula@gmail.com" className="btn btn-primary">Send an email</a>
          </div>
          <div className="contact-links">
            <a href="mailto:carminagordula@gmail.com" className="contact-link">
              <div className="contact-link-icon">@</div>
              <div className="contact-link-info">
                <div className="contact-link-label">Email</div>
                <div className="contact-link-value">carminagordula@gmail.com</div>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/carmina-gordula-14a92773" target="_blank" rel="noreferrer" className="contact-link">
              <div className="contact-link-icon">in</div>
              <div className="contact-link-info">
                <div className="contact-link-label">LinkedIn</div>
                <div className="contact-link-value">carmina-gordula-14a92773</div>
              </div>
            </a>
            <a href="https://cgordula.github.io/react-personal-portfolio/" target="_blank" rel="noreferrer" className="contact-link">
              <div className="contact-link-icon">↗</div>
              <div className="contact-link-info">
                <div className="contact-link-label">Portfolio</div>
                <div className="contact-link-value">cgordula.github.io</div>
              </div>
            </a>
            <div className="contact-link" style={{ cursor: 'default' }}>
              <div className="contact-link-icon">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" />
                  <path d="M7 4v3l2 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
              <div className="contact-link-info">
                <div className="contact-link-label">Location</div>
                <div className="contact-link-value">Philippines · Remote-friendly</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Carmina Gordula</p>
        <p>Developer · Philippines</p>
      </footer>

    </div>
  );
}

export default App;