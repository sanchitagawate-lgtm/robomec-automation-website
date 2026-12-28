"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AccentLine } from "./Motion";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-[76px] text-white">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/75" />
      <div className="hairline-grid-dark absolute inset-0 opacity-60" />

      <div className="container-corp relative py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-graphite-300">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          {breadcrumbs.map((b, i) => (
            <React.Fragment key={b.label + i}>
              <ChevronRight className="h-3.5 w-3.5 text-graphite-400" />
              {b.href ? (
                <Link href={b.href} className="hover:text-white">
                  {b.label}
                </Link>
              ) : (
                <span className="text-bronze-400">{b.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <AccentLine className="w-8" color="bg-bronze-400" />
            <span className="eyebrow text-bronze-400">{eyebrow}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-200 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
