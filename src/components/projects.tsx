"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Github,
  LayoutDashboard,
  UserCircle,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { CarouselControls, usePhoneLayout } from "./carousel-controls";
import { cn } from "@/lib/utils";

/* ---------- Types ---------- */

type ProjectLink = {
  label: string;
  url: string;
  icon?: React.ReactNode;
};

type Project = {
  title: string;
  description: string;
  github: string;
  images: string[];
  tags: string[];
  featured?: boolean;
  links?: ProjectLink[];
};

/* ---------- Animation Constants ---------- */

const fastSpring = {
  type: "spring" as const,
  stiffness: 260,
  damping: 20,
};

/* ---------- Sub-Component: Professional Gallery ---------- */

function ProjectGallery({
  images,
  title,
  autoPlay,
}: {
  autoPlay: boolean;
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay, images.length]);

  return (
    <div className="relative w-full aspect-16/10 group/gallery overflow-hidden bg-muted">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={`${title} ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots - Updated Styling */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-30 max-sm:gap-5">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.preventDefault();
              setIndex(idx);
            }}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300 max-sm:relative max-sm:after:absolute max-sm:after:-inset-x-2 max-sm:after:-inset-y-3",
              index === idx
                ? "w-8 bg-white"
                : "w-1.5 bg-white/50 hover:bg-white/80",
            )}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>

      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60" />
    </div>
  );
}

/* ---------- Data ---------- */

const projects: Project[] = [
  {
    title: "Nivo - E-Commerce Platform",
    description:
      "Online store with live stock checks and order history.",
    github: "https://github.com/mauryashiva/nivo",
    images: [
      "/projects/nivo-1.webp",
      "/projects/nivo-2.webp",
      "/projects/nivo-3.webp",
    ],
    tags: ["Next.js", "NestJS", "TypeScript", "PostgreSQL"],
    links: [{ label: "Live Demo", url: "https://nivo-client.vercel.app/" }],
  },
  {
    title: "Supply Chain AI Dashboard",
    description:
      "Enterprise SCM platform with Supabase Auth, AI demand forecasting, and real-time WebSocket sync for inventory management.",
    github: "https://github.com/mauryashiva",
    images: [
      "/projects/supplychain-1.png",
      "/projects/supplychain-2.png",
      "/projects/supplychain-3.png",
    ],
    tags: ["FastAPI", "React", "Supabase", "Groq AI"],
    links: [
      {
        label: "Admin",
        url: "https://supply-chain-ai-dashboard-admin.vercel.app",
        icon: <LayoutDashboard size={14} />,
      },
      {
        label: "Customer",
        url: "https://supply-chain-ai-dashboard-customer.vercel.app",
        icon: <UserCircle size={14} />,
      },
    ],
  },
  {
    title: "QuickChat - Real-Time App",
    description:
      "MERN stack suite with WebRTC P2P calls, Socket.IO presence, and a context-aware AI assistant.",
    github: "https://github.com/mauryashiva/QuickChat",
    images: [
      "/projects/quickchat-1.png",
      "/projects/quickchat-2.png",
      "/projects/quickchat-3.png",
    ],
    tags: ["MongoDB", "Express", "React", "WebRTC"],
    links: [
      { label: "Live Demo", url: "https://quick-chat-opal-nu.vercel.app/" },
    ],
  },
  {
    title: "GenreLab - AI Classification",
    description:
      "PyTorch CNN engine that classifies media genres in real-time with local-first IndexedDB storage.",
    github: "https://github.com/mauryashiva/media-genre-classifier",
    images: ["/projects/genrelab-1.png", "/projects/genrelab-2.png"],
    tags: ["PyTorch", "FastAPI", "Librosa", "CNN"],
  },
  {
    title: "GymX Fitness Website",
    description:
      "Offline-first React app with 1,300+ local exercises and Fuse.js smart search.",
    github: "https://github.com/mauryashiva/GymX-Fitness",
    images: [
      "/projects/gymx-1.png",
      "/projects/gymx-2.png",
      "/projects/gymx-3.png",
    ],
    tags: ["React", "Tailwind", "Fuse.js", "Vite"],
    links: [{ label: "Live Demo", url: "https://gym-x-fitness.vercel.app/" }],
  },
  {
    title: "Sentiment Analysis WebApp",
    description:
      "FastAPI tool using RoBERTa Transformers and WebSockets for real-time CSV data analysis.",
    github: "https://github.com/mauryashiva/sentiment-analysis-webapp",
    images: ["/projects/sentiment-1.png", "/projects/sentiment-2.png"],
    tags: ["Hugging Face", "FastAPI", "WebSockets", "Recharts"],
  },
];

/* ---------- Main Component ---------- */

export function Projects() {
  const phone = usePhoneLayout();
  const reducedMotion = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  function step(direction: -1 | 1) {
    const row = track.current;
    if (!row) return;
    const target = row.children[current + direction] as HTMLElement | undefined;
    if (!target) return;
    row.scrollTo({
      left: target.offsetLeft - (row.children[0] as HTMLElement).offsetLeft,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  // Rotation can reset the track's scroll position when switching to the grid.
  useEffect(() => {
    const row = track.current;
    if (!phone || !row) return;
    const observer = new ResizeObserver(updatePosition);
    observer.observe(row);
    return () => observer.disconnect();
  }, [phone]);

  function updatePosition() {
    const row = track.current;
    if (!row || row.children.length < 2) return;
    const first = row.children[0] as HTMLElement;
    const second = row.children[1] as HTMLElement;
    const stride = second.offsetLeft - first.offsetLeft;
    if (!stride) return;
    const nearest = Math.round(row.scrollLeft / stride);
    setCurrent(Math.max(0, Math.min(nearest, projects.length - 1)));
  }

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 pt-0 pb-12 max-sm:w-full max-sm:scroll-mt-4">
      <div className="flex flex-col mb-10 max-sm:mb-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={fastSpring}
          className="max-sm:text-[1.75rem] text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-3"
        >
          Project Showcase
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...fastSpring, delay: 0.1 }}
          className="max-sm:hidden text-lg md:text-xl text-muted-foreground font-medium max-w-2xl"
        >
          A collection of my latest works and creations, built with precision
          and modern tech stacks.
        </motion.p>
      </div>

      <div
        ref={track}
        onScroll={phone ? updatePosition : undefined}
        className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-sm:-mx-6 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:gap-3 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-5 max-sm:py-1 no-scrollbar"
      >
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            animate={phone ? { opacity: 1, y: 0 } : undefined}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={phone ? { duration: 0 } : { ...fastSpring, delay: i * 0.1 }}
            className="group flex flex-col h-full max-sm:h-auto max-sm:min-w-0 max-sm:shrink-0 max-sm:basis-[calc(100%-1.5rem)] max-sm:snap-start max-sm:snap-always max-sm:border-border max-sm:bg-background rounded-3xl border border-muted bg-card overflow-hidden hover:border-primary/40 transition-all duration-500 shadow-sm hover:shadow-xl"
          >
            {/* Gallery Top */}
            <ProjectGallery
              images={project.images}
              title={project.title}
              autoPlay={!phone || (i === current && !reducedMotion)}
            />

            {/* Content Bottom */}
            <div className="flex flex-col grow p-6 max-sm:p-4">
              {project.featured && (
                <div className="flex items-center gap-1.5 text-primary text-[10px] font-bold tracking-widest uppercase mb-2">
                  <ShieldCheck size={14} /> Featured Project
                </div>
              )}

              <h3 className="text-xl max-sm:text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-sm:mb-4 max-sm:leading-5 sm:line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8 mt-auto max-sm:gap-1.5 max-sm:mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold px-2.5 max-sm:px-2 max-sm:bg-muted py-1 rounded-md bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div
                className={cn(
                  "grid grid-cols-2 gap-3",
                  project.links && project.links.length > 1 &&
                    "max-sm:grid-cols-[1fr_1fr_1.3fr] max-sm:gap-2 max-sm:[&_svg]:hidden max-sm:[&_span]:hidden",
                  !project.links?.length && "max-sm:grid-cols-1",
                )}
              >
                <Link
                  href={project.github}
                  target="_blank"
                  className={cn(
                    project.links && project.links.length > 1
                      ? "col-span-2 max-sm:col-span-1"
                      : "col-span-1",
                  )}
                >
                  <Button
                    variant="outline"
                    className="w-full h-10 max-sm:h-11 max-sm:px-2 border-muted max-sm:border-border hover:bg-secondary text-xs font-bold rounded-xl"
                  >
                    <Github size={16} className="mr-2" /> Code
                  </Button>
                </Link>

                {project.links?.map((link) => (
                  <Link
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    className="col-span-1"
                  >
                    <Button className="w-full h-10 max-sm:h-11 max-sm:px-2 bg-primary hover:bg-primary/90 text-xs font-bold rounded-xl shadow-none">
                      {link.icon ? (
                        <span className="mr-2">{link.icon}</span>
                      ) : (
                        <ExternalLink size={14} className="mr-2" />
                      )}
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <CarouselControls
        label="project"
        index={current}
        total={projects.length}
        title={projects[current].title}
        onStep={step}
      />
    </section>
  );
}
