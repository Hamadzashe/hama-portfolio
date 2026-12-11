import { useEffect, useMemo, useState } from "react";
import NetworkCanvas from "./NetworkCanvas.jsx";
import Terminal from "./Terminal.jsx";
import {
  FEATURED_ORDER,
  HIDDEN_REPOS,
  PROFILE,
  PROJECT_COPY,
  SOCIALS,
  TICKER,
} from "./data";

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M3 11L11 3M11 3H4.5M11 3V9.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          "https://api.github.com/users/Hamadzashe/repos?per_page=100&sort=updated"
        );
        if (!res.ok) throw new Error("GitHub request failed");
        const data = await res.json();
        setRepos(Array.isArray(data) ? data : []);
        setStatus("ready");
      } catch {
        setStatus("offline");
      }
    }
    load();
  }, []);

  const projects = useMemo(() => {
    const byName = Object.fromEntries(repos.map((repo) => [repo.name, repo]));
    const ordered = FEATURED_ORDER.map((name) => {
      const repo = byName[name];
      const copy = PROJECT_COPY[name] || {};
      return {
        name,
        title: copy.title || name,
        blurb:
          copy.blurb ||
          repo?.description ||
          "Selected work from the studio.",
        accent: copy.accent || "#ff4d2e",
        language: repo?.language || "Code",
        url: repo?.html_url || `https://github.com/Hamadzashe/${name}`,
        live: copy.live || repo?.homepage || null,
      };
    });

    const extras = repos
      .filter(
        (repo) =>
          !repo.fork &&
          !HIDDEN_REPOS.has(repo.name) &&
          !FEATURED_ORDER.includes(repo.name)
      )
      .map((repo) => ({
        name: repo.name,
        title: repo.name,
        blurb: repo.description || "A public project.",
        accent: "#9a958c",
        language: repo.language || "Code",
        url: repo.html_url,
        live: repo.homepage || null,
      }));

    if (status === "offline") {
      return FEATURED_ORDER.map((name) => {
        const copy = PROJECT_COPY[name] || {};
        return {
          name,
          title: copy.title || name,
          blurb: copy.blurb,
          accent: copy.accent,
          language: "Studio",
          url: `https://github.com/Hamadzashe/${name}`,
          live: copy.live || null,
        };
      });
    }

    return [...ordered, ...extras];
  }, [repos, status]);

  return (
    <>
      <div className="stage">
        <NetworkCanvas />
      </div>
      <div className="grain" />

      <header className="nav">
        <div className="nav-inner">
          <a className="logo" href="#top" aria-label="Home">
            H.
          </a>
          <ul className="nav-links">
            <li>
              <a href="#work">Work</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <a className="nav-cta" href="#contact">
            Let’s talk
          </a>
        </div>
      </header>

      <main className="shell" id="top">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy-col">
              <p className="kicker">
                <span className="dot" /> {PROFILE.role}
              </p>
              <h1>
                {PROFILE.name}
                <br />
                <em>{PROFILE.lastName}</em>
              </h1>
              <p className="hero-copy">{PROFILE.tagline}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#work">
                  View projects <Arrow />
                </a>
                <a className="btn btn-ghost" href="#about">
                  About the work
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-wrap">
                <img
                  src={PROFILE.avatar}
                  alt={`${PROFILE.name} ${PROFILE.lastName}`}
                />
                <div className="orbit" />
              </div>
              <Terminal />
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden>
          <div className="ticker-track">
            {[...TICKER, ...TICKER].map((item, i) => (
              <span key={`${item}-${i}`}>
                <i /> {item}
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="work">
          <div className="section-head">
            <h2>Selected work</h2>
            <p>
              Interfaces, marketplaces, and systems — each card opens the
              source.
            </p>
          </div>
          {status === "loading" && <p className="status">Compiling projects…</p>}
          <div className="projects">
            {projects.map((project, index) => (
              <article
                className="card"
                key={project.name}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="card-scan" />
                <div className="card-top">
                  <span className="index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="lang">{project.language}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.blurb}</p>
                <div className="card-links">
                  <a href={project.url} target="_blank" rel="noreferrer">
                    Open project <Arrow />
                  </a>
                  {project.live &&
                  !String(project.live).includes("replit.com") ? (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="about-grid">
            <div>
              <p className="kicker">
                <span className="dot" /> About
              </p>
              <h2>
                Software as a
                <br />
                <em>network of people.</em>
              </h2>
            </div>
            <div>
              <p>
              I'm a technology enthusiast and developer passionate about building innovative digital solutions. I work across software development, data analytics and data protection, combining technology and creativity to solve real-world problems and create meaningful digital experiences.
              </p>
              <p>
              My interests extend beyond writing code to understanding how technology can improve the way people and organisations work. I enjoy exploring new technologies, tackling challenging problems and continuously developing my skills. My goal is to create practical, user-focused solutions that make a lasting impact.
              </p>
              <div className="chips">
                <span className="chip">TypeScript</span>
                <span className="chip">JavaScript</span>
                <span className="chip">Python</span>
                <span className="chip">Product UI</span>
                <span className="chip">Company sites</span>
                <span className="chip">Mobile Development</span>
                <span className="chip">Data Analytics</span>
                <span className="chip">Data Protection</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="contact">
            <div>
              <p className="kicker">
                <span className="dot" /> Contact
              </p>
              <h2>
                Let’s ship the
                <br />
                next thing.
              </h2>
              <p className="hero-copy">
                A short note is enough. Socials below are the usual developer
                channels.
              </p>
            </div>
            <div className="social-graph">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  className="social-node"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="pulse" />
                  <strong>{social.label}</strong>
                  <em>{social.kind}</em>
                </a>
              ))}
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Hamadzashe</span>
          <span className="mono">hamadzashe.omniq.co.zw</span>
        </footer>
      </main>
    </>
  );
}
