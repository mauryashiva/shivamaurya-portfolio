"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Maximize2, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import styles from "./projects.module.css";

type Project = {
  title: string;
  summary: string;
  description: string;
  github: string;
  links?: { label: string; url: string }[];
  technologies: string[];
  cover?: string;
  screens: { src: string; label: string }[];
};

const featured: Project = {
  title: "Nivo",
  summary: "An online store with live stock checks and order history.",
  description:
    "Shoppers can browse products, check stock as they choose a variant, and review past orders.",
  github: "https://github.com/mauryashiva/nivo",
  links: [{ label: "Live demo", url: "https://nivo-client.vercel.app/" }],
  technologies: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
  screens: [
    { src: "/projects/nivo-1.webp", label: "Storefront" },
    { src: "/projects/nivo-2.webp", label: "Product options and availability" },
    { src: "/projects/nivo-3.webp", label: "Shopping bag" },
  ],
};

const highlights: Project[] = [
  {
    title: "Supply Chain AI",
    summary: "Inventory and demand forecasting.",
    description:
      "A dashboard for tracking stock, orders and deliveries. Live inventory updates and demand forecasts help teams plan what to reorder.",
    github: "https://github.com/mauryashiva/supply-chain-ai-dashboard",
    links: [
      { label: "Admin", url: "https://supply-chain-ai-dashboard-admin.vercel.app" },
      { label: "Customer", url: "https://supply-chain-ai-dashboard-customer.vercel.app" },
    ],
    technologies: ["FastAPI", "React", "Supabase", "Groq AI", "WebSockets"],
    screens: [
      { src: "/projects/supplychain-1.png", label: "Inventory and revenue dashboard" },
      { src: "/projects/supplychain-2.png", label: "Delivery map" },
      { src: "/projects/supplychain-3.png", label: "Customer storefront" },
    ],
  },
  {
    title: "QuickChat",
    summary: "Messaging and video\u00a0calls.",
    description:
      "A real-time chat app with online status, peer-to-peer video calls and an AI assistant that follows the conversation.",
    github: "https://github.com/mauryashiva/QuickChat",
    links: [{ label: "Live demo", url: "https://quick-chat-opal-nu.vercel.app/" }],
    technologies: ["MongoDB", "Express", "React", "Socket.IO", "WebRTC"],
    cover: "/projects/quickchat-cover.svg",
    screens: [
      { src: "/projects/quickchat-3.png", label: "Chat conversation" },
      { src: "/projects/quickchat-1.png", label: "Create an account" },
      { src: "/projects/quickchat-2.png", label: "Profile settings" },
    ],
  },
];

const moreProjects: Project[] = [
  {
    title: "GenreLab",
    summary: "Music genre classification.",
    description:
      "Upload a media file to identify its music genre, compare prediction scores and revisit recent results stored in your browser.",
    github: "https://github.com/mauryashiva/media-genre-classifier",
    technologies: ["PyTorch", "FastAPI", "Librosa", "CNN", "IndexedDB"],
    screens: [
      { src: "/projects/genrelab-2.png", label: "Genre predictions" },
      { src: "/projects/genrelab-1.png", label: "Media upload and history" },
    ],
  },
  {
    title: "GymX Fitness",
    summary: "Exercise search and workout plans.",
    description:
      "Find exercises by body area, explore a library of over 1,300 exercises offline and follow a weekly home workout plan.",
    github: "https://github.com/mauryashiva/GymX-Fitness",
    links: [{ label: "Live demo", url: "https://gym-x-fitness.vercel.app/" }],
    technologies: ["React", "Tailwind", "Fuse.js", "Vite"],
    screens: [
      { src: "/projects/gymx-1.png", label: "Exercise search" },
      { src: "/projects/gymx-2.png", label: "Exercises by body area" },
      { src: "/projects/gymx-3.png", label: "Weekly home plan" },
    ],
  },
  {
    title: "Sentiment Analysis",
    summary: "Text analysis and interactive charts.",
    description:
      "Upload a CSV file to classify text as positive, neutral or negative with RoBERTa. Track progress, explore the charts and export filtered results.",
    github: "https://github.com/mauryashiva/sentiment-analysis-webapp",
    technologies: ["Hugging Face", "FastAPI", "WebSockets", "Recharts"],
    screens: [
      { src: "/projects/sentiment-2.png", label: "Sentiment breakdown and results" },
      { src: "/projects/sentiment-1.png", label: "CSV upload" },
    ],
  },
];

const komaWall: Project = {
  title: "KomaWall",
  summary: "Discover and apply animated video wallpapers for Windows.",
  description:
    "Browse live wallpapers, preview a scene in desktop or portrait mode, or upload an MP4 or WebM video. Copy the setup command to apply it on Windows.",
  github: "https://github.com/mauryashiva/komawall",
  links: [{ label: "Live demo", url: "https://getkomawall.vercel.app/" }],
  technologies: ["Next.js", "NestJS", "TypeScript"],
  screens: [
    { src: "/projects/komawall-1.webp", label: "KomaWall wallpaper gallery" },
    { src: "/projects/komawall-2.webp", label: "Windows desktop preview" },
    { src: "/projects/komawall-3.webp", label: "Video upload form" },
  ],
};

export const bayProjects = [featured, komaWall, ...highlights, ...moreProjects];
export const studioProjects = [...highlights, featured, ...moreProjects];

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="relative flex w-fit flex-wrap items-center gap-x-4 max-[360px]:gap-x-2 font-bold tracking-tight sm:gap-x-5">
      {project.links?.map(({ url, label }) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 rounded-sm text-(--accent) underline-offset-4 hover:underline"
        >
          {label}
          <ArrowUpRight aria-hidden="true" size="1em" />
        </a>
      ))}
      {project.links && <span aria-hidden="true" className="h-6 w-px bg-(--rule)" />}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm underline-offset-4 hover:underline"
      >
        <SiGithub aria-hidden="true" size="1.15em" />
        GitHub
      </a>
    </div>
  );
}

function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [screen, setScreen] = useState(project.screens[0]);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className={`${styles.details} m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl bg-background text-(--ink) shadow-2xl`}
    >
      <div className="px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-background pt-4 pb-2 sm:pt-6">
          <h3 id="project-title" className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            {project.title}
          </h3>
          <button
            type="button"
            aria-label="Close project details"
            onClick={() => dialog.current?.close()}
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-muted"
          >
            <X aria-hidden="true" size={22} />
          </button>
        </div>
        <p className="leading-relaxed text-(--secondary)">{project.description}</p>
        <p className="mt-3 text-sm font-medium text-(--secondary)">
          {project.technologies.join("  ·  ")}
        </p>
        <div className="mt-2 mb-4 max-sm:text-sm">
          <ProjectLinks project={project} />
        </div>
        <a
          href={screen.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${screen.label} in a new tab`}
          className={`relative block overflow-hidden rounded-lg border bg-muted ${project === featured ? "aspect-16/10" : "aspect-2/1"}`}
        >
          <Image
            key={screen.src}
            src={screen.src}
            alt={screen.label}
            fill
            sizes="(max-width: 768px) 94vw, 704px"
            className="object-contain"
          />
          <span className="absolute right-2 bottom-2 rounded-md bg-black/65 p-2 text-white">
            <Maximize2 aria-hidden="true" size={15} />
          </span>
        </a>
        <div className="mt-4 flex justify-center gap-3">
          {project.screens.map((item) => (
            <button
              type="button"
              key={item.src}
              aria-label={`Show ${item.label}`}
              aria-pressed={screen === item}
              onClick={() => setScreen(item)}
              className="relative h-12 w-22 overflow-hidden rounded-md border aria-pressed:ring-2 aria-pressed:ring-(--accent) aria-pressed:ring-offset-2 aria-pressed:ring-offset-background sm:h-14 sm:w-26"
            >
              <Image src={item.src} alt="" fill sizes="104px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

function ProjectRow({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <li className={styles.item}>
      <span className={`${styles.cover} aspect-[1.86]`}>
        <Image
          src={project.cover ?? project.screens[0].src}
          alt=""
          fill
          sizes="(max-width: 1023px) 46vw, (max-width: 1280px) 32vw, 384px"
          className="object-fill"
        />
      </span>
      <div>
        <h3 className="leading-tight font-bold tracking-[-0.045em]">
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="flex items-baseline gap-[0.35em] rounded-sm text-left after:absolute after:inset-0 hover:text-(--accent) focus-visible:text-(--accent)"
          >
            {project.title}
            <ArrowUpRight aria-hidden="true" className="size-[0.85em] shrink-0 self-center" />
          </button>
        </h3>
        <p className="mt-1 leading-[1.4] tracking-[-0.02em] text-(--secondary) text-pretty sm:mt-1.5">
          {project.summary}
        </p>
      </div>
    </li>
  );
}

export function Projects() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const extra = useRef<HTMLUListElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const didExpand = useRef(false);

  // Expanded rows precede their toggle. Keep keyboard focus and the viewport together.
  useEffect(() => {
    if (!didExpand.current) return;
    const region = expanded ? extra.current : toggle.current;
    const target = expanded ? region?.querySelector("button") : toggle.current;
    target?.focus({ preventScroll: true });
    region?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [expanded]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`${styles.work} mx-auto w-full max-w-7xl scroll-mt-6 px-5 pb-12 sm:px-6`}
    >
      <h2
        id="projects-heading"
        className="mb-6 text-[clamp(2rem,9.1vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.045em] md:mb-10 md:text-[clamp(2.75rem,5vw,3.75rem)]"
      >
        Selected Work<span aria-hidden="true" className="text-(--accent)">.</span>
      </h2>

      <article className={`${styles.featured} relative border-b border-(--rule) pb-4 md:pb-9`}>
        <picture className={`${styles.cover} aspect-[51/31] sm:aspect-16/10`}>
          <source media="(max-width: 639px)" srcSet="/projects/nivo-mobile.webp" />
          <Image
            src={featured.screens[0].src}
            alt="Nivo storefront with a featured pair of wireless headphones"
            unoptimized
            width={1344}
            height={840}
            className="size-full object-cover"
          />
        </picture>
        <div className="text-[clamp(1.0625rem,4.7vw,1.25rem)] md:text-[clamp(1rem,1.95vw,1.5rem)]">
          <p className="mb-3 hidden text-[0.78em] font-extrabold tracking-[0.045em] text-(--accent) uppercase md:block">
            E-commerce
          </p>
          <h3 className="text-[1.8em] leading-[1.1] font-extrabold tracking-[-0.05em] md:text-[2.75em]">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setActive(featured)}
              className="rounded-sm after:absolute after:inset-0 hover:text-(--accent) focus-visible:text-(--accent)"
            >
              {featured.title}
            </button>
          </h3>
          <p className="mt-1 max-w-[27ch] leading-[1.38] tracking-[-0.025em] md:mt-4">{featured.summary}</p>
          <p className="mt-5 hidden text-[0.82em] tracking-tight text-(--secondary) md:block">
            {featured.technologies.slice(0, 3).join("  ·  ")}
          </p>
          <div className="mt-1.5 md:mt-5 lg:mt-8">
            <ProjectLinks project={featured} />
          </div>
        </div>
      </article>

      <ul className={styles.list}>
        {highlights.map((project) => (
          <ProjectRow key={project.title} project={project} onOpen={() => setActive(project)} />
        ))}
      </ul>
      <ul ref={extra} id="more-projects" hidden={!expanded} className={`${styles.list} ${styles.more} scroll-mb-32 md:scroll-mb-20`}>
        {moreProjects.map((project) => (
          <ProjectRow key={project.title} project={project} onOpen={() => setActive(project)} />
        ))}
      </ul>
      <button
        ref={toggle}
        type="button"
        aria-controls="more-projects"
        aria-expanded={expanded}
        onClick={() => {
          didExpand.current = true;
          setExpanded((open) => !open);
        }}
        className="mx-auto mt-2 flex min-h-12 items-center gap-2 rounded-lg px-3 text-[1.0625rem] font-bold tracking-tight text-(--accent) hover:bg-muted sm:mt-3 sm:text-lg lg:text-xl"
      >
        {expanded ? "Show fewer projects" : "View all projects"}
        <ChevronDown aria-hidden="true" size="1.15em" className="motion-safe:transition-transform in-aria-expanded:rotate-180" />
      </button>

      {active && <ProjectDetails project={active} onClose={() => setActive(null)} />}
    </section>
  );
}

