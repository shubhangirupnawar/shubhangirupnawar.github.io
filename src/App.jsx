import { useState, useEffect, useRef } from "react";
import "./App.css";

const getMailHref = () =>
  /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ? "mailto:shubhangirupnawar5@gmail.com"
    : "https://mail.google.com/mail/?view=cm&to=shubhangirupnawar5@gmail.com";

const NAV_LINKS = ["About", "Experience", "Projects", "Skills", "Contact"];

const STATS = [
  { number: "1+", label: "Years of Experience" },
  { number: "9", label: "Projects Built" },
  { number: "3", label: "Domains: Full Stack, Data & AI" },
  { number: "4", label: "Industry Certifications" },
];

const KEY_ACHIEVEMENTS = [
  "Built 9 projects across full stack, data automation and AI, using Python, FastAPI, React, Next.js, Node.js and MongoDB.",
  "Owned data pipelines from extraction through validation, ensuring the data delivered was clean and consistent.",
  "Integrated the Google Gemini API for numeric extraction and brand URL validation in the Eccho-Tracker social media analytics app.",
  "Implemented JWT authentication, bcrypt password hashing and role-based access control with automatic stock deduction in an e-commerce platform.",
];

const CERTIFICATIONS = [
  "IBM Certification (IBM)",
  "Google Cloud Certification (Google Cloud)",
  "ISO Certification (ISO)",
  "Infosys Springboard (Infosys)",
];

const SPOKEN_LANGUAGES = ["English", "Hindi", "Marathi"];

const EXPERIENCE_GROUPS = [
  {
    title: "Web Scraping & Data Automation",
    bullets: [
      "Developed automated Python scripts to collect structured data from multiple websites with varying page structures and formats.",
    ],
  },
  {
    title: "Data Pipelines & Platform",
    bullets: [
      "Owned data pipelines from extraction through validation, ensuring the data delivered was clean and consistent.",
      "Contributed to a platform to store, retrieve and visualize extracted data for downstream use.",
    ],
  },
  {
    title: "Engineering Practices",
    bullets: [
      "Followed version control workflows (Git) and company data-security guidelines.",
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    icon: "📡",
    title: "Eccho-Tracker (Social Follower Tracker)",
    tag: ["FastAPI", "React", "Supabase (PostgreSQL)", "Google Gemini API"],
    desc: "Full-stack echo/mention tracker with a FastAPI backend, React frontend and Supabase database for brand follower reporting.",
    bullets: [
      "Built FastAPI REST APIs to scrape social media follower counts, using Gemini AI for numeric extraction and brand URL validation.",
      "Stored monthly and 15th / end-of-month snapshots in Supabase (PostgreSQL) to support trend reporting.",
      "Developed a responsive React dashboard with comparison graphs, history logs and Excel export of brand reports.",
      "Optimized API response times and structured data models for scalable operations.",
    ],
    github: "https://github.com/shubhangirupnawar/eccho-tracker",
    demo: "https://github.com/shubhangirupnawar/eccho-tracker",
    accent: "#8b5cf6",
  },
  {
    id: 2,
    icon: "⛏️",
    title: "Ecom Review Miner (Review Scraper)",
    tag: ["Python", "Web Scraping", "Git"],
    desc: "Review scraper for e-commerce platforms, collecting product reviews from BigBasket and Flipkart.",
    bullets: [
      "Built a Python scraper that extracts customer reviews from BigBasket and Flipkart product pages for analysis.",
      "Demonstrates web scraping and structured data collection across two major e-commerce platforms.",
    ],
    github: "https://github.com/shubhangirupnawar/bb-fk-scraper",
    demo: "https://github.com/shubhangirupnawar/bb-fk-scraper",
    accent: "#06b6d4",
  },
  {
    id: 3,
    icon: "🛒",
    title: "Waterproofing Quick-Patch (E-Commerce Platform)",
    tag: ["Next.js (App Router)", "Node.js", "Express.js", "MongoDB", "JWT"],
    desc: "On-demand store for roof patch kits, rubber sprays, sealing tapes and hydraulic cement for urgent monsoon ceiling leaks.",
    bullets: [
      "Built responsive, mobile-first Next.js pages (home, product listing with category and search filters, cart, login/register) using reusable components and Tailwind CSS.",
      "Developed Express.js REST APIs with MongoDB (Mongoose) for authentication, products and orders, using controllers, routes and middleware.",
      "Implemented JWT authentication with bcrypt password hashing and role-based access (user / admin); built order management with automatic stock deduction, validation and centralized error handling.",
    ],
    github: "https://github.com/shubhangirupnawar",
    demo: "https://github.com/shubhangirupnawar",
    accent: "#10b981",
  },
];

const SKILLS_GROUPS = [
  {
    title: "Languages",
    icon: "💻",
    items: ["Python", "JavaScript"],
  },
  {
    title: "Frontend",
    icon: "🎨",
    items: ["HTML", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    icon: "⚙️",
    items: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs"],
  },
  {
    title: "Database",
    icon: "🗄️",
    items: ["Supabase (PostgreSQL)", "MongoDB"],
  },
  {
    title: "Automation & Data",
    icon: "🔄",
    items: ["Web Scraping", "Data Pipelines", "Data Validation", "Data Visualization", "Google Sheets API"],
  },
  {
    title: "AI & APIs",
    icon: "🤖",
    items: ["Google Gemini API", "OpenAI Whisper", "Sarvam STT"],
  },
  {
    title: "Security & Concepts",
    icon: "🔐",
    items: ["JWT Authentication", "Role-Based Access Control", "bcrypt", "OOP", "Version Control"],
  },
  {
    title: "Tools",
    icon: "🛠️",
    items: ["Git / GitHub", "VS Code", "PyCharm", "Google Antigravity"],
  },
];

/* ── Typed Text ── */
function TypedText({ words }) {
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);
  const [del, setDel] = useState(false);
  const [display, setDisplay] = useState("");
  useEffect(() => {
    const w = words[idx];
    let t;
    if (!del && char <= w.length) { setDisplay(w.slice(0, char)); t = setTimeout(() => setChar(c => c + 1), 65); }
    else if (!del) { t = setTimeout(() => setDel(true), 2000); }
    else if (del && char >= 0) { setDisplay(w.slice(0, char)); t = setTimeout(() => setChar(c => c - 1), 35); }
    else { setDel(false); setIdx(i => (i + 1) % words.length); setChar(0); }
    return () => clearTimeout(t);
  }, [char, del, idx, words]);
  return <span className="typed-word">{display}<span className="typed-cursor">|</span></span>;
}

/* ── useReveal ── */
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold });
      obs.observe(el);
      return () => obs.disconnect();
    }
    setVis(true);
  }, []);
  return [ref, vis];
}

/* ── Main App ── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("About");
  const [resumeOpen, setResumeOpen] = useState(false);
  const sectionsRef = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.dataset.section); }),
      { threshold: 0.2, rootMargin: "-80px 0px 0px 0px" }
    );
    Object.values(sectionsRef.current).forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = resumeOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [resumeOpen]);

  const scrollTo = section => {
    sectionsRef.current[section]?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const [heroRef, heroVis] = useReveal(0.05);

  return (
    <div className="app">
      {/* Bg */}
      <div className="bg-noise" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* ── NAV ── */}
      <nav className={`nav${scrolled ? " nav-scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span className="gradient-text">SR</span>
          </div>
          <ul className={`nav-links${menuOpen ? " open" : ""}`}>
            {NAV_LINKS.map(l => (
              <li key={l}>
                <button
                  className={activeSection === l ? "active" : ""}
                  onClick={() => scrollTo(l)}
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>
          <button className={`hamburger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero-section" ref={heroRef}>
        <div className={`hero-inner${heroVis ? " visible" : ""}`}>
          {/* Left */}
          <div className="hero-left">
            <div className="hero-badge">
              <span className="badge-dot" /> Software Developer – Python, Full Stack &amp; Data Automation
            </div>
            <h1 className="hero-title">
              Hi, I'm<br />
              <span className="gradient-text">Shubhangi Rupnawar</span>
            </h1>
            <p className="hero-role">
              <TypedText words={["Software Developer", "Python & Full Stack Developer", "Data Automation Engineer", "AI API Integrator"]} />
              {" "}— building web scraping pipelines, REST APIs, and full stack applications.
            </p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => scrollTo("Contact")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .15h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" /></svg>
                Get in Touch
              </button>
              <button className="btn-ghost" onClick={() => scrollTo("Projects")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 12a9.5 9.5 0 1019 0 9.5 9.5 0 00-19 0z" /><path d="M12 8v4l3 3" /></svg>
                View Projects
              </button>
            </div>
            <div className="hero-cta-row2">
              <button className="btn-outline-sm" onClick={() => scrollTo("Experience")}>
                💼 View Experience
              </button>
              <button className="btn-outline-sm" onClick={() => setResumeOpen(true)}>
                ⬇ Download CV
              </button>
            </div>
          </div>

          {/* Right — stats grid matching resume */}
          <div className="hero-right">
            <div className="stats-grid">
              {STATS.map(s => (
                <div className="stat-card" key={s.label}>
                  <div className="stat-number gradient-text">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <AboutSection sectionsRef={sectionsRef} />

      {/* ── EXPERIENCE ── */}
      <ExperienceSection sectionsRef={sectionsRef} />

      {/* ── PROJECTS ── */}
      <ProjectsSection sectionsRef={sectionsRef} />

      {/* ── SKILLS ── */}
      <SkillsSection sectionsRef={sectionsRef} />

      {/* ── CONTACT ── */}
      <ContactSection sectionsRef={sectionsRef} getMailHref={getMailHref} setResumeOpen={setResumeOpen} />

      {/* ── FOOTER ── */}
      <footer className="footer">
        <span>© 2026 Shubhangi Rupnawar &nbsp;·&nbsp; Software Developer – Python, Full Stack &amp; Data Automation</span>
      </footer>

      {/* ── RESUME MODAL ── */}
      {resumeOpen && (
        <div className="modal-overlay" onClick={() => setResumeOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Resume — Shubhangi Rupnawar</h3>
              <div className="modal-head-actions">
                <a href={`${import.meta.env.BASE_URL}resume.pdf?v=4`} download="Shubhangi_Rupnawar_Resume.pdf" className="btn-primary">⬇ Download</a>
                <button className="modal-close" onClick={() => setResumeOpen(false)}>✕</button>
              </div>
            </div>
            <iframe
              src={`${import.meta.env.BASE_URL}resume.pdf?v=4#toolbar=0&navpanes=0`}
              title="Resume"
              className="resume-frame"
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Section Header ── */
function SectionHeader({ label, title, desc }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`section-header${vis ? " visible" : ""}`}>
      <div className="section-label">{label}</div>
      <h2 className="section-title">{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  );
}

/* ── About ── */
function AboutSection({ sectionsRef }) {
  const [ref, vis] = useReveal();
  return (
    <section className="section" data-section="About" ref={el => { sectionsRef.current["About"] = el; }}>
      <div className="section-inner">
        <SectionHeader label="PROFESSIONAL SUMMARY" title="About Me" />
        <div ref={ref} className={`about-content${vis ? " visible" : ""}`}>
          <div className="about-summary">
            <p>
              Software Developer with <strong>1+ year of hands-on experience</strong> in web scraping, data automation and full stack application development, based in Pune, Maharashtra.
            </p>
            <p>
              Skilled in <strong>Python, FastAPI, React, Next.js, Node.js and Express.js</strong>, with databases such as <strong>Supabase (PostgreSQL)</strong> and <strong>MongoDB</strong>.
            </p>
            <p>
              Experienced in building REST APIs, JWT authentication, role-based access control and AI features using the <strong>Google Gemini API</strong>. Comfortable with Git / GitHub version control and data-security guidelines; built 9 projects across full stack, data and AI.
            </p>
            <div className="about-tags">
              {["Python", "Full Stack Development", "Web Scraping", "Data Automation", "REST APIs", "JWT & RBAC"].map(t => (
                <span key={t} className="about-tag">{t}</span>
              ))}
            </div>
          </div>

          <div className="about-cards-grid">
            <div className="card">
              <div className="about-card-title">Key Achievements</div>
              <ul className="exp-bullets">
                {KEY_ACHIEVEMENTS.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="about-subblocks">
              <div className="card">
                <div className="about-card-title">Education</div>
                <div className="edu-row">
                  <div className="edu-title">Bachelor of Technology (B.Tech), Computer Science Engineering</div>
                  <span className="exp-badge">2022 – 2026</span>
                </div>
                <div className="edu-meta">First Class &nbsp;|&nbsp; Maharashtra, India &nbsp;|&nbsp; 12th Standard: 60% &nbsp;|&nbsp; 10th Standard: 80%</div>
              </div>

              <div className="card">
                <div className="about-card-title">Certifications</div>
                <div className="cert-tags">
                  {CERTIFICATIONS.map(c => (
                    <span key={c} className="about-tag">{c}</span>
                  ))}
                </div>
                <div className="about-card-title" style={{ marginTop: "20px" }}>Languages</div>
                <div className="cert-tags">
                  {SPOKEN_LANGUAGES.map(lang => (
                    <span key={lang} className="tag">{lang}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Experience ── */
function ExperienceSection({ sectionsRef }) {
  const [ref, vis] = useReveal();
  return (
    <section className="section section-alt" data-section="Experience" ref={el => { sectionsRef.current["Experience"] = el; }}>
      <div className="section-inner">
        <SectionHeader label="PROFESSIONAL EXPERIENCE" title="Work Experience" />
        <div ref={ref} className={`exp-wrap${vis ? " visible" : ""}`}>
          <div className="card exp-card">
            <div className="exp-head">
              <div>
                <h3 className="exp-role">Software Developer</h3>
                <div className="exp-company">Stepstrong Software Pvt. Ltd. &nbsp;·&nbsp; Pune, India</div>
              </div>
              <span className="exp-badge">Nov 2025 – Nov 2026</span>
            </div>
            <div className="exp-groups">
              {EXPERIENCE_GROUPS.map(group => (
                <div key={group.title}>
                  <h4 className="exp-group-title">{group.title}</h4>
                  <ul className="exp-bullets">
                    {group.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Projects ── */
function ProjectsSection({ sectionsRef }) {
  return (
    <section className="section" data-section="Projects" ref={el => { sectionsRef.current["Projects"] = el; }}>
      <div className="section-inner">
        <SectionHeader label="WHAT I'VE BUILT" title="Projects" desc="Featured projects across Full Stack, Data Automation, and AI." />
        <div className="projects-grid">
          {PROJECTS.map(p => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`card project-card${vis ? " visible" : ""}`} style={{ "--ca": p.accent }}>
      <div className="project-top">
        <span className="project-icon">{p.icon}</span>
        <div className="project-tags">
          {p.tag.map((t, i) => <span key={i} className="tag">{t}</span>)}
        </div>
      </div>
      <h3 className="project-title">{p.title}</h3>
      <p className="project-desc">{p.desc}</p>
      <ul className="project-bullets">
        {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      <div className="project-links">
        <a href={p.github} target="_blank" rel="noreferrer" className="plink">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
          Code
        </a>
        <a href={p.demo} target="_blank" rel="noreferrer" className="plink">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
          Live Demo
        </a>
      </div>
    </div>
  );
}

/* ── Skills ── */
function SkillsSection({ sectionsRef }) {
  return (
    <section className="section section-alt" data-section="Skills" ref={el => { sectionsRef.current["Skills"] = el; }}>
      <div className="section-inner">
        <SectionHeader label="CORE COMPETENCIES" title="Skills & Technologies" desc="Technologies, frameworks, AI APIs, and engineering tools across my projects." />
        <div className="skills-grid">
          {SKILLS_GROUPS.map((g, i) => <SkillGroup key={i} group={g} idx={i} />)}
        </div>
      </div>
    </section>
  );
}

function SkillGroup({ group, idx }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className={`card skill-group${vis ? " visible" : ""}`} style={{ transitionDelay: `${idx * 80}ms` }}>
      <div className="sg-head">
        <span className="sg-icon">{group.icon}</span>
        <h3 className="sg-title">{group.title}</h3>
      </div>
      <ul className="skill-list">
        {group.items.map((s, i) => (
          <li key={i} className="skill-item">
            <span className="sdot" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Contact ── */
function ContactSection({ sectionsRef, getMailHref, setResumeOpen }) {
  const [ref, vis] = useReveal();
  return (
    <section className="section" data-section="Contact" ref={el => { sectionsRef.current["Contact"] = el; }}>
      <div className="section-inner">
        <SectionHeader
          label="GET IN TOUCH"
          title="Let's Connect"
          desc="Looking for a Python, Full Stack, or Data Automation Software Developer? Let's connect."
        />
        <div ref={ref} className={`contact-cards${vis ? " visible" : ""}`}>
          <a href={getMailHref()} target="_blank" rel="noreferrer" className="card ccard">
            <div className="ccard-icon ccard-green">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
            </div>
            <div className="ccard-body">
              <span className="ccard-label">EMAIL</span>
              <span className="ccard-value accent">shubhangirupnawar5@gmail.com</span>
            </div>
          </a>

          <a href="tel:+919322321878" className="card ccard">
            <div className="ccard-icon ccard-purple">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .15h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" /></svg>
            </div>
            <div className="ccard-body">
              <span className="ccard-label">PHONE</span>
              <span className="ccard-value accent">+91 9322321878</span>
            </div>
          </a>

          <a href="https://github.com/shubhangirupnawar" target="_blank" rel="noreferrer" className="card ccard">
            <div className="ccard-icon ccard-cyan">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
            </div>
            <div className="ccard-body">
              <span className="ccard-label">GITHUB</span>
              <span className="ccard-value accent">github.com/shubhangirupnawar</span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/shubhangi-rupnawar-17a5443a3" target="_blank" rel="noreferrer" className="card ccard">
            <div className="ccard-icon ccard-blue">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </div>
            <div className="ccard-body">
              <span className="ccard-label">LINKEDIN</span>
              <span className="ccard-value accent">linkedin.com/in/shubhangi-rupnawar</span>
            </div>
          </a>

          <div className="card ccard">
            <div className="ccard-icon ccard-orange">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
            </div>
            <div className="ccard-body">
              <span className="ccard-label">LOCATION</span>
              <span className="ccard-value">Pune, Maharashtra</span>
            </div>
          </div>

          <button type="button" onClick={() => setResumeOpen(true)} className="card ccard">
            <div className="ccard-icon ccard-teal">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
            </div>
            <div className="ccard-body">
              <span className="ccard-label">RESUME</span>
              <span className="ccard-value accent">View / Download CV</span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
