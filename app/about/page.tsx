import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m <span className="border-b border-foreground/30 pb-0.5">Ritika Phuyal</span>.
            </h1>
           <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
  <p>
    A <strong className="font-semibold text-foreground">Project Manager and Quality Assurance (QA) professional</strong> passionate about delivering high-quality software and leading teams to build reliable, user-focused digital products. With expertise in <strong className="font-semibold text-foreground">project planning</strong>, <strong className="font-semibold text-foreground">quality assurance</strong>, and <strong className="font-semibold text-foreground">team collaboration</strong>, I ensure every project is delivered efficiently while maintaining the highest quality standards.
  </p>

  <p>
    My journey into project management and QA began with a passion for improving software quality and streamlining development workflows. That led me to embrace <strong className="font-semibold text-foreground">strategic planning</strong>, <strong className="font-semibold text-foreground">risk management</strong>, and <strong className="font-semibold text-foreground">continuous quality improvement</strong> as the foundation for building successful digital products.
  </p>

  <p>
    Currently managing software projects while driving quality assurance processes, I enjoy collaborating with <strong className="font-semibold text-foreground">developers, designers, and stakeholders</strong> to deliver scalable, reliable solutions and ensure exceptional user experiences through <strong className="font-semibold text-foreground">effective communication, structured workflows, and rigorous testing</strong>.
  </p>
</div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
