"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SiCisco, SiPostman } from "react-icons/si";

const issuers = {
  ibm: {
    name: "IBM SkillsBuild",
    logo: <Image src="/issuers/ibm.svg" alt="" width={30} height={11} />,
  },
  cisco: {
    name: "Cisco Networking Academy",
    logo: <SiCisco size={30} color="#007DA8" />,
  },
  postman: {
    name: "Postman",
    logo: <SiPostman size={26} color="#FF6C37" />,
  },
  iit: {
    name: "IIT Bombay",
    logo: <Image src="/issuers/iit-bombay.png" alt="" width={30} height={29} />,
  },
};

export const certificates = [
  { title: "Cloud Computing Fundamentals", issuer: issuers.ibm, file: "cloud" },
  { title: "Introduction to Cybersecurity", issuer: issuers.cisco, file: "cybersecurity" },
  { title: "API Fundamentals Student Expert", issuer: issuers.postman, file: "postman-api" },
  { title: "Front-end Web Development Internship", issuer: issuers.ibm, file: "frontend-web-dev" },
  { title: "Python 3.4.3 Training", issuer: issuers.iit, file: "python" },
  { title: "C Training", issuer: issuers.iit, file: "c-training" },
  { title: "Project Management Fundamentals", issuer: issuers.ibm, file: "project-management" },
  { title: "PHP and MySQL Training", issuer: issuers.iit, file: "php-mysql" },
  { title: "Job Application Essentials", issuer: issuers.ibm, file: "job-essentials" },
];

const featuredCount = 3;

export function Certificates() {
  const [expanded, setExpanded] = useState(false);
  const section = useRef<HTMLElement>(null);
  const firstExtra = useRef<HTMLAnchorElement>(null);

  // The new rows appear before the toggle in the keyboard tab order.
  useEffect(() => {
    if (expanded && firstExtra.current) {
      firstExtra.current.focus({ preventScroll: true });
      firstExtra.current.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [expanded]);

  function toggleList() {
    // Keep the short list in sight when the rows above the button disappear.
    if (expanded && section.current && section.current.getBoundingClientRect().top < 0) {
      section.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
    setExpanded((open) => !open);
  }

  return (
    <section
      ref={section}
      id="certificates"
      aria-labelledby="certificates-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-5 px-6 pb-12"
    >
      <h2
        id="certificates-heading"
        className="mb-4 text-[1.75rem] font-bold tracking-tight sm:mb-6 sm:text-3xl md:text-4xl"
      >
        Certifications
      </h2>

      <ul id="certificate-list" className="border-t border-border">
        {certificates.map(({ title, issuer, file }, index) => (
          <li
            key={file}
            hidden={!expanded && index >= featuredCount}
            className="border-b border-border"
          >
            <a
              ref={index === featuredCount ? firstExtra : undefined}
              href={`/certificate-pdf/${file}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-18 scroll-mb-24 items-center gap-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-5 sm:px-2"
            >
              <span
                aria-hidden="true"
                className={`grid size-10 shrink-0 place-items-center rounded-xl border border-border ${issuer === issuers.iit ? "bg-[#123D73]" : "bg-white"}`}
              >
                {issuer.logo}
              </span>
              <span className="grid min-w-0 flex-1 gap-0.5 md:grid-cols-[1fr_32%] md:items-center md:gap-6">
                <span className="text-[15px] leading-5 font-semibold transition-colors group-hover:text-primary group-focus-visible:text-primary sm:text-base">
                  {title}
                </span>
                <span className="text-[13px] leading-5 text-muted-foreground sm:text-sm">
                  {issuer.name}
                </span>
              </span>
              <span className="sr-only">PDF, opens in a new tab</span>
              <ArrowUpRight
                aria-hidden="true"
                size={18}
                className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary"
              />
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="certificate-list"
        onClick={toggleList}
        className="mx-auto mt-2 flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary"
      >
        {expanded ? "Show fewer certifications" : "View all certifications"}
        <ChevronDown
          aria-hidden="true"
          size={16}
          className={`motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>
    </section>
  );
}

