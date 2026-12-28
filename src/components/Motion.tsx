"use client";

import React from "react";
import { motion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AccentLine({
  className = "",
  color = "bg-bronze-500",
  delay = 0.1,
}: {
  className?: string;
  color?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`h-[2px] origin-left ${color} ${className}`}
    />
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
      >
        <AccentLine
          className="w-8"
          color={dark ? "bg-bronze-400" : "bg-bronze-500"}
        />
        <span
          className={`eyebrow ${dark ? "text-bronze-400" : "text-navy-700"}`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            dark ? "text-graphite-300" : "text-graphite-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
