"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  Receipt,
  BriefcaseBusiness,
  Users,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Newspaper,
  
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ComponentType, ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    id: "hisabakitab",
    icon: Receipt,
    iconLabel: "Hisabakitab",
    title:
      "An order and accounting management system built to simplify invoicing, expenses, inventory, and order tracking.",
    description:
      "A business management platform covering day-to-day accounting workflows, inventory management, invoicing, and order tracking.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/hisab.png",
    imageAlt: "Hisabakitab order and accounting management system",
  },
  {
    id: "aef",
    icon: BriefcaseBusiness,
    iconLabel: "AEF",
    title:
      "A consultancy management system designed to organize clients, cases, and day-to-day consultancy workflows.",
    description:
      "A centralized platform for managing consultancy clients and cases while keeping information and workflows organized.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/aef.png",
    imageAlt: "AEF consultancy management system",
  },
  {
    id: "choice-nepal",
    icon: Users,
    iconLabel: "Choice Nepal",
    title:
      "A consultancy management platform for coordinating services, clients, and internal workflows.",
    description:
      "Designed around client and service coordination, helping consultancy teams manage their operations through a structured digital workflow.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/choice.png",
    imageAlt: "Choice Nepal consultancy management system",
  },
  {
    id: "nilbaharai-dental",
    icon: HeartPulse,
    iconLabel: "Nilbaharai Dental",
    title:
      "A patient management system that helps dental professionals manage appointments and patient records.",
    description:
      "A healthcare-focused web application centered around appointment scheduling and organized patient record management.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/new.jpg",
    imageAlt: "Nilbaharai Dental patient management system",
  },
  {
    id: "elegant-training",
    icon: GraduationCap,
    iconLabel: "Elegant Training",
    title:
      "A combined training and e-commerce platform bringing online learning and product purchasing into one experience.",
    description:
      "A multi-purpose platform that combines training functionality with e-commerce features to support both learning and online sales.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/elegant.png",
    imageAlt: "Elegant Training and e-commerce platform",
  },
  {
    id: "ecom",
    icon: ShoppingBag,
    iconLabel: "ECOM",
    title:
      "An e-commerce management system focused on streamlined catalog and order management.",
    description:
      "A platform for managing products, catalogs, and customer orders through a centralized e-commerce workflow.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/ecom.png",
    imageAlt: "ECOM e-commerce management system",
  },
  {
    id: "softix-news",
    icon: Newspaper,
    iconLabel: "Softix News",
    title:
      "A news portal with content management functionality for publishing and organizing digital content.",
    description:
      "A content-driven news platform with CMS functionality for managing articles, publishing workflows, and website content.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/aec.png",
    imageAlt: "Softix News content management portal",
  },
   {
    id: "Study-Plus",
    icon: Users,
    iconLabel: "Study Plus",
    title:
      "A consultancy management platform for coordinating services, clients, and internal workflows.",
    description:
      "Designed around client and service coordination, helping consultancy teams manage their operations through a structured digital workflow.",
    meta: "QA & Project Management",
    imageRatio: 1024 / 768,
    image: "/project/study.png",
    imageAlt: "Study Plus consultancy management system",
  },
  
];

export function HorizontalProjects(): ReactNode {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      const totalScroll = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
        },
      });
    }, container);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="horizontal-projects overflow-hidden">
      <div ref={trackRef} className="horizontal-projects__track">
        {PROJECTS.map((project, index) => (
          <HorizontalProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function HorizontalProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <article
      className="project-card horizontal-projects__card px-4 rounded-md"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <header className="flex items-center gap-2.5 px-1 pt-2 mb-5">
        <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
          <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
        </span>
        <span className="text-sm font-medium tracking-tight text-foreground">
          {project.iconLabel}
        </span>
      </header>

      <div
        className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
        style={{ aspectRatio: project.imageRatio }}
      >
        <div className="project-card__image-inner bg-white">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="420px"
            className="object-cover"
            priority={index < 2}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 px-1 pb-1">
        <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
          {project.title}
        </h3>
        <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
          {project.description}
        </p>
      </div>

      <p className="px-1 pb-2 text-[12px] tracking-tight text-foreground/50">
        {project.meta}
      </p>
    </article>
  );
}
