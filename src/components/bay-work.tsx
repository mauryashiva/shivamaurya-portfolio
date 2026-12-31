"use client";
import { useState, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Images, Expand } from "lucide-react";
import { bayProjects } from "./projects";

const tags: Record<string, string[]> = {
  Nivo: ["Full-stack"],
  "Supply Chain AI": ["Full-stack", "AI"],
  QuickChat: ["Full-stack", "AI"],
  GenreLab: ["AI"],
  "GymX Fitness": ["Frontend"],
  "Sentiment Analysis": ["AI"],
};
const projects = bayProjects.map((p, i) => ({
  ...p,
  sprite: i,
  tags: tags[p.title],
}));
const external = { target: "_blank", rel: "noopener noreferrer" };
type Project = (typeof projects)[number];
function Illustration({ project: p }: { project: Project }) {
  return (
    <span
      aria-hidden="true"
      className="art"
      style={
        {
          "--x": p.sprite % 2 ? "99.6%" : ".4%",
          "--y": [".2%", "50%", "99.8%"][Math.floor(p.sprite / 2)],
        } as CSSProperties
      }
    />
  );
}
function Links({ project: p }: { project: Project }) {
  return (
    <div className="bay-actions">
      {p.links?.map((l) => (
        <a key={l.url} className="pill primary" href={l.url} {...external}>
          {l.label}
          <ArrowUpRight />
        </a>
      ))}
      <a href={p.github} className="pill" {...external}>
        Code <ArrowUpRight />
      </a>
    </div>
  );
}
export function Gallery({ index }: { index: number }) {
  const project = projects[index];
  const [current, setCurrent] = useState(0);
  const frame = project.screens[current];
  const touch = useRef<[number, number] | null>(null);
  const change = (d: number) =>
    setCurrent(
      (c) => (c + d + project.screens.length) % project.screens.length,
    );
  return (
    <div
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}
    >
      <p>{project.description}</p>
      <p className="tools">{project.technologies.join(" · ")}</p>
      <div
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
        <a href={frame.src} {...external} className="fullshot">
          <Image
            unoptimized
            width={1000}
            height={580}
            src={frame.src}
            alt={frame.label}
          />
          <span aria-live="polite">
            {frame.label} <Expand size={16} />
          </span>
        </a>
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
  const [first, ...rest] = projects.filter(
    (p) => filter === "All" || p.tags.includes(filter),
  );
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
        <article className="feature">
          <button
            aria-label={"View " + first.title + " project and screenshots"}
            className="cover"
            onClick={() => open(first.sprite)}
          >
            <Illustration project={first} />
            <span className="photo-count">
              <Images size={15} />
              {first.screens.length}
            </span>
          </button>
          <div className="feature-body">
            <h3>
              <button onClick={() => open(first.sprite)}>
                {first.title} <ArrowUpRight />
              </button>
            </h3>
            <p>{first.summary}</p>
            <p className="tools">
              {first.technologies.slice(0, 3).join("  ·  ")}
            </p>
            <Links project={first} />
          </div>
        </article>
        {rest.length > 0 && (
          <div className="other-work">
            {rest.map((p) => (
              <button key={p.title} onClick={() => open(p.sprite)}>
                <Illustration project={p} />
                <span>
                  {p.title}
                  <small>{p.summary}</small>
                </span>
                <ArrowUpRight />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
