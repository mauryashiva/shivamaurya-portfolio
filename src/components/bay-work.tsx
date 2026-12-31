"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Images,
  Expand,
  Shrink,
  ChevronLeft,
  ChevronRight,
  Github,
} from "lucide-react";
import {
  SiNextdotjs,
  SiNestjs,
  SiTypescript,
  SiPostgresql,
  SiFastapi,
  SiReact,
  SiSupabase,
  SiMongodb,
  SiExpress,
  SiPytorch,
  SiTailwindcss,
  SiHuggingface,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { bayProjects } from "./projects";

const tags: Record<string, string[]> = {
  Nivo: ["Full-stack"],
  KomaWall: ["Full-stack"],
  "Supply Chain AI": ["Full-stack", "AI"],
  QuickChat: ["Full-stack", "AI"],
  GenreLab: ["AI"],
  "GymX Fitness": ["Frontend"],
  "Sentiment Analysis": ["AI"],
};
const icons: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  NestJS: SiNestjs,
  TypeScript: SiTypescript,
  PostgreSQL: SiPostgresql,
  FastAPI: SiFastapi,
  React: SiReact,
  Supabase: SiSupabase,
  MongoDB: SiMongodb,
  Express: SiExpress,
  PyTorch: SiPytorch,
  Tailwind: SiTailwindcss,
  "Hugging Face": SiHuggingface,
};
const external = { target: "_blank", rel: "noopener noreferrer" };
type Project = (typeof bayProjects)[number];

function Links({
  project,
  preview,
}: {
  project: Project;
  preview?: () => void;
}) {
  return (
    <div className="bay-actions">
      {project.links?.map((l) => (
        <a key={l.url} href={l.url} className="pill primary" {...external}>
          {l.label}
          <ArrowUpRight />
        </a>
      ))}
      {!project.links?.length && preview && (
        <button className="pill primary" onClick={preview}>
          Gallery <Images />
        </button>
      )}
      <a className="pill" href={project.github} {...external}>
        <Github />
        Code
      </a>
    </div>
  );
}

export function Gallery({ index }: { index: number }) {
  const project = bayProjects[index];
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const count = project.screens.length;
  const frame = project.screens[current];
  const touch = useRef<[number, number] | null>(null);
  const change = (delta: number) =>
    setCurrent((c) => (c + delta + count) % count);
  useEffect(() => {
    function navigate(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") setCurrent((c) => (c + count - 1) % count);
      if (e.key === "ArrowRight") setCurrent((c) => (c + 1) % count);
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [count]);
  return (
    <div className={"gallery" + (expanded ? " enlarged" : "")}>
      <div className="gallery-info">
        <p>{project.description}</p>
        <p className="tools">{project.technologies.join(" · ")}</p>
      </div>
      <button
        className="fullshot"
        onClick={() => setExpanded(!expanded)}
        aria-label={expanded ? "Exit full screen" : "Full screen preview"}
        aria-pressed={expanded}
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1
              ? [e.touches[0].clientX, e.touches[0].clientY]
              : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const x = e.changedTouches[0].clientX - touch.current[0],
            y = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4)
            change(x < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <Image
          unoptimized
          key={frame.src}
          width={1000}
          height={580}
          src={frame.src}
          alt={frame.label}
        />
        <span>{expanded ? <Shrink size={18} /> : <Expand size={18} />}</span>
      </button>
      <div className="frame-nav">
        <button
          className="circle"
          aria-label="Previous screenshot"
          onClick={() => change(-1)}
        >
          <ChevronLeft />
        </button>
        <a href={frame.src} {...external} aria-live="polite">
          {current + 1}/{count} · {frame.label} <ArrowUpRight size={15} />
        </a>
        <button
          className="circle"
          aria-label="Next screenshot"
          onClick={() => change(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="thumbs">
        {project.screens.map((s, i) => (
          <button
            key={s.src}
            aria-label={s.label}
            aria-pressed={current === i}
            onClick={() => setCurrent(i)}
          >
            <Image unoptimized width={116} height={72} src={s.src} alt="" />
          </button>
        ))}
      </div>
      <Links project={project} />
    </div>
  );
}

export function Work({ open }: { open: (index: number) => void }) {
  const [filter, setFilter] = useState("All");
  return (
    <section
      id="projects"
      className="bound block-space"
      aria-labelledby="works"
    >
      <h2 id="works">
        Selected <em>work</em>{" "}
        <span className="spark" aria-hidden="true">
          ✦
        </span>
      </h2>
      <div className="filters" role="group" aria-label="Filter work">
        {["All", "Full-stack", "AI", "Frontend"].map((f) => (
          <button
            key={f}
            className="pill"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="project-grid" key={filter}>
        {bayProjects.map((project, index) => {
          if (filter !== "All" && !tags[project.title]?.includes(filter))
            return null;
          const preview = () => open(index);
          const cover = project.screens[0];
          return (
            <article className="feature" key={project.title}>
              <button
                className="cover"
                aria-label={"View " + project.title + " screenshots"}
                onClick={preview}
              >
                <Image
                  src={cover.src}
                  alt={cover.label}
                  fill
                  sizes="(min-width: 1024px) 350px, (min-width: 680px) 44vw, 92vw"
                  quality={75}
                />
                <span className="photo-count">
                  <Images size={15} />
                  {project.screens.length}
                </span>
              </button>
              <div className="feature-body">
                <h3>
                  <button onClick={preview}>
                    {project.title}
                    <ArrowUpRight size={19} />
                  </button>
                </h3>
                <p>{project.summary}</p>
                <ul className="stack-list" aria-label="Technologies">
                  {project.technologies.slice(0, 3).map((name) => {
                    const Logo = icons[name];
                    return (
                      <li key={name}>
                        {Logo && <Logo aria-hidden="true" />}
                        {name}
                      </li>
                    );
                  })}
                </ul>
                <Links project={project} preview={preview} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
