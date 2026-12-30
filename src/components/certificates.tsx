"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart,
  FileText,
  ExternalLink,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CarouselControls, usePhoneLayout } from "./carousel-controls";

/* ---------- Fast Animation Physics ---------- */
const fastSnap = {
  type: "spring" as const,
  stiffness: 600,
  damping: 30,
  mass: 0.8,
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: fastSnap },
};

/* ---------- Certificate Data (Sorted: Cloud, Cyber, Frontend on top) ---------- */
const certificates = [
  {
    title: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "24 Jan 2026", // [cite: 64]
    category: "Cloud",
    color: "bg-sky-500",
    pdfUrl: "/certificate-pdf/cloud.pdf",
    previewImage: "/previews/cloud.png", // Ensure you have these screenshots in public/previews/
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "11 Sep 2025", //
    category: "Security",
    color: "bg-emerald-500",
    pdfUrl: "/certificate-pdf/cybersecurity.pdf",
    previewImage: "/previews/cybersecurity.png",
  },
  {
    title: "Frontend Web Development",
    issuer: "IBM SkillsBuild Summer Internship",
    date: "Aug 2024", // [cite: 75]
    category: "Experience",
    color: "bg-cyan-500",
    pdfUrl: "/certificate-pdf/frontend-web-dev.pdf",
    previewImage: "/previews/frontend.png",
  },
  {
    title: "Postman API Student Expert",
    issuer: "Postman",
    date: "28 Jan 2024", // [cite: 101]
    category: "API Development",
    color: "bg-orange-500",
    pdfUrl: "/certificate-pdf/postman-api.pdf",
    previewImage: "/previews/postman-api.png",
  },
  {
    title: "Python 3.4.3 Training",
    issuer: "IIT Bombay",
    date: "April 2024", // [cite: 35]
    score: "80.00%", //
    category: "Programming",
    color: "bg-blue-500",
    pdfUrl: "/certificate-pdf/python.pdf",
    previewImage: "/previews/python.png",
  },
  {
    title: "C Training",
    issuer: "IIT Bombay",
    date: "Oct 2023", // [cite: 7]
    score: "82.50%", //
    category: "Programming",
    color: "bg-slate-500",
    pdfUrl: "/certificate-pdf/c-training.pdf",
    previewImage: "/previews/c-training.png",
  },
  {
    title: "Project Management Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "03 Feb 2026", // [cite: 117]
    category: "Management",
    color: "bg-purple-500",
    pdfUrl: "/certificate-pdf/project-management.pdf",
    previewImage: "/previews/project-management.png",
  },
  {
    title: "PHP and MySQL Training",
    issuer: "IIT Bombay",
    date: "Oct 2024", // [cite: 21]
    score: "47.22%", // [cite: 22]
    category: "Web Development",
    color: "bg-indigo-500",
    pdfUrl: "/certificate-pdf/php-mysql.pdf",
    previewImage: "/previews/php-mysql.png",
  },
  {
    title: "Job Application Essentials",
    issuer: "IBM SkillsBuild",
    date: "03 Feb 2026", // [cite: 91]
    category: "Career",
    color: "bg-amber-500",
    pdfUrl: "/certificate-pdf/job-essentials.pdf",
    previewImage: "/previews/job-essentials.png",
  },
];

function CertificateStack() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const cert = certificates[index];

  function step(delta: -1 | 1) {
    setDirection(delta);
    setIndex((i) => (i + delta + certificates.length) % certificates.length);
  }

  return (
    <div className="sm:hidden">
      <div className="relative isolate grid pt-5">
        <div aria-hidden="true" className="absolute inset-x-6 top-0 h-16 rounded-t-3xl border border-primary/15 bg-primary/10" />
        <div aria-hidden="true" className="absolute inset-x-3 top-2.5 h-16 rounded-t-3xl border border-border bg-muted" />
        <AnimatePresence initial={false} custom={direction}>
          <motion.article
            key={cert.title}
            className="relative col-start-1 row-start-1 flex touch-pan-y select-none flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-sm"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.75}
            dragMomentum={false}
            onDragEnd={(_, { offset, velocity }) => {
              const distance = Math.abs(offset.x);
              const flick = distance > 14 && Math.abs(velocity.x) > 400;
              if (distance > 55 || flick) {
                step(offset.x < 0 ? 1 : -1);
              }
            }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit="away"
            variants={{
              away: (delta: number) => ({
                x: reducedMotion ? 0 : -delta * 340,
                rotate: reducedMotion ? 0 : -delta * 6,
                zIndex: 1,
                opacity: 0,
              }),
            }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
          >
            <div className="relative aspect-[1.5] max-h-60 w-full border-b border-border bg-white">
              <Image
                src={cert.previewImage}
                alt={cert.title}
                fill
                sizes="100vw"
                draggable={false}
                className="pointer-events-none object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">{cert.category}</span>
                <span className="text-muted-foreground">{cert.date}</span>
              </div>
              <div className="mb-4 min-h-[4.4rem] max-[370px]:min-h-[5.6rem]">
                <h3 className="text-lg font-bold leading-tight">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cert.issuer}{cert.score && ` · Score ${cert.score}`}
                </p>
              </div>
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="mt-auto flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground"
              >
                <FileText size={16} /> View PDF <ExternalLink size={14} />
              </a>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
      <CarouselControls
        label="certificate"
        title={cert.title}
        index={index}
        total={certificates.length}
        onStep={step}
        loop
      />
    </div>
  );
}

export function Certificates() {
  const phone = usePhoneLayout();

  return (
    <section id="certificates" className="max-w-7xl mx-auto px-6 pt-0 pb-12 max-sm:w-full max-sm:scroll-mt-4">
      <div className="mb-14 max-sm:mb-5">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={fastSnap}
          className="text-3xl max-sm:text-[1.65rem] max-sm:leading-tight md:text-4xl font-bold tracking-tight"
        >
          Certifications & <span className="text-primary">Achievements</span>
        </motion.h2>

        {/* Subtitle (You can edit this line anytime) */}
        <p className="mt-3 text-muted-foreground max-w-2xl max-sm:hidden">
          Verified credentials demonstrating expertise in software development,
          cloud computing, cybersecurity, and modern technologies.
        </p>
      </div>

      {phone ? <CertificateStack /> : <CertificateGrid />}
    </section>
  );
}

function CertificateGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-sm:[&>*:not(:first-child)]:hidden">
      {certificates.map((cert) => (
        <motion.div
          key={cert.title}
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
          className="group relative flex flex-col bg-card border-2 border-muted rounded-[2.5rem] overflow-hidden transition-all hover:border-primary hover:shadow-2xl"
        >
          {/* Top Preview Image */}
          <div className="relative h-56 w-full bg-muted overflow-hidden border-b-2 border-muted">
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
              <Button
                size="sm"
                className="rounded-full font-bold uppercase"
                onClick={() => window.open(cert.pdfUrl, "_blank")}
              >
                <Search className="w-4 h-4 mr-2" />
                View PDF
              </Button>
            </div>

            <img
              loading="lazy"
              src={cert.previewImage}
              alt={cert.title}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://placehold.co/600x400?text=Certificate+Preview";
              }}
            />
          </div>

          {/* Content Details */}
          <div className="p-8 flex flex-col flex-1">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                {cert.category}
              </span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase">
                {cert.date}
              </span>
            </div>

            <h3 className="text-xl font-black leading-tight mb-2 uppercase italic tracking-tighter">
              {cert.title}
            </h3>
            <p className="text-sm font-bold text-muted-foreground/80 mb-6">
              {cert.issuer}
            </p>

            <div className="mt-auto space-y-4">
              {cert.score && (
                <div className="flex items-center gap-2 text-xs font-black text-emerald-500 uppercase">
                  <BarChart className="w-4 h-4" />
                  Score: {cert.score}
                </div>
              )}

              <Button
                onClick={() => window.open(cert.pdfUrl, "_blank")}
                className="w-full h-12 bg-foreground text-background font-black uppercase italic rounded-2xl group-hover:bg-primary group-hover:text-white transition-all shadow-lg"
              >
                <FileText className="mr-2 w-5 h-5" />
                Full Document
                <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
