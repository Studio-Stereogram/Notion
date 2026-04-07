import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import TextPressure from "../components/TextPressure";
import { faqs, features, setupSteps } from "../data/content";

const marqueeItems = [
  "For agencies",
  "For internal teams",
  "For client work",
  "For structured delivery",
  "For daily operations",
];

function PrimaryButton({
  className = "",
  secondary = false,
  href = "#buy-link",
  children,
}) {
  return (
    <motion.a
      href={href}
      className={`button ${secondary ? "button-secondary" : ""} ${className}`}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 340, damping: 22 }}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="button-arrow">
        ↗
      </span>
    </motion.a>
  );
}

function PreviewPanel() {
  return (
    <motion.div
      className="preview-shell"
      initial={{ opacity: 0, scale: 0.96, rotateX: 10 }}
      whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="preview-topline">
        <span>Workspace Preview</span>
        <span>Placeholder media</span>
      </div>
      <div className="preview-grid">
        <div className="preview-sidebar">
          <span>Dashboard</span>
          <span>Projects</span>
          <span>Tasks</span>
          <span>Knowledge</span>
        </div>
        <div className="preview-main">
          <div className="preview-stat-row">
            <div />
            <div />
            <div />
          </div>
          <div className="preview-canvas">
            <div className="preview-canvas-header">
              <span>Agency Notion Board</span>
              <span>Replace with screenshot or video</span>
            </div>
            <div className="preview-cards">
              <div />
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ScreenshotPlaceholder({ label, tall = false }) {
  return (
    <motion.div
      className={`shot ${tall ? "shot-tall" : ""}`}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <div className="shot-meta">
        <span>{label}</span>
        <span>Notion capture</span>
      </div>
      <div className="shot-frame">
        <div className="shot-lines">
          <span />
          <span />
          <span />
        </div>
      </div>
    </motion.div>
  );
}

export function LandingPage() {
  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    mass: 0.2,
  });

  const heroPlaneY = useTransform(smoothProgress, [0, 1], ["0%", "18%"]);
  const orbY = useTransform(smoothProgress, [0, 1], ["0%", "28%"]);
  const gridOpacity = useTransform(smoothProgress, [0, 0.25], [0.8, 0.3]);

  return (
    <div className="page-shell" ref={pageRef}>
      <motion.div className="progress-bar" style={{ scaleX: smoothProgress }} />

      <header className="site-header">
        <a className="wordmark" href="#top">
          Agency Notion Board
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#overview">Overview</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <motion.div className="hero-grid" style={{ opacity: gridOpacity }} />
          <motion.div className="hero-orb" style={{ y: orbY }} />
          <motion.div className="hero-plane" style={{ y: heroPlaneY }} />

          <div className="container hero-inner">
            <div className="hero-copy">
              <Reveal>
                <p className="eyebrow">Structured Notion system for modern teams</p>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="hero-title-stack" aria-label="The agency workspace that already knows how to run.">
                  <div className="hero-title-line hero-title-line-wide">
                    <TextPressure
                      text="The agency"
                      width
                      weight
                      italic
                      alpha={false}
                      flex
                      textColor="#171411"
                      strokeColor="#6f7d75"
                      minFontSize={42}
                    />
                  </div>
                  <div className="hero-title-line">
                    <TextPressure
                      text="workspace"
                      width
                      weight
                      italic
                      alpha={false}
                      flex
                      textColor="#171411"
                      strokeColor="#6f7d75"
                      minFontSize={44}
                    />
                  </div>
                  <div className="hero-title-line hero-title-line-wide">
                    <TextPressure
                      text="that already knows"
                      width
                      weight
                      italic
                      alpha={false}
                      flex
                      textColor="#171411"
                      strokeColor="#6f7d75"
                      minFontSize={32}
                    />
                  </div>
                  <div className="hero-title-line">
                    <TextPressure
                      text="how to run."
                      width
                      weight
                      italic
                      alpha={false}
                      flex
                      textColor="#171411"
                      strokeColor="#6f7d75"
                      minFontSize={38}
                    />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="hero-body">
                  Agency Notion Board is a fully designed workspace for teams
                  managing multiple projects, tasks, notes, and workflows in one
                  clear operating system. Add your data and begin immediately.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="hero-actions">
                  <PrimaryButton>Buy Template</PrimaryButton>
                  <PrimaryButton secondary href="#features">
                    View Structure
                  </PrimaryButton>
                </div>
              </Reveal>
            </div>

            <div className="hero-visual-wrap">
              <PreviewPanel />
            </div>
          </div>

          <div className="hero-marquee" aria-hidden="true">
            <div className="hero-marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-overview" id="overview">
          <div className="container overview-grid">
            <Reveal>
              <SectionHeading
                eyebrow="Product Overview"
                title="Built for teams that need structure before they need more software."
                body="This workspace exists for the moment when projects multiply, context gets fragmented, and the team starts rebuilding the same system every quarter. Instead of starting from a blank page, you step into a considered framework."
              />
            </Reveal>

            <Reveal delay={0.12} className="overview-note">
              <p>
                It combines project visibility, task execution, note capture,
                and knowledge continuity in one ready-made Notion environment.
              </p>
              <p>
                The point is speed with order: not another template library, but
                one operating board that is already structured and ready to run.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Feature Set"
                title="Every area has a specific job, and every job connects back to the system."
                body="The template is modular without feeling fragmented. Each part is designed to be useful on its own and more valuable together."
              />
            </Reveal>

            <div className="feature-list">
              {features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.06}>
                  <motion.article
                    className="feature-row"
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  >
                    <div className="feature-index">0{index + 1}</div>
                    <div className="feature-copy">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                    <div className="feature-visual">
                      <span>{feature.visual}</span>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-system">
          <div className="container system-grid">
            <Reveal>
              <SectionHeading
                eyebrow="System Explanation"
                title="One workspace, several layers, no disconnected operating logic."
                body="The dashboard gives orientation, tasks give execution, projects give context, and notes preserve memory. Each area is connected so teams can move from overview to detail without switching mental models."
              />
            </Reveal>

            <Reveal delay={0.14}>
              <motion.div
                className="system-diagram"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
              >
                <div className="diagram-center">Central Dashboard</div>
                <div className="diagram-node diagram-node-top">Projects</div>
                <div className="diagram-node diagram-node-right">Tasks</div>
                <div className="diagram-node diagram-node-bottom">Knowledge</div>
                <div className="diagram-node diagram-node-left">Notes</div>
                <span className="diagram-line line-1" />
                <span className="diagram-line line-2" />
                <span className="diagram-line line-3" />
                <span className="diagram-line line-4" />
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section className="section section-shots">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Screenshots"
                title="Designed to be replaced with real product views whenever you are ready."
                body="Use these placeholders for dashboard captures, board views, filtered task lists, or database relationships."
              />
            </Reveal>

            <div className="shots-grid">
              <Reveal><ScreenshotPlaceholder label="Dashboard overview" tall /></Reveal>
              <Reveal delay={0.08}><ScreenshotPlaceholder label="Project tracker" /></Reveal>
              <Reveal delay={0.16}><ScreenshotPlaceholder label="Task manager" /></Reveal>
              <Reveal delay={0.24}><ScreenshotPlaceholder label="Knowledge base" tall /></Reveal>
            </div>
          </div>
        </section>

        <section className="section section-video">
          <div className="container video-grid">
            <Reveal>
              <SectionHeading
                eyebrow="Video Demo"
                title="Show the workspace in motion."
                body="Replace this area with a walkthrough, loom-style demo, or short product film that shows how the system moves from overview to execution."
              />
            </Reveal>
            <Reveal delay={0.12}>
              <motion.div
                className="video-placeholder"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <button className="play-button" type="button" aria-label="Play demo">
                  <span />
                </button>
                <div className="video-labels">
                  <span>Demo Video Placeholder</span>
                  <span>Replace with embed or hosted player</span>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section className="section section-setup">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="Setup"
                title="A short setup path by design."
                body="The workspace is meant to remove the slow part. You are not expected to architect databases, connect every view, or invent a logic tree from zero."
              />
            </Reveal>

            <div className="setup-list">
              {setupSteps.map((item, index) => (
                <Reveal key={item.step} delay={index * 0.08}>
                  <motion.div
                    className="setup-item"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  >
                    <span className="setup-number">0{index + 1}</span>
                    <div>
                      <h3>{item.step}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-pricing" id="pricing">
          <div className="container pricing-wrap">
            <Reveal>
              <SectionHeading
                eyebrow="Pricing"
                title="One purchase. One operating system. Immediate use."
                body="For teams that want a structured workspace without spending internal time building one from scratch."
                align="center"
              />
            </Reveal>

            <Reveal delay={0.12}>
              <motion.div
                className="pricing-card"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 250, damping: 22 }}
              >
                <div className="pricing-topline">
                  <span>Agency Notion Board</span>
                  <span>One-time payment</span>
                </div>
                <div className="pricing-amount">
                  <span className="currency">$</span>
                  <span className="number">100</span>
                </div>
                <p>
                  Fully structured workspace for projects, tasks, notes, and
                  team operations. Duplicate it, personalize it, and start
                  using it right away.
                </p>
                <ul className="pricing-points">
                  <li>Central dashboard overview</li>
                  <li>Task and project tracking</li>
                  <li>Knowledge and notes structure</li>
                  <li>Ready-to-use workspace setup</li>
                </ul>
                <PrimaryButton className="pricing-button">Buy Template</PrimaryButton>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section className="section section-faq">
          <div className="container faq-grid">
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Practical questions, answered clearly."
                body="The product is meant to feel straightforward before purchase and even simpler after duplication."
              />
            </Reveal>

            <div className="faq-list">
              {faqs.map((item, index) => (
                <Reveal key={item.question} delay={index * 0.05}>
                  <details className="faq-item">
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section final-cta">
          <div className="container final-cta-inner">
            <Reveal>
              <p className="eyebrow">Final CTA</p>
              <h2>
                Start with a system that is already
                <br />
                designed to hold real work.
              </h2>
              <p>
                Agency Notion Board gives teams a faster route to clarity,
                consistency, and daily momentum.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <PrimaryButton>Buy Template</PrimaryButton>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
