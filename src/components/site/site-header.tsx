"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/lightswind/button";
import { SiteNav } from "@/components/site/site-nav";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL, RESUME_URL, SECTION_LINKS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5 sm:px-6">
        <Link
          href="/#home"
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          <span className="text-xs font-semibold tracking-[0.16em] text-slate-900 sm:text-sm">
            WAI YAN KO KO
          </span>
        </Link>

        <SiteNav />

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            Resume
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-md bg-slate-900 text-white hover:bg-slate-800",
            )}
          >
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-md text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <nav
            className="mx-auto flex w-full max-w-5xl flex-col px-5 py-3 sm:px-6"
            aria-label="Mobile"
          >
            {SECTION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-base font-medium text-slate-700 last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-3 pb-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "flex-1 rounded-md border-line text-slate-700",
                )}
              >
                Resume
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "flex-1 rounded-md bg-slate-900 text-white hover:bg-slate-800",
                )}
              >
                Get in touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
