import { useEffect, useState } from 'react'
import { profile, projects, skills } from './data'
import './App.css'

const sections = ['about', 'projects', 'skills', 'contact']
const labels = { about: 'à-propos', projects: 'projets', skills: 'compétences', contact: 'contact' }

function Typing({ text }) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i += 1
      setShown(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 70)
    return () => clearInterval(id)
  }, [text])
  return (
    <span>
      {shown}
      <span className="cursor" aria-hidden="true">▋</span>
    </span>
  )
}

function SectionTitle({ index, id }) {
  return (
    <h2 className="section-title">
      <span className="muted">0{index}.</span> {labels[id]}
      <span className="muted">()</span>
    </h2>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">&lt;fares /&gt;</a>
        <button
          className="menu-btn"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          {sections.map((id, i) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              <span className="muted">0{i + 1}.</span> {labels[id]}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="window">
            <div className="window-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="window-title">~/portfolio</span>
            </div>
            <div className="window-body">
              <p className="prompt">
                <span className="accent">$</span> whoami
              </p>
              <h1>{profile.name}</h1>
              <p className="role">
                <Typing text={profile.role} />
              </p>
              <p className="tagline">{profile.tagline}</p>
              <div className="actions">
                <a className="btn primary" href="#projects">voir mes projets</a>
                <a className="btn" href="#contact">me contacter</a>
              </div>
            </div>
          </div>
        </section>

        <section id="about">
          <SectionTitle index={1} id="about" />
          <div className="about">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="projects">
          <SectionTitle index={2} id="projects" />
          <div className="grid">
            {projects.map((p) => (
              <article key={p.title} className="card">
                <div className="card-head">
                  <span className="folder" aria-hidden="true">📁</span>
                  <div className="links">
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noreferrer">code ↗</a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer">démo ↗</a>
                    )}
                  </div>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <SectionTitle index={3} id="skills" />
          <pre className="code">
            <span className="kw">const</span> <span className="var">skills</span> = {'{'}
            {'\n'}
            {Object.entries(skills).map(([cat, list]) => (
              <span key={cat}>
                {'  '}<span className="key">'{cat}'</span>: [
                {list.map((s, i) => (
                  <span key={s}>
                    <span className="str">'{s}'</span>
                    {i < list.length - 1 ? ', ' : ''}
                  </span>
                ))}
                ],{'\n'}
              </span>
            ))}
            {'}'}
          </pre>
        </section>

        <section id="contact" className="contact">
          <SectionTitle index={4} id="contact" />
          <p>
            Un projet, une question ou une opportunité ? Ma boîte mail est toujours ouverte.
          </p>
          <div className="actions center">
            <a className="btn primary" href={`mailto:${profile.email}`}>envoyer un e-mail</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <span className="muted">// conçu et développé par {profile.name} — {new Date().getFullYear()}</span>
      </footer>
    </>
  )
}
