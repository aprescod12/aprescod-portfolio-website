// app/page.tsx
// Purpose: Recruiter-first homepage with a strong headline, credibility blocks, and clear CTAs.

import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import HomePhotoCarousel from "@/components/HomePhotoCarousel";
import SecondaryProjectHighlight from "@/components/SecondaryProjectHighlight";
import { projects } from "@/lib/projects";

export default function HomePage() {
  const featuredProject = projects.find((project) => project.featured);
  const secondaryProject = projects.find((project) => project.secondaryFeatured);

  return (
    <Container>
      {/* HERO: first impression (headline + positioning + CTAs) */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-8 md:p-12">
        <div className="pointer-events-none absolute -top-24 right-[-120px] h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <p className="text-sm text-zinc-300">
          B.S. Electrical Engineering • M.S. Biomedical Engineering Candidate • Computer Science Minor • Student-Athlete
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
          Building Across <span className="text-blue-400">Hardware, Software, and Artificial Intelligence.</span>
        </h1>

        <p className="mt-4 max-w-2xl text-zinc-300 leading-relaxed">
          My work spans software engineering, applied AI, embedded systems, and biomedical technology. I enjoy designing, developing, and evaluating systems that solve real-world problems across disciplines.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-400 transition-colors"
          >
            View projects
          </Link>

          <a
            href="/APrescod_Resume1.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/5 transition-colors"
          >
            View resume
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
            Software Engineering
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
            AI & Machine Learning
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
            Embedded Systems
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
            Biomedical Engineering
          </span>
        </div>
      </section>

      {/* CREDENTIALS: compact education and background summary */}
      <section aria-label="Education and credentials" className="mt-6">
        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-5 lg:border-r lg:border-white/10">
            <p className="text-xs uppercase tracking-wider text-zinc-400">Undergraduate</p>
            <p className="mt-2 font-semibold text-white">B.S. Electrical Engineering</p>
            <p className="mt-1 text-sm text-zinc-300">Villanova University</p>
          </div>
          <div className="border-t border-white/10 p-5 sm:border-l sm:border-t-0 lg:border-l-0 lg:border-r">
            <p className="text-xs uppercase tracking-wider text-zinc-400">Graduate Studies</p>
            <p className="mt-2 font-semibold text-white">M.S. Biomedical Engineering</p>
            <p className="mt-1 text-sm text-zinc-300">Candidate</p>
          </div>
          <div className="border-t border-white/10 p-5 lg:border-t-0 lg:border-r">
            <p className="text-xs uppercase tracking-wider text-zinc-400">Technical Breadth</p>
            <p className="mt-2 font-semibold text-white">Computer Science</p>
            <p className="mt-1 text-sm text-zinc-300">Minor</p>
          </div>
          <div className="border-t border-white/10 p-5 sm:border-l lg:border-l-0 lg:border-t-0">
            <p className="text-xs uppercase tracking-wider text-zinc-400">Athletics</p>
            <p className="mt-2 font-semibold text-white">Villanova Track & Field</p>
            <p className="mt-1 text-sm text-zinc-300">Student-Athlete</p>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT: concise homepage proof point */}
      {featuredProject ? (
        <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-500/10 to-white/5 p-7 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs uppercase tracking-wider text-blue-300">Featured technical work</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                {featuredProject.title}
              </h2>
              <p className="mt-3 max-w-3xl text-zinc-300 leading-relaxed">
                {featuredProject.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5"
            >
              Explore project →
            </Link>
          </div>
        </section>
      ) : null}

      {secondaryProject ? (
        <div className="mt-4">
          <SecondaryProjectHighlight project={secondaryProject} />
        </div>
      ) : null}

      {/* TECHNICAL FOCUS: concise capability overview */}
      <section className="mt-14">
        <SectionHeading
          title="Technical focus areas"
          subtitle="A concise overview of the disciplines that connect my projects and engineering work."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors">
            <h3 className="font-semibold tracking-tight">Software Engineering</h3>
            <p className="mt-2 flex-1 text-sm text-zinc-300 leading-relaxed">
              Backend development, APIs, databases, system architecture, and web and mobile applications.
            </p>
            <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
              Track & Field Training App · AFA Staffing Platform
            </p>
          </div>

          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors">
            <h3 className="font-semibold tracking-tight">AI & Machine Learning</h3>
            <p className="mt-2 flex-1 text-sm text-zinc-300 leading-relaxed">
              Deep learning, computer vision, AI agents, transfer learning, and model evaluation.
            </p>
            <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
              ACL Classification · Company Snapshot · Job Intelligence Platform
            </p>
          </div>

          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors">
            <h3 className="font-semibold tracking-tight">Embedded Systems</h3>
            <p className="mt-2 flex-1 text-sm text-zinc-300 leading-relaxed">
              Microcontrollers, firmware, real-time control, communication protocols, and hardware integration.
            </p>
            <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
              ESP32 Elevator · Alarm Clock · Security System
            </p>
          </div>

          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors">
            <h3 className="font-semibold tracking-tight">Biomedical Engineering</h3>
            <p className="mt-2 flex-1 text-sm text-zinc-300 leading-relaxed">
              Medical-device prototyping, physiological sensing, biomedical signal processing, and research.
            </p>
            <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
              fNIRS Research · Medical Monitoring Device
            </p>
          </div>
        </div>
      </section>

      <HomePhotoCarousel />

      {/* CONTACT CTA: clear next step without duplicating the global footer */}
      <section className="mt-14 mb-14 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-blue-500/15 via-white/5 to-white/0 p-8 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-wider text-blue-300">Let&apos;s connect</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Have an engineering opportunity or project in mind?
          </h2>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            I&apos;m interested in opportunities across software engineering, AI and machine learning, embedded systems, and biomedical technology.
          </p>
        </div>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=ajrprescod@gmail.com&su=Portfolio%20Inquiry"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex flex-shrink-0 items-center justify-center rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:mt-0"
        >
          Send an email →
        </a>
      </section>
    </Container>
  );
}
