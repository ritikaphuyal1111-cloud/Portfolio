import {
  Receipt,
  BriefcaseBusiness,
  Users,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Newspaper,
  ArrowRight
  
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { HorizontalProjects } from "@/components/projects/horizontal-projects";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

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
    image: "/project/study.png",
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
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full  px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[63ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              From playful experiments to thoughtful systems, a look at the
              work I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        {viewMoreVisible ? (
          <HorizontalProjects />
        ) : (
          <div className="columns-1 gap-6 md:columns-2 md:gap-7">
            {items.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="project-card flex cursor-pointer flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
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
          <div className="project-card__image-inner " > 
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover "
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
    </FadeIn>
  );
}
