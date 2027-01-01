import { useEffect, useState, type ReactNode } from "react";

declare const __LAST_UPDATED__: string;

const THEMES = ["editorial", "terminal", "riso", "guilded"] as const;
type Theme = (typeof THEMES)[number];

const THEME_LABELS: Record<Theme, string> = {
  editorial: "Editorial",
  terminal: "Terminal",
  riso: "Risograph",
  guilded: "Guilded",
};

const STORAGE_KEY = "poc-theme";

function isTheme(value: string | null): value is Theme {
  return value !== null && (THEMES as readonly string[]).includes(value);
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isTheme(saved)) return saved;
  } catch {
    /* localStorage unavailable */
  }
  return "editorial";
}

const CONTENTS = [
  { label: "About me", href: "#about", num: "01" },
  { label: "Connect", href: "#connect", num: "02" },
  { label: "Career (so far)", href: "#career", num: "03" },
  { label: "What I'm looking for", href: "#looking", num: "04" },
  { label: "Projects", href: "#projects", num: "05" },
  { label: "Travels", href: "#travels", num: "06" },
  { label: "Say hello", href: "#say-hello", num: "07" },
];

const SKILLS = [
  "Python",
  "Java",
  "React / TypeScript",
  "Spring",
  "Cucumber",
  "GitHub Actions",
  "Docker",
  "Postgres",
  "Redis",
  "Couchbase",
  "Kafka",
  "Go (learning)",
  "Flutter (learning)",
];

const HOBBIES = [
  "Boldering",
  "Gaming",
  "Homelabbing",
  "Gym workouts",
  "Walks/Hikes"
];

const TICKER =
  "Full-Stack Experience ✳ Innovator ✳ New joiner aide ✳ Four years experience ✳ Open to a chat ✳";

type CardProps = {
  id: string;
  num: string;
  kicker: string;
  title: string;
  children: ReactNode;
};

function Card({ id, num, kicker, title, children }: CardProps) {
  return (
    <article className="card" id={id}>
      <span className="card-num" aria-hidden="true">
        {num}
      </span>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* localStorage unavailable */
    }
  }, [theme]);

  return (
    <>
      <header className="bar">
        <div className="wrap bar-inner">
          <span className="brand">
            Will Squires <span className="dim">· Portfolio</span>
          </span>
          <nav className="themes" aria-label="Theme">
            {THEMES.map((name) => (
              <button
                key={name}
                type="button"
                data-set-theme={name}
                aria-pressed={theme === name}
                onClick={() => setTheme(name)}
              >
                <span className="swatch" aria-hidden="true" />
                {THEME_LABELS[name]}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="hero-top">
            <p className="kicker loc">East Sussex, UK</p>
          </div>
          <div className="hero-grid">
            <div className="hero-main">
              <h1>
                <span className="mark">Will Squires</span>
              </h1>
              <p className="lede">
                Software engineer at American Express since 2022, building customer-facing systems
                and tooling used by 20+ engineers. Based in East Sussex.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#about">
                  Read about me
                </a>
                <a className="btn" href="mailto:hello@wsquires.dev">
                  Email me
                </a>
              </div>
            </div>
            <aside className="index" aria-label="Contents">
              <p className="index-title">Contents</p>
              <ol>
                {CONTENTS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                    <span className="num">{item.num}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <div className="ribbon" aria-hidden="true">
          <div className="ribbon-track">
            <span>{TICKER}</span>
            <span>{TICKER}</span>
          </div>
        </div>

        <section className="split">
          <div id="about">
            <p className="kicker">01 — About</p>
            <h2>About me</h2>
            <p>
              I'm a software engineer based in East Sussex, with over four years at American Express
              and a Level 4 Diploma in Software Engineering. Python throughout education, Java and
              React/TypeScript professionally, Go for personal growth.
            </p>
            <ul className="tags" aria-label="Skills">
              {SKILLS.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <h2 className="header-margin">Hobbies</h2>
            <ul className="tags" aria-label="Hobbies">
              {HOBBIES.map((hobby) => (
                <li key={hobby}>{hobby}</li>
              ))}
            </ul>
          </div>
          <div id="connect">
            <p className="kicker">02 — Connect</p>
            <h2>Links + Connections</h2>
            <p>Feel free to reach out if you want a chat.</p>
            <div className="links">
              <a href="https://www.linkedin.com/in/williamsquires" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="mailto:hello@wsquires.dev">eMail</a>
              <a href="https://github.com/WillSqu1res" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a download="WillSquires_CV.docx" href="/WillSquires_CV.docx" title="Download CV (DOCX)">
                Curriculum Vitae
              </a>
            </div>
          </div>
        </section>

        <section className="cards">
          <Card id="career" num="03" kicker="Career" title="Career (so far)">
            <p>
              <strong>Software Engineer</strong> · American Express{" "}
              <span className="dim">— Sep 2022 to present</span>
            </p>
            <ul className="points">
              <li>Typical scrum work is on critical Java-Spring services</li>
              <li>Solo-built a front-end tool now used by 20+ engineers and production support teams</li>
              <li>
                Sole maintainer of the platform GitHub Actions pipeline, saving ~15 minutes per
                deployment
              </li>
              <li>On call for a platform with strict SLAs</li>
              <li>Inerviewed and mentored both interns and apprentices</li>
            </ul>
            <p className="edu">
              Level 4 Diploma (American Express apprenticeship) · A Level Computer Science (Seaford
              Head Sixth Form)
            </p>
          </Card>
          <Card id="looking" num="04" kicker="Looking for" title="What I'm looking for">
            <p>
              I'm looking for a position in which I can push for innovation both within my team and to the wider enterprise,
            </p>
            <p>Somewhere where I'm a little out of my comfort zone to push me to learn and grow.</p>
            <p><strong>Happy to relocate internationally</strong><span className="dim">, languages will be the primary barrier</span></p>
          </Card>
          <Card id="projects" num="05" kicker="Projects" title="Self-hosting">
            <p>
              OIDC and reverse proxies for network security, Docker networks and network file
              storage, plus day-to-day upkeep of services at home.
            </p>
            <p><span className="dim">And, of course all the things that come with maintaining multiple devices with internet exposure</span></p>
          </Card>
          <Card id="travels" num="06" kicker="Travels" title="Recent Travels">
            <span className="dim">I have to mention, I caught the travel bug when travelling the west coast of Australia...</span>
            <p>
              <ul>
                <li>Rome - Summer 2025</li>
                <li>Split - Summer 2025</li>
                <li>Prague - Jan 2026</li>
                <li>Sydney to Brisbane - Aug 2026</li>
              </ul>
            </p>
          </Card>
        </section>

        <section className="cta" id="say-hello">
          <p className="kicker">07 — Say hello</p>
          <a className="cta-link" href="mailto:hello@wsquires.dev">
            hello@wsquires.dev
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <p className="cta-note">Feel free to reach out if you want a chat.</p>
        </section>

        <footer className="foot">
          <p>I hope you found what you are looking for!</p>
          <p>
            Last updated{" "}
            <time dateTime={__LAST_UPDATED__}>
              {new Date(`${__LAST_UPDATED__}T00:00:00`).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </p>
        </footer>
      </main>
    </>
  );
}
