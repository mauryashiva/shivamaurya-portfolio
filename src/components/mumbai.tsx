"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
  ArrowUpRight,
  ArrowDown,
  House,
  Layers,
  FileText,
  Mail,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  Pause,
  Play,
  Monitor,
  VolumeX,
  Volume2,
  TrainFront,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiPython,
  SiNestjs,
  SiPostgresql,
  SiPytorch,
} from "react-icons/si";
import { certificates } from "./certificates";
import { skillGroups } from "./skills";
import { bayProjects } from "./projects";
import { contactEmail, contactMailto } from "@/lib/contact";
import { Portrait } from "./portrait";
import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";
import { Skyline } from "./skyline";
import { Work, Gallery } from "./bay-work";

const routes = [
  ["top", "Home", House],
  ["projects", "Work", Layers],
  ["certificates", "Files", FileText],
  ["contact", "Contact", Mail],
] as const;
const sections = {
  top: "Home",
  about: "About me",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  certificates: "Certificates",
  contact: "Contact",
};
const skills = [
  ["React", SiReact],
  ["Next.js", SiNextdotjs],
  ["Python", SiPython],
  ["NestJS", SiNestjs],
  ["PostgreSQL", SiPostgresql],
  ["PyTorch", SiPytorch],
] as const;
const social = {
  GitHub: "https://github.com/mauryashiva",
  LinkedIn: "https://www.linkedin.com/in/mauryashiva",
  X: "https://x.com/themauryashiva",
  Résumé: "/Shiva_Maurya_Resume.pdf",
};
const external = { target: "_blank", rel: "noopener noreferrer" };
type Panel = "Menu" | "About me" | "Skills" | "SKM Steels" | number;
const whatsapp = "https://wa.me/917249898729";
const orbitLinks = [
  ["Email Shiva", contactMailto, Mail],
  ["GitHub", social.GitHub, FaGithub],
  ["LinkedIn", social.LinkedIn, FaLinkedinIn],
  ["WhatsApp", whatsapp, FaWhatsapp],
  ["X", social.X, FaXTwitter],
] as const;

function ProfileLinks() {
  return (
    <div className="orbit">
      <div className="orbit-trail" aria-hidden="true">
        <i />
        <i />
      </div>
      <Portrait />
      <nav aria-label="Connect with Shiva">
        {orbitLinks.map(([label, href, Icon], index) => (
          <a
            key={label}
            style={
              {
                "--angle": `${-index / orbitLinks.length}turn`,
              } as React.CSSProperties
            }
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith("https:") ? external : {})}
          >
            <Icon aria-hidden="true" />
          </a>
        ))}
      </nav>
    </div>
  );
}

function Navigation() {
  const ref = useRef<HTMLElement>(null);
  const [current, select] = useState<string>("top");
  useEffect(() => {
    const targets = routes.map(([id]) => document.getElementById(id)!);
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const fraction = Math.min(1, Math.max(0, scrollY / Math.max(1, max)));
      ref.current?.style.setProperty("--trip", fraction * 100 + "%");
      let active = "top";
      for (const el of targets)
        if (el.getBoundingClientRect().top < innerHeight * 0.35) active = el.id;
      if (fraction >= 0.999)
        active =
          location.hash === "#certificates" &&
          targets[2].getBoundingClientRect().top >= 0
            ? "certificates"
            : "contact";
      select(active);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("hashchange", queue);
    queue();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("hashchange", queue);
    };
  }, []);
  return (
    <nav className="station" ref={ref} aria-label="Portfolio">
      <div className="progress-rail" aria-hidden="true">
        <TrainFront />
      </div>
      {routes.map(([id, name, Icon]) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={id === current ? "location" : undefined}
        >
          <Icon />
          {name}
        </a>
      ))}
    </nav>
  );
}
function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = box.current!;
    el.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    <dialog
      className="bay-dialog"
      ref={box}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div>
        <header>
          <h2>{title}</h2>
          <button className="circle" onClick={close} aria-label="Close">
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
function Story({ open }: { open: (p: Panel) => void }) {
  return (
    <div className="story bound">
      <section id="about">
        <h2>About me</h2>
        <p>
          I build full-stack apps in Mumbai, from real-time chat to inventory
          forecasting.{" "}
          <button className="inline-link" onClick={() => open("About me")}>
            More <ArrowUpRight />
          </button>
        </p>
      </section>
      <section id="skills">
        <div className="split">
          <h2>Skills</h2>
          <button className="inline-link" onClick={() => open("Skills")}>
            All skills <ArrowUpRight />
          </button>
        </div>
        <ul className="skill-list">
          {skills.map(([n, Logo]) => (
            <li key={n}>
              <Logo aria-hidden="true" />
              {n}
            </li>
          ))}
        </ul>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        <button
          className="experience"
          onClick={() => open("SKM Steels")}
          aria-label="Read the SKM Steels freelance case study"
        >
          <svg viewBox="0 0 56 56" aria-hidden="true">
            <path d="M2 35 36 19 54 25 20 42Z" fill="#bbcfea" />
            <path
              d="M2 35 20 42V47L2 40ZM20 42 54 25V30L20 47Z"
              fill="#50638c"
            />
            <path d="M12 35V18L46 1V18Z" fill="#38507a" />
            <path d="M9 36V15L13 16V37Z" fill="#9cb0d0" />
            <path d="M2 18 36 2 54 8 20 25Z" fill="#c9dcf7" />
            <path d="M2 18 20 25V30L2 23Z" fill="#819ac4" />
            <path d="M20 25 54 8V13L20 30Z" fill="#516589" />
          </svg>
          <span>
            <span className="split">
              <strong>SKM Steels</strong>
              <b>Freelance</b>
            </span>
            Full-stack developer
            <span className="summary">
              Built purchasing, inventory and finance workflows for a
              multi-division ERP.
            </span>
            <span className="inline-link">
              Case study <ArrowUpRight />
            </span>
          </span>
        </button>
      </section>
    </div>
  );
}
function Files() {
  const [expanded, set] = useState(false);
  const more = useRef<HTMLAnchorElement>(null);
  const heading = useRef<HTMLElement>(null);
  return (
    <section id="certificates" ref={heading} className="bound block-space">
      <h2>
        Certificates{" "}
        <span className="spark" aria-hidden="true">
          ✦
        </span>
      </h2>
      <div id="credentials">
        {certificates
          .slice(0, expanded ? certificates.length : 3)
          .map(({ title, issuer, file }, index) => (
            <a
              key={file}
              ref={index === 3 ? more : null}
              className="credential"
              href={"/certificate-pdf/" + file + ".pdf"}
              {...external}
            >
              <span aria-hidden="true">{issuer.logo}</span>
              <span>
                <strong>{title}</strong>
                {issuer.name}
              </span>
              <ArrowUpRight />
            </a>
          ))}
      </div>
      <button
        className="pill"
        aria-expanded={expanded}
        aria-controls="credentials"
        onClick={() => {
          set(!expanded);
          requestAnimationFrame(() => {
            if (expanded) heading.current?.scrollIntoView();
            else more.current?.focus();
          });
        }}
      >
        {expanded
          ? "Show fewer"
          : "View all " + certificates.length + " certificates"}
        <ChevronDown />
      </button>
    </section>
  );
}
function Contact() {
  const [message, setMessage] = useState("");
  const text = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(""), 3200);
      return () => clearTimeout(t);
    }
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setMessage("Email copied");
    } catch {
      if (text.current) {
        const r = document.createRange();
        r.selectNodeContents(text.current);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(r);
      }
      setMessage("Select and copy the address");
    }
  }
  return (
    <section id="contact">
      <div className="say">
        <h2>
          <span className="spark">✦</span> Let’s <em>talk</em>{" "}
          <span className="spark">✦</span>
        </h2>
        <p>Have a project in mind?</p>
        <button className="copy" aria-label="Copy email address" onClick={copy}>
          <span ref={text}>{contactEmail}</span>
          {message === "Email copied" ? <Check /> : <Copy />}
        </button>
        <span role="status" className="feedback">
          {message}
        </span>
        <div className="bay-actions">
          <a href={contactMailto} className="pill primary">
            Email me <ArrowUpRight />
          </a>
          <a className="pill" href={whatsapp} {...external}>
            WhatsApp <ArrowUpRight />
          </a>
        </div>
        <div className="socials">
          {Object.entries(social).map(([n, url]) => (
            <a key={n} {...external} href={url}>
              {n}
              {n === "Résumé" && <ArrowUpRight />}
            </a>
          ))}
        </div>
        <footer>© {new Date().getFullYear()} Shiva Maurya</footer>
      </div>
    </section>
  );
}
export default function Mumbai() {
  const { resolvedTheme, theme, setTheme } = useTheme();
  const [panel, open] = useState<Panel | null>(null);
  const [still, pause] = useState(false);
  const [sound, enable] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        pause(localStorage.getItem("bay-reduced") === "true");
      } catch {}
    });
    return () => {
      cancelAnimationFrame(frame);
      void audio.current?.close();
    };
  }, []);
  function play() {
    if (!sound || !window.AudioContext) return;
    const ctx = (audio.current ??= new AudioContext());
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = ctx.currentTime;
    osc.frequency.setValueAtTime(740, t);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.05);
    gain.gain.setValueAtTime(0.04, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(t + 0.08);
  }
  return (
    <div
      className={"bay" + (still ? " quiet" : "")}
      id="top"
      onClickCapture={(e) => {
        if ((e.target as Element).closest("a,button")) play();
      }}
    >
      <header className="bar">
        <div>
          <a className="wordmark" href="#top" aria-label="Shiva Maurya home">
            <Moon fill="currentColor" />
            <sup>✦</sup> SM
          </a>
          <Navigation />
          <button
            className="circle mode"
            aria-label="Switch light and dark theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Moon />
            <Sun />
          </button>
          <button className="menu-button" onClick={() => open("Menu")}>
            Menu <Menu />
          </button>
        </div>
      </header>
      <section id="hero" className="landing">
        <div className="constellation" aria-hidden="true" />
        <div className="intro">
          <ProfileLinks />
          <div className="greeting">
            <span className="location">
              <MapPin size={17} /> Mumbai, India
            </span>
            <h1>
              Shiva <em>Maurya</em>
            </h1>
            <p>Full-Stack Developer &amp; AI Engineer</p>
            <div className="bay-actions">
              <a href="#projects" className="pill primary">
                View work <ArrowDown />
              </a>
              <a href={social.Résumé} className="pill" {...external}>
                Résumé <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <Skyline />
      </section>
      <Story open={open} />
      <Work open={open} />
      <Files />
      <Contact />
      {panel !== null && (
        <Dialog
          title={typeof panel === "number" ? bayProjects[panel].title : panel}
          close={() => open(null)}
        >
          {panel === "Menu" && (
            <>
              <div className="menu-list">
                {Object.entries(sections).map(([id, title]) => (
                  <a key={id} href={"#" + id} onClick={() => open(null)}>
                    {title}
                    <ChevronRight />
                  </a>
                ))}
                <a href={social.Résumé} {...external}>
                  Résumé <ArrowUpRight />
                </a>
              </div>
              <div className="options">
                <button
                  className="pill"
                  aria-pressed={theme === "system"}
                  onClick={() => setTheme("system")}
                >
                  <Monitor />
                  System theme
                </button>
                <button
                  className="pill"
                  aria-pressed={still}
                  onClick={() => {
                    pause(!still);
                    try {
                      localStorage.setItem("bay-reduced", String(!still));
                    } catch {}
                  }}
                >
                  {still ? <Play /> : <Pause />}
                  {still ? "Resume motion" : "Pause motion"}
                </button>
                <button
                  className="pill"
                  aria-pressed={sound}
                  onClick={() => enable(!sound)}
                >
                  {sound ? <Volume2 /> : <VolumeX />}Sound
                </button>
              </div>
            </>
          )}
          {panel === "About me" && (
            <div className="bio">
              <Image
                src="/profile1.jpeg"
                alt="Shiva Maurya"
                width={130}
                height={130}
                unoptimized
              />
              <p>
                I’m Shiva, a full-stack developer based in Mumbai with a
                background in information technology. I work with TypeScript and
                Python to connect web interfaces, APIs and machine learning
                models.
              </p>
              <p>
                I built Nivo for online shopping, QuickChat for messaging and
                video calls, and a supply chain dashboard for tracking stock and
                forecasting demand. My freelance work includes a multi-division
                ERP for SKM Steels.
              </p>
              <a className="pill primary" href={social.Résumé} {...external}>
                Résumé <ArrowUpRight />
              </a>
            </div>
          )}
          {panel === "Skills" &&
            skillGroups.map((g) => (
              <div className="group" key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.skills.join(" · ")}</p>
              </div>
            ))}
          {panel === "SKM Steels" && (
            <div className="case-study">
              <strong>Freelance full-stack developer</strong>
              <p>
                I worked on an ERP for SKM Steels to help teams manage
                purchases, inventory and finance across divisions.
              </p>
              <h3>Shared records</h3>
              <p>
                I built controls so the head office could maintain item and
                ledger records while each division could view the records
                available to it.
              </p>
              <h3>Purchasing and finance</h3>
              <p>
                I worked on purchase bills, configurable charges and tax
                calculations, and the accounting entries created from those
                bills.
              </p>
              <h3>Tools</h3>
              <p>
                Next.js · NestJS · TypeScript · Prisma · PostgreSQL · Supabase
              </p>
            </div>
          )}
          {typeof panel === "number" && <Gallery index={panel} />}
        </Dialog>
      )}
    </div>
  );
}
