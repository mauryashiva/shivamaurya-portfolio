"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react";
import { useTheme } from "next-themes";
import Image from "next/image";
import {
  House,
  CassetteTape,
  Folder,
  Mail,
  Menu,
  ArrowDown,
  ArrowUpRight,
  SkipBack,
  SkipForward,
  ArrowLeft,
  ArrowRight,
  X,
  Sun,
  Moon,
  Maximize2,
  Volume2,
  VolumeX,
  Star,
  Monitor,
  Check,
} from "lucide-react";
import { FaGithub, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { contactEmail, contactMailto } from "@/lib/contact";
import { studioProjects as projects } from "./projects";
import { certificates } from "./certificates";
import { skillGroups } from "./skills";
import { About } from "./about";

const nav = [
  ["top", "Home", House],
  ["projects", "Work", CassetteTape],
  ["certificates", "Files", Folder],
  ["contact", "Contact", Mail],
] as const;
const sections = {
  top: "Home",
  about: "About me",
  projects: "Projects",
  skills: "Skills",
  certificates: "Certificates",
  contact: "Contact",
};
const links = [
  ["Email me", contactMailto, Mail],
  ["WhatsApp", "https://wa.me/917249898729", FaWhatsapp],
  ["LinkedIn", "https://www.linkedin.com/in/mauryashiva", FaLinkedin],
  ["GitHub", "https://github.com/mauryashiva", FaGithub],
] as const;
const resume = "/Shiva_Maurya_Resume.pdf";
type Panel = "menu" | "bio" | "skills" | "work" | "files" | "details";
const external = { target: "_blank", rel: "noopener noreferrer" };
const pad = (n: number) => String(n).padStart(2, "0");
function Stripes() {
  return (
    <i className="stripes" aria-hidden="true">
      <b />
      <b />
      <b />
    </i>
  );
}
function useSwipe(move: (n: number) => void) {
  const start = useRef<[number, number] | null>(null);
  return {
    onTouchStart: (e: TouchEvent) => {
      start.current =
        e.touches.length === 1
          ? [e.touches[0].clientX, e.touches[0].clientY]
          : null;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current[0],
        dy = e.changedTouches[0].clientY - start.current[1];
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4)
        move(dx < 0 ? 1 : -1);
      start.current = null;
    },
  };
}
function Sheet({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      className="sheet"
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div>
        <header>
          <h2>{title}</h2>
          <button className="key" aria-label="Close" onClick={close}>
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
function Gallery({ index }: { index: number }) {
  const p = projects[index];
  const [slide, setSlide] = useState(0);
  const snap = p.screens[slide];
  const swipe = useSwipe((n) =>
    setSlide((slide + n + p.screens.length) % p.screens.length),
  );
  return (
    <>
      <p>{p.description}</p>
      <p className="tech">{p.technologies.join(" · ")}</p>
      <a className="snapshot" {...swipe} href={snap.src} {...external}>
        <Image
          unoptimized
          src={snap.src}
          alt={snap.label}
          width={1000}
          height={600}
        />
        {snap.label} <Maximize2 size={16} />
      </a>
      <div className="thumbnails">
        {p.screens.map((s, i) => (
          <button
            aria-pressed={i === slide}
            key={s.src}
            onClick={() => setSlide(i)}
            aria-label={s.label}
          >
            <Image unoptimized src={s.src} width={120} height={70} alt="" />
          </button>
        ))}
      </div>
      <div className="actions">
        {p.links?.map((l) => (
          <a className="key red" key={l.url} {...external} href={l.url}>
            {l.label} <ArrowUpRight />
          </a>
        ))}
        <a className="key" {...external} href={p.github}>
          Code <FaGithub />
        </a>
      </div>
    </>
  );
}
function TrainSign() {
  return (
    <div className="hanger" id="hero">
      <div className="swing">
        <i className="rope" />
        <i className="rope other" />
        <h1 className="enamel">
          <span className="sr-only">
            Shiva Maurya, Full-Stack Developer &amp; AI Engineer in Mumbai,
            India
          </span>
          <span className="panorama" aria-hidden="true">
            <span className="city" />
            <span className="train" />
            <span className="rail" />
          </span>
        </h1>
      </div>
      <i className="nail" />
    </div>
  );
}
function Deck({
  open,
  index,
  select,
}: {
  open: (p: Panel) => void;
  index: number;
  select: (i: number) => void;
}) {
  const p = projects[index];
  const move = (delta: number) =>
    select((index + delta + projects.length) % projects.length);
  const swipe = useSwipe(move);
  return (
    <section id="projects" aria-label="Projects" {...swipe}>
      <div className="case tv">
        <h2>
          Selected work <Stripes />
        </h2>
        <i className="led" />
        <button
          className="glass"
          onClick={() => open("details")}
          aria-label={"View " + p.title + " project and screenshots"}
        >
          <span className="show" key={index} aria-live="polite">
            <strong>{p.title}</strong>
            {index === 0 ? (
              <span className="graph" aria-hidden="true">
                {[16, 35, 49, 67, 82, 96].map((n) => (
                  <i key={n} style={{ height: n + "%" }} />
                ))}
                <svg
                  viewBox="0 0 210 65"
                  fill="none"
                  stroke="#ff9c3b"
                  strokeWidth="3"
                >
                  <path d="M2 52L38 32L74 37L109 14L144 20L181 3" />
                  {[
                    [3, 52],
                    [38, 32],
                    [74, 37],
                    [109, 14],
                    [144, 20],
                    [181, 3],
                  ].map(([x, y]) => (
                    <circle key={x} cx={x} cy={y} r="3" fill="#042a21" />
                  ))}
                </svg>
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="#ff9833"
                  strokeWidth="3"
                >
                  <path d="M4 16L32 2L60 16V47L32 62L4 47ZM4 16L32 32L60 16M32 32V62M18 9L46 24V36" />
                </svg>
              </span>
            ) : (
              <span className="preview">
                <Image
                  src={p.screens[0].src}
                  alt=""
                  fill
                  sizes="360px"
                  unoptimized
                />
              </span>
            )}
            <span>{p.summary}</span>
            <small>{p.technologies.slice(0, 3).join(" / ")}</small>
          </span>
          <u>
            View project <Maximize2 size={14} />
          </u>
        </button>
        <div className="actions">
          {p.links?.length ? (
            p.links.length === 1 ? (
              <a className="key red" href={p.links[0].url} {...external}>
                Live demo <ArrowUpRight />
              </a>
            ) : (
              <button className="key red" onClick={() => open("details")}>
                Live demos <ArrowUpRight />
              </button>
            )
          ) : (
            <button className="key red" onClick={() => open("details")}>
              Gallery <Maximize2 />
            </button>
          )}
          <a className="key" {...external} href={p.github}>
            Code <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="case player">
        <div className="slot">
          <div className="cassette" key={index}>
            <div className="label">
              <b>{pad(index + 1)}</b>
              {p.title}
              <Stripes />
            </div>
            <div className="wheels">
              <i />
              <b />
              <i />
            </div>
          </div>
        </div>
        <div className="controls">
          <button
            className="key"
            aria-label="Previous project"
            onClick={() => move(-1)}
          >
            <SkipBack fill="currentColor" />
          </button>
          <output>
            {pad(index + 1)} / {pad(projects.length)}
          </output>
          <button
            className="key"
            aria-label="Next project"
            onClick={() => move(1)}
          >
            <SkipForward fill="currentColor" />
          </button>
          <button className="key red" onClick={() => open("work")}>
            All work
          </button>
        </div>
      </div>
    </section>
  );
}
function Files({ show }: { show: () => void }) {
  const [index, set] = useState(0);
  const move = (d: number) =>
    set((index + d + certificates.length) % certificates.length);
  const swipe = useSwipe(move);
  const cert = certificates[index];
  return (
    <section id="certificates" aria-label="Certificates" {...swipe}>
      <div className="file">
        <i />
        <i />
        <i />
        <div className="stock" key={index}>
          <h2>
            Certificates <Stripes />
          </h2>
          <div className="award" aria-live="polite">
            <div>
              <h3>{cert.title}</h3>
              <p>{cert.issuer.name}</p>
            </div>
            <span>
              <Star fill="currentColor" />
            </span>
          </div>
        </div>
        <div className="pocket">
          <div className="controls">
            <button
              className="key"
              aria-label="Previous certificate"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <output>
              {pad(index + 1)} / {pad(certificates.length)}
            </output>
            <button
              className="key"
              aria-label="Next certificate"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
            <a
              className="key"
              {...external}
              href={"/certificate-pdf/" + cert.file + ".pdf"}
            >
              View PDF <ArrowUpRight />
            </a>
          </div>
          <button className="more" onClick={show}>
            All certificates <ArrowUpRight />
          </button>
        </div>
      </div>
    </section>
  );
}
function Telephone() {
  const [lift, setLift] = useState(0);
  return (
    <section className="case phone" id="contact">
      <Stripes />
      <h2>Get in touch</h2>
      <div
        key={lift}
        className={lift ? "lifting receiver" : "receiver"}
        aria-hidden="true"
      >
        <i />
        <b />
      </div>
      {links.map(([label, href, Icon], i) => (
        <a
          key={href}
          className={"key " + (i === 0 ? "red" : "")}
          onClick={() => setLift(lift + 1)}
          href={href}
          {...(i ? external : {})}
        >
          <Icon />
          {label}
          <ArrowUpRight />
        </a>
      ))}
      <a href={contactMailto} className="email">
        {contactEmail}
      </a>
    </section>
  );
}
export default function Studio() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [project, select] = useState(0);
  const [active, setActive] = useState("top");
  const { resolvedTheme, setTheme } = useTheme();
  const [sound, setSound] = useState(false);
  const [still, setStill] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  function click() {
    if (!sound || !window.AudioContext) return;
    const ctx = (audio.current ??= new AudioContext());
    const osc = ctx.createOscillator(),
      gain = ctx.createGain();
    const at = ctx.currentTime;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(680, at);
    osc.frequency.exponentialRampToValueAtTime(92, at + 0.045);
    gain.gain.setValueAtTime(0.08, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(at + 0.06);
  }
  useEffect(() => {
    const desktop = matchMedia("(min-width: 900px)");
    const items = nav.map(([id]) => document.getElementById(id)!);
    let frame = 0;
    function track() {
      frame = 0;
      const end =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 3;
      const hash = location.hash.slice(1);
      const chosen =
        hash === "skills"
          ? "projects"
          : hash === "about" || hash === "hero"
            ? "top"
            : hash;
      let current = "top";
      for (const el of items) {
        if (el.getBoundingClientRect().top < innerHeight * 0.37)
          current = el.id;
      }
      if (desktop.matches)
        current = end
          ? chosen === "certificates"
            ? "certificates"
            : "contact"
          : chosen === "projects"
            ? "projects"
            : "top";
      else if (end)
        current =
          chosen === "certificates" && items[2].getBoundingClientRect().top > 0
            ? "certificates"
            : "contact";
      setActive(current);
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(track);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("hashchange", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("hashchange", queue);
      void audio.current?.close();
    };
  }, []);
  const dark = resolvedTheme === "dark";
  const titles = {
    menu: "Menu",
    bio: "About me",
    skills: "Skills",
    work: "All work",
    files: "Certificates",
    details: projects[project].title,
  };
  return (
    <div
      className={"studio" + (still ? " still" : "")}
      id="top"
      onClickCapture={(e) => {
        if ((e.target as Element).closest("button,a")) click();
      }}
    >
      <div className="wall">
        <header className="mast">
          <a href="#top" className="brand" aria-label="Shiva Maurya home" />
          <button className="key" onClick={() => setPanel("menu")}>
            <Menu />
            Menu
          </button>
        </header>
        <div className="display">
          <div className="intro">
            <TrainSign />
            <div className="actions">
              <a className="key red" href="#projects">
                View work <ArrowDown />
              </a>
              <a className="key" {...external} href={resume}>
                Résumé <ArrowUpRight />
              </a>
            </div>
            <section className="note" id="about">
              <h2>About me</h2>
              <p>
                I build web apps with live data, from inventory forecasts to
                video calls.
              </p>
              <button className="more" onClick={() => setPanel("bio")}>
                More about me <ArrowUpRight />
              </button>
              <Monitor className="doodle" />
            </section>
          </div>
          <div className="work">
            <Deck open={setPanel} index={project} select={select} />
            <section className="note" id="skills">
              <h2>Skills</h2>
              <p>
                Python · TypeScript · Next.js
                <br />
                PyTorch · PostgreSQL · Docker
              </p>
              <button className="more" onClick={() => setPanel("skills")}>
                All skills <ArrowUpRight />
              </button>
            </section>
          </div>
          <Files show={() => setPanel("files")} />
          <div className="phone-mount">
            <Telephone />
          </div>
        </div>
        <footer>
          <a {...external} href="https://x.com/themauryashiva">
            X / Twitter
          </a>{" "}
          ·{" "}
          <a href={resume} {...external}>
            Résumé
          </a>
          <p>© {new Date().getFullYear()} Shiva Maurya</p>
        </footer>
      </div>
      <nav className="dock case" aria-label="Main">
        {nav.map(([id, label, Icon]) => (
          <a
            className={"key " + (active === id ? "red" : "")}
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
          >
            <Icon />
            {label}
          </a>
        ))}
      </nav>
      {panel && (
        <Sheet key={panel} title={titles[panel]} close={() => setPanel(null)}>
          {panel === "menu" && (
            <>
              <div className="rows">
                {Object.entries(sections).map(([id, title]) => (
                  <a key={id} href={"#" + id} onClick={() => setPanel(null)}>
                    {title}
                    <ArrowDown />
                  </a>
                ))}
                <a href={resume} {...external}>
                  Résumé <ArrowUpRight />
                </a>
              </div>
              <div className="toggles">
                <button
                  className="key"
                  onClick={() => setTheme(dark ? "light" : "dark")}
                >
                  {dark ? <Sun /> : <Moon />}
                  {dark ? "Day" : "Night"}
                </button>
                <button
                  className="key"
                  aria-pressed={sound}
                  onClick={() => setSound(!sound)}
                >
                  {sound ? <Volume2 /> : <VolumeX />}Sound
                </button>
                <button
                  className="key"
                  aria-pressed={still}
                  onClick={() => setStill(!still)}
                >
                  {still && <Check />}Pause motion
                </button>
              </div>
            </>
          )}
          {panel === "bio" && (
            <div className="bio">
              <Image
                src="/profile1.jpeg"
                alt="Shiva Maurya"
                width={140}
                height={140}
                unoptimized
              />
              <About />
              <a className="key red" href={resume} {...external}>
                Résumé <ArrowUpRight />
              </a>
            </div>
          )}
          {panel === "skills" &&
            skillGroups.map((g) => (
              <div className="group" key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.skills.join(" · ")}</p>
              </div>
            ))}
          {panel === "work" && (
            <div className="rows">
              {projects.map((p, i) => (
                <button
                  key={p.title}
                  onClick={() => {
                    select(i);
                    setPanel("details");
                  }}
                >
                  {pad(i + 1)}. {p.title}
                  <ArrowUpRight />
                </button>
              ))}
            </div>
          )}
          {panel === "details" && <Gallery index={project} />}
          {panel === "files" && (
            <div className="rows">
              {certificates.map((c) => (
                <a
                  {...external}
                  href={"/certificate-pdf/" + c.file + ".pdf"}
                  key={c.file}
                >
                  <span>
                    {c.title}
                    <small>{c.issuer.name}</small>
                  </span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </Sheet>
      )}
    </div>
  );
}
