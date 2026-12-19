import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu,
  X,
  ArrowUp,
  Send,
  Mail,
  ArrowRight,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { BlurFade } from "./BlurFade";
import Skills from "./Skills";
import Art, { projects } from "./Art";
import profile from "../profile.json";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "./style.css";
const links = ["Home", "Projects", "Skills", "About"];
function Fade({ children, delay = 0 }) {
  return useReducedMotion() ? (
    <div>{children}</div>
  ) : (
    <BlurFade inView direction="up" offset={16} delay={delay}>
      {children}
    </BlurFade>
  );
}
function Header() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    const track = () =>
      set(
        [...links, "Contact"]
          .filter(
            (l) =>
              document.getElementById(l.toLowerCase()).getBoundingClientRect()
                .top <
              innerHeight * 0.36,
          )
          .pop() || "Home",
      );
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <header>
      <div
        className="wrap bar"
        onClick={(e) => e.target.closest("a") && toggle(false)}
      >
        <a className="brand" href="#home">
          <img src="./mark.svg" alt="" />
          {profile.name || "Portfolio"}
        </a>
        <nav className={open ? "open" : ""}>
          {links.map((l) => (
            <a
              key={l}
              aria-current={l === active ? "location" : undefined}
              href={"#" + l.toLowerCase()}
            >
              {l}
            </a>
          ))}
        </nav>
        <a className="talk btn" href="#contact">
          Let’s talk <ArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Portrait() {
  return (
    <div className="portrait">
      <img src="./portrait.png" alt={profile.name || "Developer portrait"} />
      <div aria-hidden className="ring" />
    </div>
  );
}
function Hero() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <Fade>
            <div className="availability">
              <i />
              MERN Stack &amp; Generative AI
            </div>
            <h1>
              Full Stack
              <br />
              <em>Developer.</em>
            </h1>
            <p>
              I’m {profile.name}, a developer based in Nagpur. I build web apps
              with real-time messaging, semantic search and AI-powered answers.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <a
                className="btn"
                download="Swapnil_Motghare.pdf"
                href="./Swapnil_Motghare.pdf"
              >
                <Download />
                Download resume
              </a>
            </div>
          </Fade>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
function Projects() {
  const dialog = useRef(),
    [id, select] = useState(0),
    item = projects[id];
  return (
    <section className="wrap block" id="projects">
      <h2>
        Selected projects<em>.</em>
      </h2>
      <div className="grid">
        {projects.map((p, i) => (
          <Fade key={p.title} delay={i * 0.06}>
            <button
              className="card"
              onClick={() => {
                select(i);
                dialog.current.showModal();
              }}
            >
              <Art id={i} />
              <div className="caption">
                <div>
                  <h3>{p.title}</h3>
                  {p.type}
                </div>
                <ArrowUpRight />
              </div>
            </button>
          </Fade>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        aria-label={item.title}
      >
        <div>
          <button
            className="close"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          <Art id={id} />
          <article>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <b>How I built it</b>
            <p>{item.idea}</p>
            <div className="demo-actions">
              <a
                className="btn primary"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live demo <ArrowUpRight />
              </a>
              <button className="btn" onClick={() => select((id + 1) % 3)}>
                Next project <ArrowRight />
              </button>
            </div>
            <small className="note">
              Illustrative preview · Open the demo to explore the app.
            </small>
          </article>
        </div>
      </dialog>
    </section>
  );
}
function Contact() {
  const [status, set] = useState(""),
    [draft, save] = useState("");
  const offline = !["http:", "https:"].includes(location.protocol);
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form));
    set("Sending…");
    save("");
    let reason =
      "Couldn’t reach the contact server. Try again or use the email link.";
    try {
      if (offline) {
        reason =
          "This offline preview can only prepare an email draft. Send it in your email app.";
        throw Error();
      }
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (r.status === 400) return set("Check your email address and message.");
      if (r.status === 429)
        reason = "Too many attempts. Wait 10 minutes or email me directly.";
      else if (r.status === 503)
        reason = "The contact form isn’t configured. Please email me directly.";
      else if (r.status === 502)
        reason =
          "The email service couldn’t send your message. Please email me directly.";
      else if ([404, 405].includes(r.status) || r.ok)
        reason =
          "The contact server is missing on this site. Please email me directly.";
      if (!r.ok || (await r.json()).sent !== true) throw Error();
      form.reset();
      set("Message sent. Thank you!");
    } catch {
      set(reason);
      if (profile.email)
        save(
          "mailto:" +
            profile.email +
            "?subject=Portfolio%20inquiry&body=" +
            encodeURIComponent(
              data.message + "\n" + data.name + "\n" + data.email,
            ),
        );
    }
  }
  return (
    <section className="wrap block split" id="contact">
      <div>
        <h2>
          Let’s talk<em>.</em>
        </h2>
        <p>Have a project in mind or a role to discuss?</p>
        {profile.email && (
          <a href={"mailto:" + profile.email}>
            <Mail />
            {profile.email}
          </a>
        )}
      </div>
      <form onSubmit={send}>
        <label>
          Your name
          <input name="name" required maxLength="80" autoComplete="name" />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            required
            maxLength="254"
            autoComplete="email"
          />
        </label>
        <label>
          Message
          <textarea required name="message" rows="5" maxLength="3000" />
        </label>
        <button className="btn primary" disabled={status === "Sending…"}>
          {offline ? "Prepare email draft" : "Send message"} <Send />
        </button>
        <output aria-live="polite">{status}</output>
        {draft && (
          <a href={draft}>
            Open email app <ArrowUpRight />
          </a>
        )}
      </form>
    </section>
  );
}
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <section className="wrap block split" id="about">
          <h2>
            About me<em>.</em>
          </h2>
          <Fade>
            <p>
              I’m Swapnil, a full stack developer based in Nagpur, India. I like
              working on both sides of a product, from the first screen someone
              sees to the API that makes it work.
            </p>
            <p>
              I build with React, Node.js, Express and MongoDB. In Connect, I
              used Socket.IO so people could message recruiters and get updates
              as they happened.
            </p>
            <p>
              Lately, I’ve been exploring how AI can help people find things
              they’ve already learned. That’s what led me to build Recall_it,
              where a question about a saved video can take you straight to the
              moment that answers it.
            </p>
            {["github", "linkedin"].map(
              (key, i) =>
                profile[key] && (
                  <a key={key} href={profile[key]}>
                    {i ? "LinkedIn" : "GitHub"}
                    <ArrowUpRight />
                  </a>
                ),
            )}
          </Fade>
        </section>
        <Contact />
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} {profile.name || "Portfolio"}
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
