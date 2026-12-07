import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data";
import { CONTACT_EMAIL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/#home" className="flex items-center">
            <span className="text-xs font-semibold tracking-[0.16em] text-slate-900">
              WAI YAN KO KO
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            Full-stack developer building reliable products end to end — from
            data models and APIs to the interface people actually use.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/#work" className="text-slate-600 hover:text-slate-900">
                Work
              </Link>
            </li>
            <li>
              <Link
                href="/#experience"
                className="text-slate-600 hover:text-slate-900"
              >
                Experience
              </Link>
            </li>
            <li>
              <Link
                href="/#skills"
                className="text-slate-600 hover:text-slate-900"
              >
                Skills
              </Link>
            </li>
            <li>
              <Link href="/#about" className="text-slate-600 hover:text-slate-900">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Connect
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
              >
                Email
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Wai Yan Ko Ko. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}
