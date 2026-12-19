import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { buttonVariants } from "@/components/lightswind/button";
import ChalkboardMathsField from "@/components/ui/chalkflow-geometry";
import GlyphIris from "@/components/ui/glyph-iris";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { cn } from "@/lib/utils";
import {
  ABOUT_ME,
  EXPERIENCE,
  HERO_CONTENT,
  PROJECTS,
  SKILLS,
  SOCIAL_LINKS,
  STATS,
  TIMELINE,
  getProjectPath,
} from "@/data";
import { CONTACT_EMAIL, RESUME_URL } from "@/lib/site";

function SectionLabel({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <ScrollReveal
      variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewOptions={{ amount: 0.3, once: true }}
    >
      <div className="grid gap-4 border-b border-line pb-8 ">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
          {index}
        </p>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-[15px]">
              {description}
            </p>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function HomePage() {
  const clientProjects = PROJECTS.filter((project) => project.client);
  const experienceProjects = PROJECTS.filter((project) => !project.client);
  const projectGroups = [
    {
      label: "Client work",
      projects: clientProjects,
      offset: 0,
    },
    {
      label: "Experience & personal",
      projects: experienceProjects,
      offset: clientProjects.length,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section id="home" className="border-b border-line">
        <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center sm:py-20">
          <ScrollReveal transition={{ duration: 0.6, ease: "easeOut" }}>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {HERO_CONTENT.badge}
            </p>

            <h1 className="mt-7 text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              {HERO_CONTENT.name}
            </h1>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-brand sm:text-sm">
              {HERO_CONTENT.title}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-balance text-lg font-medium tracking-tight text-slate-900 sm:text-[22px]">
              {HERO_CONTENT.tagline}
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {HERO_CONTENT.bio}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#work"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-md bg-slate-900 px-5 text-white hover:bg-slate-800",
                )}
              >
                View selected work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-md border-line bg-white px-5 text-slate-700 hover:bg-surface",
                )}
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </ScrollReveal>
        </div>

        <div className="border-t border-line bg-surface">
          <dl className="mx-auto grid w-full max-w-5xl grid-cols-3 divide-x divide-line px-6">
            {STATS.map((stat, index) => (
              <ScrollReveal
                key={stat.label}
                as="div"
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                viewOptions={{ amount: 0.4, once: true }}
                className="px-2 py-6 text-center sm:py-7"
              >
                <dd className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  {stat.value}
                  {stat.suffix}
                </dd>
                <dt className="mt-1 text-xs text-slate-500">{stat.label}</dt>
              </ScrollReveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="border-b border-line">
        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <SectionLabel
            index="01 — Work"
            title="Selected work"
            description="Client platforms followed by personal and team builds — logistics, e-commerce, SaaS, streaming, and internal tooling. Each row links to the full case study."
          />

          {projectGroups.map((group, groupIndex) => (
            <div
              key={group.label}
              className={groupIndex === 0 ? "mt-10" : "mt-12"}
            >
              <ScrollReveal
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                viewOptions={{ amount: 0.4, once: true }}
              >
                <div className="flex items-baseline justify-between border-b border-slate-900 pb-2">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-slate-900">
                    {group.label}
                  </h3>
                  <span className="font-mono text-xs text-slate-500">
                    {String(group.projects.length).padStart(2, "0")}
                  </span>
                </div>
              </ScrollReveal>

              <ol>
                {group.projects.map((project, index) => (
                  <li key={project.id} className="border-b border-line">
                    <ScrollReveal
                      variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(index * 0.04, 0.2) }}
                      viewOptions={{ amount: 0.12, once: true }}
                    >
                      <Link
                        href={getProjectPath(project.id)}
                        className="group grid grid-cols-[2rem_1fr_auto] items-start gap-4 py-6 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-6"
                      >
                        <span className="pt-0.5 font-mono text-xs text-slate-500">
                          {String(group.offset + index + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <h3 className="text-base font-semibold tracking-tight text-slate-900 group-hover:text-brand sm:text-xl">
                              {project.title}
                            </h3>
                            {project.client && (
                              <span className="rounded border border-brand/20 bg-brand-soft px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-brand">
                                Client
                              </span>
                            )}
                          </div>

                          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.06em]">
                            <span className="font-medium text-slate-700">
                              {project.role}
                            </span>
                            {project.period && (
                              <span className="text-slate-500">
                                {" · "}
                                {project.period}
                              </span>
                            )}
                          </p>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500 sm:text-[15px]">
                            {project.description}
                          </p>

                          {project.outcome && (
                            <p className="mt-2 border-l-2 border-brand/25 pl-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                              {project.outcome}
                            </p>
                          )}

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded border border-line bg-surface px-1.5 py-0.5 text-xs font-medium text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                            {project.tags.length > 3 && (
                              <span className="px-1 py-0.5 text-xs text-slate-500">
                                +{project.tags.length - 3}
                              </span>
                            )}
                          </div>
                        </div>

                        <span className="mt-0.5 shrink-0 text-slate-300 group-hover:text-brand">
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 sm:h-5 sm:w-5"
                          />
                          <span className="sr-only">Read the case study</span>
                        </span>
                      </Link>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-b border-line">
        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <SectionLabel
            index="02 — Experience"
            title="Where I've worked"
            description="Client delivery across e-commerce, logistics, and internet services, plus a team-based product build."
          />

          <div className="mt-4">
            {EXPERIENCE.map((job, index) => (
              <ScrollReveal
                key={`${job.role}-${job.company}`}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.06 }}
                viewOptions={{ amount: 0.15, once: true }}
              >
                <div className="grid gap-3 border-b border-line py-8 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <div>
                    <p className="font-mono text-xs text-slate-500">
                      {job.period}
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-900">
                      {job.company}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {job.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {job.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {job.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {job.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-relaxed text-slate-600"
                        >
                          <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12">
            <ScrollReveal
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              viewOptions={{ amount: 0.4, once: true }}
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                Education &amp; certifications
              </h3>
            </ScrollReveal>
            <div className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {TIMELINE.map((item, index) => (
                <ScrollReveal
                  key={`${item.title}-${index}`}
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(index * 0.04, 0.2) }}
                  viewOptions={{ amount: 0.2, once: true }}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.institution}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-slate-500">
                      {item.date}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-b border-line bg-surface">
        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <SectionLabel
            index="03 — Skills"
            title="Tools of the trade"
            description="A pragmatic full-stack toolkit, chosen for building and running production systems."
          />

          <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {SKILLS.map((category, index) => (
              <ScrollReveal
                key={category.category}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
                viewOptions={{ amount: 0.2, once: true }}
              >
                <div className="border-t border-slate-900 pt-4">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500">
                    {category.category}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="text-sm leading-relaxed text-slate-700"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
        >
          <ChalkboardMathsField
            background="rgba(255, 255, 255, 0)"
            ink="#0f172a4a"
            stroke={2.5}
            scale={145}
            speed={15}
            rewrites={12}
            hover={0}
            advanced={{
              flashColor: "#1d4ed8",
              inkOpacity: 100,
              grain: 0,
              vignette: 0,
            }}
            style={{ minWidth: 0, minHeight: 0 }}
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <SectionLabel index="04 — About" title="A developer who ships." />

          <div className="mt-10 grid gap-10 sm:grid-cols-[16rem_1fr] sm:gap-12">
            <ScrollReveal
              variants={{ hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewOptions={{ amount: 0.25, once: true }}
            >
              <div className="relative aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-md border border-line bg-slate-100">
                <Image
                  src={HERO_CONTENT.aboutImage}
                  alt="Wai Yan Ko Ko"
                  fill
                  sizes="256px"
                  className="object-cover object-center"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal
              variants={{ hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              viewOptions={{ amount: 0.2, once: true }}
            >
              <div>
                <p className="text-base leading-relaxed text-slate-600">
                  {ABOUT_ME}
                </p>

                <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                      Based in
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-900">
                      Mandalay, Myanmar
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                      Focus
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-900">
                      Full-stack Software
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                      Availability
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-900">
                      Remote &amp; freelance
                    </dd>
                  </div>
                </dl>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-surface">
        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <SectionLabel
            index="05 — Contact"
            title="Let's work together."
            description="Available for freelance projects and open to full-time remote roles. If you have a product to build or a team to join, I'd like to hear from you."
          />

          <div className="mt-10 grid gap-10 sm:grid-cols-[1fr_auto] sm:items-center">
            <ScrollReveal
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              viewOptions={{ amount: 0.25, once: true }}
            >
              <div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-slate-900 hover:text-brand sm:text-2xl"
                >
                  {CONTACT_EMAIL}
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variants={{ hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              viewOptions={{ amount: 0.2, once: true }}
            >
              <div className="w-full max-w-[16rem] sm:w-56 md:w-64">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-line bg-[#080c17] shadow-sm">
                  <GlyphIris
                    background="#080c17"
                    colors={{
                      petal: "#1d4ed8",
                      highlight: "#dbeafe",
                      rim: "#60a5fa",
                      stem: "#7cc7a2",
                    }}
                    readouts={{ show: true, tags: 1, every: 3.5 }}
                    entrance={{ animate: false, pushIn: true }}
                    pointer={{ tap: false }}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
