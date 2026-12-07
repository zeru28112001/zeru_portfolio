"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { Badge } from "@/components/lightswind/badge";
import { buttonVariants } from "@/components/lightswind/button";
import { cn } from "@/lib/utils";
import {
  getProjectPath,
  PROJECTS,
  type Project,
} from "@/data";

type ProjectDetailViewProps = {
  project: Project;
};

export default function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const relatedProjects = PROJECTS.filter(
    (item) => item.id !== project.id,
  ).slice(0, 3);

  const isSvg = project.imageUrl.endsWith(".svg");

  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all work
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-slate-100">
          <Image
            src={project.imageUrl}
            alt={`${project.title} preview`}
            fill
            priority
            unoptimized={isSvg}
            sizes="(min-width: 1024px) 620px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate-600"
            >
              {project.brand}
            </Badge>
            {project.client && (
              <Badge
                variant="secondary"
                className="rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"
              >
                Client project
              </Badge>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {project.longDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-line"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-lg bg-slate-900 text-white hover:bg-slate-800",
                  )}
                >
                  View live
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-lg border-line bg-white text-slate-700 hover:bg-surface",
                  )}
                >
                  <Code2 className="h-4 w-4" />
                  View code
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <section className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Overview
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Project details
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            {project.description}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface/70 p-6 sm:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-900">
            Key features
          </h3>
          <ul className="mt-5 space-y-3.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span className="text-sm leading-relaxed text-slate-600">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20 border-t border-line pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              More work
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Other projects
            </h2>
          </div>
          <Link
            href="/#work"
            className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            View all work
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProjects.map((item) => (
            <Link
              key={item.id}
              href={getProjectPath(item.id)}
              className="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_60px_-32px_rgba(15,23,42,0.45)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={item.imageUrl}
                  alt={`${item.title} preview`}
                  fill
                  unoptimized={item.imageUrl.endsWith(".svg")}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-colors group-hover:text-brand" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
