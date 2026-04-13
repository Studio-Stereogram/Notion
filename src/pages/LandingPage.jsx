import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import TextPressure from "../components/TextPressure";
import {
  audiences,
  differentiators,
  faqItems,
  setupSteps,
  workspaceAreas,
} from "../data/content";

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function Button({ href = "#buy-link", secondary = false, children }) {
  return (
    <motion.a
      href={href}
      className={`btn ${secondary ? "btn-g" : "btn-d"}`}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      {children}
      <span className="barr">↗</span>
    </motion.a>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#top" className="logo">
          <div className="logo-mark">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M28 28h16v44M28 28l28 44M56 28h16"
                stroke="white"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          Agency Workspace
        </a>
        <nav>
          <a href="#clarity">What It Is</a>
          <a href="#flow">How It Works</a>
          <a href="#inside">Inside</a>
          <a href="#diff">Why Different</a>
        </nav>
        <a href="#buy-link" className="hcta">
          Get Template ↗
        </a>
      </div>
    </header>
  );
}

function HeroPreview() {
  return (
    <motion.div
      className="preview"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pbar">
        <span className="pd" />
        <span className="pd" />
        <span className="pd" />
        <div className="purl">agency-workspace.notion.site</div>
      </div>

      <div className="pui">
        <aside className="psb">
          <div className="psb-ws">
            <div className="psb-icon">A</div>
            <div className="psb-name">Agency Workspace</div>
          </div>
          <div className="psb-sec">
            <div className="psb-lbl">Workspace</div>
            <div className="pni on">
              <span className="pni-ic">⌂</span>
              Homebase
            </div>
            <div className="pni">
              <span className="pni-ic">✓</span>
              Task Directory
            </div>
            <div className="pni">
              <span className="pni-ic">◫</span>
              Project Directory
            </div>
            <div className="pni">
              <span className="pni-ic">◎</span>
              Clients
            </div>
          </div>
        </aside>

        <div className="pm">
          <div className="pm-bc">Workspace / Homebase</div>
          <div className="pm-title">Today&apos;s client work</div>
          <div className="pm-callout">
            <span>●</span>
            Use Homebase to review priority tasks, active projects, and the
            client work that needs attention today.
          </div>
          <div className="pm-lbl">Priority tasks</div>
          <div className="ptask">
            <span className="pchk" />
            Final homepage revisions
            <span className="ptag to">Today</span>
          </div>
          <div className="ptask">
            <span className="pchk" />
            Send client feedback round
            <span className="ptag tb">Client</span>
          </div>
          <div className="ptask">
            <span className="pchk" />
            Review project scope
            <span className="ptag tg">Open</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SectionIntro({ tag, title, description }) {
  return (
    <div className="s-head">
      <div className="tag">
        <span className="tag-dot" />
        {tag}
      </div>
      <h2 className="s-h2">{title}</h2>
      <p className="s-desc">{description}</p>
    </div>
  );
}

function ResponsiveHeroTitle() {
  const titleRef = useRef(null);
  const [titleWidth, setTitleWidth] = useState(0);
  const [lineSet, setLineSet] = useState([
    { text: "Run client work", min: 24, max: 96 },
    { text: "from one clean", min: 22, max: 88 },
    { text: "workspace.", min: 24, max: 92 },
  ]);

  useEffect(() => {
    if (!titleRef.current || typeof ResizeObserver === "undefined") return;

    const updateLineSet = () => {
      const width = titleRef.current?.getBoundingClientRect().width ?? 0;
      setTitleWidth(width);

      if (width <= 340) {
        setLineSet([
          { text: "Run", min: 14, max: 42 },
          { text: "client work", min: 14, max: 42 },
          { text: "from one", min: 14, max: 40 },
          { text: "clean workspace.", min: 14, max: 38 },
        ]);
        return;
      }

      if (width <= 480) {
        setLineSet([
          { text: "Run client", min: 16, max: 54 },
          { text: "work from", min: 16, max: 54 },
          { text: "one clean", min: 16, max: 52 },
          { text: "workspace.", min: 16, max: 52 },
        ]);
        return;
      }

      if (width <= 760) {
        setLineSet([
          { text: "Run client", min: 20, max: 72 },
          { text: "work from", min: 20, max: 72 },
          { text: "one clean", min: 20, max: 68 },
          { text: "workspace.", min: 20, max: 72 },
        ]);
        return;
      }

      setLineSet([
        { text: "Run client work", min: 24, max: 96 },
        { text: "from one clean", min: 22, max: 88 },
        { text: "workspace.", min: 24, max: 92 },
      ]);
    };

    updateLineSet();

    const resizeObserver = new ResizeObserver(updateLineSet);
    resizeObserver.observe(titleRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={titleRef}
      className="hero-pressure"
      aria-label="Run client work from one clean workspace."
    >
      {lineSet.map((line, index) => (
        <div
          key={line.text}
          className={`hero-pressure-line hero-pressure-line-${lineSet.length} hero-pressure-line-${index + 1}`}
        >
          <TextPressure
            text={line.text}
            fontFamily="var(--sans)"
            flex={false}
            alpha={false}
            stroke={false}
            width={titleWidth > 640}
            weight
            italic
            textColor="#191919"
            strokeColor="#191919"
            minFontSize={line.min}
            maxFontSize={line.max}
          />
        </div>
      ))}
    </div>
  );
}

export function LandingPage() {
  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.2,
  });

  return (
    <div ref={pageRef}>
      <motion.div id="prog" style={{ scaleX: progress, transformOrigin: "0 50%" }} />
      <Header />

      <main>
        <section className="hero" id="top">
          <div className="wrap hero-in">
            <Reveal>
              <div className="kicker">
                <span className="kicker-badge">Notion Template</span>
                For agency work
              </div>
              <ResponsiveHeroTitle />
              <p className="hero-sub">
                A focused Notion template with Homebase, Task Directory, Project
                Directory, and Clients. Simple enough to keep using every day.
              </p>
              <div className="pills">
                <span className="pill">Freelancers</span>
                <span className="pill">Small agencies</span>
                <span className="pill">Service teams</span>
              </div>
              <div className="actions">
                <Button>Get the template</Button>
                <Button secondary href="#clarity">
                  See how it works
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="trust">
          <div className="wrap trust-in">
            <span className="trust-lbl">Built for everyday agency work:</span>
            <div className="trust-chips">
              <span className="tpill">Homebase</span>
              <span className="tpill">Task Directory</span>
              <span className="tpill">Project Directory</span>
              <span className="tpill">Clients</span>
            </div>
          </div>
        </section>

        <section id="clarity">
          <div className="wrap split">
            <Reveal>
              <div>
                <div className="tag">
                  <span className="tag-dot" />
                  What it is
                </div>
                <h2 className="c-h2">
                  A minimal agency workspace in Notion, not a bloated second
                  brain.
                </h2>
                <p className="c-p">
                  This template is designed for client work. It helps you manage
                  clients, organize projects, track tasks, and run the day from
                  Homebase.
                </p>
                <p className="c-p">
                  The goal is clarity. Fewer moving parts, less maintenance, and
                  a structure you can actually keep using after the first week.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="four">
                {workspaceAreas.map((area, index) => (
                  <div key={area.name} className="ftile">
                    <div className="ftile-n">0{index + 1}</div>
                    <h3>{area.name}</h3>
                    <p>{area.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-s" id="flow">
          <div className="wrap">
            <Reveal>
              <SectionIntro
                tag="How it works"
                title="Set it up in the same order you already manage client work."
                description="The onboarding logic stays practical: add clients, create projects, add tasks, then manage the day from Homebase."
              />
            </Reveal>

            <div className="split">
              <div className="steps">
                {setupSteps.map((item, index) => (
                  <Reveal key={item.step} delay={index * 0.05}>
                    <div className="step">
                      <div className="step-n">0{index + 1}</div>
                      <div>
                        <h3>{item.step}</h3>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.08}>
                <div className="flow-preview">
                  <HeroPreview />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-dark" id="inside">
          <div className="wrap">
            <Reveal>
              <SectionIntro
                tag="What’s inside"
                title="Four core areas, each with one clear job."
                description="The workspace stays compact on purpose so daily use feels clean instead of overwhelming."
              />
            </Reveal>

            <div className="ic-grid">
              {workspaceAreas.map((area, index) => (
                <Reveal key={area.name} delay={index * 0.05}>
                  <div className="ic">
                    <span className="ic-n">0{index + 1}</span>
                    <h3>{area.name}</h3>
                    <p>{area.description}</p>
                    <ul className="ic-pts">
                      {area.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap split">
            <Reveal>
              <div>
                <div className="tag">
                  <span className="tag-dot" />
                  Who it’s for
                </div>
                <h2 className="c-h2">
                  For people managing real client work, not maintaining a
                  complicated internal system.
                </h2>
                <p className="c-p">
                  This fits freelancers, boutique agencies, creative operators,
                  and service teams who want clarity inside Notion without extra
                  overhead.
                </p>
              </div>
            </Reveal>

            <div className="aud">
              {audiences.map((item, index) => (
                <Reveal key={item} delay={index * 0.05}>
                  <div className="ar">
                    <div className="ar-n">0{index + 1}</div>
                    <div className="ar-t">{item}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-s" id="diff">
          <div className="wrap">
            <Reveal>
              <SectionIntro
                tag="Why it’s different"
                title="Most Notion templates fail because they ask you to maintain too much."
                description="This one is narrower by design. It focuses on the parts you actually need to manage agency work day to day."
              />
            </Reveal>

            <div className="d4">
              {differentiators.map((item) => (
                <Reveal key={item.title}>
                  <div className="dc">
                    <div className="dc-bar" />
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08}>
              <div className="cmp">
                <div className="cc">
                  <div className="cc-l">Bloated template</div>
                  <ul>
                    <li>Too many dashboards to maintain</li>
                    <li>Overcomplicated setup before work starts</li>
                    <li>Feels impressive at first, then gets ignored</li>
                  </ul>
                </div>
                <div className="cc cca">
                  <div className="cc-l">This workspace</div>
                  <ul>
                    <li>Four connected working areas</li>
                    <li>Direct setup flow for client work</li>
                    <li>Simple enough to keep using daily</li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section>
          <div className="wrap split">
            <Reveal>
              <div>
                <div className="tag">
                  <span className="tag-dot" />
                  FAQ
                </div>
                <h2 className="c-h2">Straight answers for first-time users.</h2>
                <p className="c-p">
                  The product is simple, so the questions should be simple too.
                </p>
              </div>
            </Reveal>

            <div className="faq-w">
              {faqItems.map((item, index) => (
                <Reveal key={item.question} delay={index * 0.05}>
                  <details className="fq">
                    <summary>{item.question}</summary>
                    <div className="fq-b">{item.answer}</div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-s" id="pricing">
          <div className="wrap">
            <Reveal>
              <SectionIntro
                tag="Pricing"
                title="Simple pricing for a workspace that stays simple to use."
                description="One payment. Immediate access. No subscription and no extra setup layer after purchase."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="price-card">
                <div className="price-top">
                  <div>
                    <div className="price-label">Agency Workspace</div>
                    <h3>One-time access</h3>
                  </div>
                  <div className="price-value">
                    <span className="price-currency">$</span>
                    <span className="price-number">100</span>
                  </div>
                </div>

                <div className="price-grid">
                  <div className="price-copy">
                    <p>
                      A clean Notion template for client work with Homebase,
                      Task Directory, Project Directory, and Clients.
                    </p>
                    <ul className="price-points">
                      <li>Focused agency workspace</li>
                      <li>Minimal setup flow</li>
                      <li>Built for freelancers and small teams</li>
                      <li>Ready to duplicate and use</li>
                    </ul>
                  </div>

                  <div className="price-actions">
                    <Button>Get the template</Button>
                    <Button secondary href="#inside">
                      Review what’s inside
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="cta-s" id="cta">
          <div className="cta-glow" />
          <div className="wrap cta-in">
            <Reveal>
              <h2 className="cta-h">
                Start with a cleaner system
                <br />
                for client work.
              </h2>
              <p className="cta-p">
                A focused agency workspace in Notion with Homebase, Task
                Directory, Project Directory, and Clients.
              </p>
              <div className="cta-acts">
                <Button>Use the template</Button>
                <Button secondary href="#clarity">
                  Review the structure
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
