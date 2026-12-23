import type { ReactNode } from "react";
import ContactForm from "../components/ContactForm";
import { CopyEmail, CountUp, Nav, ProjectCard, Reveal, SkillTabs } from "../components/ui";
import { achievements, jobs, plugins, projects, skills } from "./data";

const stats = [
  { to: 8, suffix: "+", label: "years in frontend" },
  { to: 90, suffix: "+", label: "PageSpeed scores" },
  { to: 20, suffix: "+", label: "WordPress sites shipped" },
  { to: 3500, prefix: "$", suffix: "+", label: "saved per year by one editor" },
];
const marquee = ["React", "Next.js", "TypeScript", "PHP", "WordPress", "Gutenberg", "WooCommerce", "Redux", "Tailwind CSS", "REST APIs", "Core Web Vitals", "OpenAI API"];

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <p className="eyebrow">{n} / {id}</p>
        <h2 className="mb-12 mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero-bg relative overflow-hidden">
          <div aria-hidden className="grid-bg absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-24 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="chip inline-flex items-center gap-2 font-mono !text-xs">
                <span className="h-2 w-2 rounded-full bg-accent2" /> Open to remote roles
              </p>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
                Frontend and WordPress engineer building <span className="grad">fast, scalable</span> products.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">
                I’m Manjeet Kumar, a Senior Full Stack Developer with 8+ years of experience. I build React interfaces, Gutenberg blocks, WooCommerce solutions and plugins, including two published on WordPress.org. I have led teams, contributed to open source and worked with international clients.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn">Get in touch →</a>
                <a href="#projects" className="btn-ghost">View projects</a>
              </div>
            </div>
            <div aria-hidden className="rounded-2xl border border-line bg-surface font-mono text-sm shadow-2xl">
              <div className="flex gap-2 border-b border-line px-4 py-3">
                <i className="h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="h-3 w-3 rounded-full bg-[#febc2e]" /><i className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-muted">manjeet.ts</span>
              </div>
              <pre className="overflow-x-auto p-5 leading-7">
{`const `}<span className="text-accent">manjeet</span>{`: Developer = {
  role: `}<span className="text-accent2">"Senior Full Stack"</span>{`,
  stack: [`}<span className="text-accent2">"React"</span>{`, `}<span className="text-accent2">"Next.js"</span>{`,
          `}<span className="text-accent2">"TypeScript"</span>{`],
  focus: [`}<span className="text-accent2">"performance"</span>{`,
          `}<span className="text-accent2">"accessibility"</span>{`],
  remote: `}<span className="text-accent">true</span>{`,
};`}
              </pre>
            </div>
          </div>
          <dl className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 pb-16 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-l border-line pl-5">
                <dt className="order-2 text-sm text-muted">{s.label}</dt>
                <dd className="text-4xl font-semibold"><CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="marquee border-y border-line py-5 font-mono text-sm text-muted">
          <ul>{[...marquee, ...marquee].map((t, i) => <li key={i} aria-hidden={i >= marquee.length}>{t}</li>)}</ul>
        </div>

        <Section id="skills" n="01" title="A toolbox built for production.">
          <Reveal><SkillTabs skills={skills} /></Reveal>
          <Reveal className="mt-12"><h3 className="mb-4 text-xl font-semibold">Achievements</h3><ul className="grid gap-3 sm:grid-cols-2">{achievements.map((a) => <li key={a} className="card !py-4">✦ {a}</li>)}</ul></Reveal>
        </Section>

        <Section id="experience" n="02" title="Where I’ve shipped.">
          <ol className="relative ml-3 border-l border-line">
            {jobs.map((job) => (
              <li key={job.role} className="relative pb-12 pl-8 last:pb-0">
                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-bg" />
                <Reveal>
                  <p className="font-mono text-sm text-accent">{job.dates}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{job.role}</h3>
                  <p className="text-muted">{job.company}</p>
                  <ul className="mt-4 grid gap-2">{job.points.map((p) => <li key={p} className="flex gap-3"><span className="text-accent2">▹</span>{p}</li>)}</ul>
                  <ul className="mt-5 flex flex-wrap gap-2">{job.tech.split(", ").map((t) => <li key={t} className="chip !py-0.5 !text-xs">{t}</li>)}</ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="plugins" n="03" title="Plugins on WordPress.org.">
          <div className="grid gap-5 md:grid-cols-2">
            {plugins.map((p, i) => <Reveal key={p.name}><ProjectCard index={i} {...p} /></Reveal>)}
          </div>
        </Section>

        <Section id="projects" n="04" title="Selected projects.">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => <Reveal key={p.name} className={i === projects.length - 1 && projects.length % 2 ? "md:col-span-2" : ""}><ProjectCard index={i} {...p} /></Reveal>)}
          </div>
        </Section>

        <Section id="contact" n="05" title="Let’s build something.">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="max-w-sm text-lg text-muted">Have a role or project in mind? Send a message, or copy my email below.</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <CopyEmail />
                <a href="https://github.com/ser-manjeet" className="btn-ghost">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/ser-manjeet/" className="btn-ghost">LinkedIn ↗</a>
              </div>
            </Reveal>
            <Reveal><div className="card !p-8"><ContactForm /></div></Reveal>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center font-mono text-sm text-muted">
        Designed and built by Manjeet Kumar with Next.js, TypeScript and Tailwind CSS.
      </footer>
    </>
  );
}
