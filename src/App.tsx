import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight, Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { education, profile, projects, skillGroups } from './data/portfolio'

const HeroScene = lazy(() => import('./scenes/HeroScene'))

const navItems = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
] as const

function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <nav className="site-container flex h-16 items-center justify-between" aria-label="Primary navigation">
        <a className="logo" href="#top" aria-label="Vivek Kumar — back to top">
          <span>{profile.initials}</span>
        </a>
        <button
          className="icon-button md:hidden"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map(([label, id]) => (
            <a className="nav-link" href={`#${id}`} key={id}>{label}</a>
          ))}
          <a className="button button-small" href="#contact">Let&apos;s talk</a>
        </div>
      </nav>
      {open && (
        <div id="mobile-navigation" className="border-t border-white/10 bg-ink px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {navItems.map(([label, id]) => (
              <a className="mobile-link" href={`#${id}`} key={id} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  )
}

function Hero() {
  const [canRender3D] = useState(() => {
    if (typeof window === 'undefined') return false
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const narrowScreen = window.matchMedia?.('(max-width: 768px)').matches ?? false
    const canvas = document.createElement('canvas')
    const hasWebGL = Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    )
    return hasWebGL && !reducedMotion && !narrowScreen
  })

  return (
    <section id="top" className="hero section-pad">
      <div className="hero-grid site-container">
        <div className="hero-copy">
          <p className="availability"><span /> Available for entry-level analytics roles</p>
          <h1>Hi, I’m <span>{profile.name}</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-introduction">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button" href="#projects">View Projects <ArrowRight size={17} /></a>
            <a className="button button-secondary" href={profile.resumeUrl} download>
              <Download size={17} /> Download Résumé
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract analytics dashboard illustration">
          <div className="visual-ring ring-one" aria-hidden="true" />
          <div className="visual-ring ring-two" aria-hidden="true" />
          <div className="profile-3d-card">
            <div className="profile-photo-frame">
              <img src="/assets/tcs_profile.jpg" alt="Vivek Kumar" />
              <span className="profile-status"><span /> Open to work</span>
            </div>
            <div className="profile-card-meta">
              <div>
                <strong>Vivek Kumar</strong>
                <span>Data &amp; BI Analyst</span>
              </div>
              <span className="profile-card-code">VK</span>
            </div>
          </div>
          {canRender3D ? (
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section-pad">
      <div className="site-container about-grid">
        <SectionHeading eyebrow="About" title="Turning questions into useful answers." />
        <div className="prose-card">
          <p>
            I am a BCA graduate focused on becoming a reliable data and business analyst. My work combines
            SQL-based analysis, Python exploration, spreadsheet reporting and Power BI visualisation.
          </p>
          <p>
            I am especially interested in understanding a business question, validating the underlying data,
            choosing practical metrics and communicating findings in a clear, decision-oriented way.
          </p>
          <div className="focus-tags">
            <span>Data analysis</span>
            <span>Business insights</span>
            <span>Reporting</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-pad section-alt">
      <div className="site-container">
        <SectionHeading eyebrow="Capabilities" title="My analytics toolkit" text="Tools grouped around how I work—from understanding data to communicating decisions." />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="section-pad">
      <div className="site-container">
        <SectionHeading eyebrow="Selected work" title="Analytics projects" text="Project summaries will remain honest placeholders until evidence and verified findings are supplied." />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-card-top">
                <span className={`status status-${project.status.toLowerCase().replace(' ', '-')}`}>
                  {project.status}
                </span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <div className="project-block">
                <span>Business problem</span>
                <p>{project.problem}</p>
              </div>
              <div className="project-block">
                <span>Work in scope</span>
                <ul>{project.work.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="tool-list">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              <p className="project-outcome"><strong>Outcome:</strong> {project.outcome}</p>
              <div className="project-links">
                {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noreferrer">View repository <ArrowRight size={15} /></a> : <span>Repository link pending</span>}
                {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer">View demo <ArrowRight size={15} /></a> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section-pad section-alt">
      <div className="site-container education-grid">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={item.title}>
              <span>{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="site-container contact-card">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s discuss data, insights and opportunities.</h2>
        </div>
        <div className="contact-actions">
          <a className="button" href={`mailto:${profile.email}`}><Mail size={17} /> Send email</a>
          {profile.linkedin && <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>}
          {profile.github && <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>}
        </div>
        {profile.email === 'your-email@example.com' && (
          <p className="placeholder-note">Email and social profile links are placeholders until supplied.</p>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="site-container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectsSection />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
