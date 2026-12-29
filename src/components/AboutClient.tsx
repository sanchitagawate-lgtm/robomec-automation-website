"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Cog,
  Compass,
  Globe2,
  Layers,
  MapPin,
  ShieldCheck,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import { COMPANY, CORE_VALUES, PROCESS_STEPS } from "@/data/site";
import { useLocale } from "./LocaleContext";
import { Reveal, SectionHeader } from "./Motion";

const SECTION_LINKS = [
  { id: "overview", label: "Overview", labelDe: "Überblick" },
  { id: "history", label: "Our History", labelDe: "Geschichte" },
  { id: "mission-vision", label: "Mission & Vision", labelDe: "Mission & Vision" },
  { id: "leadership", label: "Leadership & Team", labelDe: "Führung & Team" },
  { id: "infrastructure", label: "Infrastructure", labelDe: "Infrastruktur" },
  { id: "quality", label: "Quality Standards", labelDe: "Qualität" },
  { id: "global-presence", label: "Global Presence", labelDe: "Weltweite Präsenz" },
];

const AT_A_GLANCE = [
  { label: "Legal Name", labelDe: "Firmenname", value: COMPANY.legalName },
  { label: "Short Name / Brand", labelDe: "Marke", value: "Robomec Automation (RAPL)" },
  { label: "Founded", labelDe: "Gegründet", value: "2021" },
  { label: "Headquarters & Factory", labelDe: "Hauptsitz & Werk", value: "Chakan, Pune, Maharashtra, India" },
  { label: "International Offices", labelDe: "Internationale Büros", value: "Germany (European Office) · Tbilisi, Georgia (Regional Office)" },
  { label: "Projects Executed", labelDe: "Ausgeführte Projekte", value: "500+" },
  { label: "Installations Worldwide", labelDe: "Installationen weltweit", value: "1,000+" },
  { label: "Team Size", labelDe: "Teamgröße", value: "About 35 specialists" },
  { label: "Markets Served", labelDe: "Märkte", value: "Europe, the Middle East, South America, and Asia" },
  {
    label: "Core Capabilities",
    labelDe: "Kernkompetenzen",
    value: "Design, prototyping, manufacturing, installation, commissioning, operator training and after-sales support",
  },
];

const HISTORY_TIMELINE = [
  {
    period: "2021",
    tag: "Foundation",
    tagDe: "Gründung",
    title: "Founded in Pune, India",
    titleDe: "Gründung in Pune, Indien",
    description:
      "Robomec Automation Private Limited (RAPL) was established in Chakan, Pune — one of India's premier manufacturing and engineering hubs — with a mission to build turnkey welding, cutting and material handling automation under one roof.",
    editable: false,
  },
  {
    period: "Growth",
    tag: "Portfolio",
    tagDe: "Portfolio",
    title: "Expansion to Seven Turnkey Automation Ranges",
    titleDe: "Ausbau auf sieben schlüsselfertige Anlagenbereiche",
    description:
      "Built out a complete portfolio covering robotic welding cells, SAW/MIG/TIG automation, I/H beam welding, SAW offline/LSAW pipe welding, wind tower door fabrication, CNC thermal cutting, and heavy-duty material handling.",
    editable: false,
  },
  {
    period: "Global",
    tag: "Presence",
    tagDe: "Expansion",
    title: "European & Regional Offices Established",
    titleDe: "Europäisches & Regionales Büro",
    description:
      "Strengthened customer proximity outside India with a European office in Germany and a regional office in Tbilisi, Georgia — supporting projects across Europe, the Middle East, South America and Asia.",
    editable: false,
  },
  {
    period: "Today",
    tag: "Track Record",
    tagDe: "Heute",
    title: "500+ Projects & 1,000+ Installations Worldwide",
    titleDe: "500+ Projekte & 1.000+ Installationen weltweit",
    description:
      "A single-source team of about 35 specialists continuing to engineer, fabricate and commission custom systems built exclusively from CE-certified components.",
    editable: false,
  },
  {
    period: "[Add Year]",
    tag: "Editable Milestone",
    tagDe: "Meilenstein (bearbeitbar)",
    title: "[Editable Placeholder: Add Key Milestone or Expansion Date]",
    titleDe: "[Platzhalter: Wichtigen Meilenstein hinzufügen]",
    description:
      "Insert exact dates for major milestones such as factory expansion, first CE certification, landmark export installation, or new product launch.",
    editable: true,
  },
];

const LEADERSHIP_PLACEHOLDERS = [
  {
    role: "Managing Director / Founder",
    name: "[Editable Placeholder: Director Name]",
    focus: "Company Strategy, Turnkey Engineering & Global Partnerships",
    bio: "[Editable Placeholder: Add 2–3 sentences describing background, years of automation/welding experience, and leadership role at Robomec Automation.]",
  },
  {
    role: "Director / Head of Engineering",
    name: "[Editable Placeholder: Leader Name]",
    focus: "Mechanical Design, Robotics Integration & Controls Architecture",
    bio: "[Editable Placeholder: Add 2–3 sentences highlighting engineering leadership, robotic/SAW system expertise, and R&D direction.]",
  },
  {
    role: "Head of Manufacturing / Operations",
    name: "[Editable Placeholder: Leader Name]",
    focus: "Chakan Factory Production, Quality Assurance & Commissioning",
    bio: "[Editable Placeholder: Add 2–3 sentences covering fabrication oversight, FAT execution, CE component standards, and global field support.]",
  },
];

const TEAM_DISCIPLINES = [
  {
    icon: Compass,
    title: "Design & Mechanical Engineering",
    titleDe: "Konstruktion & Mechanik",
    desc: "Concept architecture, 3D CAD, custom fixturing, and heavy-duty manipulator design tailored around each customer's workpieces.",
  },
  {
    icon: Cog,
    title: "Controls & Robotics Programming",
    titleDe: "Steuerung & Roboterprogrammierung",
    desc: "Six-axis robotic motion integration, servo positioners, PLC/HMI automation, offline programming, and weld-parameter documentation.",
  },
  {
    icon: Wrench,
    title: "Fabrication, Assembly & Prototyping",
    titleDe: "Fertigung, Montage & Prototypenbau",
    desc: "In-house machine building, proof-of-concept weld trials, electrical panel wiring, and pre-dispatch testing at Chakan, Pune.",
  },
  {
    icon: Globe2,
    title: "Commissioning & After-Sales Support",
    titleDe: "Inbetriebnahme & Service",
    desc: "Worldwide on-site installation, structured operator training, remote troubleshooting, and dedicated spare parts supply.",
  },
];

const INFRA_GALLERY = [
  {
    src: "/images/lsaw-station.jpg",
    title: "Heavy Pipe & SAW Station Assembly",
    caption: "Offline submerged arc welding station with long-reach boom tooling and pipe support rollers.",
  },
  {
    src: "/images/robot-station-two-tone.jpg",
    title: "Six-Axis Robotic Cell Integration",
    caption: "Purpose-built robotic welding cells combining industrial robots, fixtures and synchronized positioners.",
  },
  {
    src: "/images/rotator-shell-side.jpg",
    title: "Heavy Material Handling Systems",
    caption: "Powered and idler welding rotators handling workpieces from a few kilograms to hundreds of tonnes.",
  },
  {
    src: "/images/positioner-spool.jpg",
    title: "Workshop Trials & Positioning",
    caption: "In-house assembly and weld-trial testing of spool positioners and manipulators in Pune.",
  },
];

const QUALITY_PILLARS = [
  {
    title: "CE-Certified Components Across Every Range",
    desc: "The entire Robomec product portfolio is engineered and assembled exclusively using CE-certified electrical, drive, safety and automation components.",
  },
  {
    title: "Prototype & Weld-Trial Validation",
    desc: "Proof-of-concept builds and weld trials validate joint geometry, accessibility and repeatability before customers commit to full production systems.",
  },
  {
    title: "Single-Source Manufacturing Accountability",
    desc: "Design, fabrication, integration, installation and commissioning are completed by one in-house team — eliminating hand-off gaps between separate vendors.",
  },
  {
    title: "Documented Parameters & Handover",
    desc: "Structured operator training, weld-parameter documentation and post-handover on-site and remote support protect consistent long-term weld quality.",
  },
];

export function AboutClient() {
  const { locale, t } = useLocale();
  const [activeId, setActiveId] = useState<string>(SECTION_LINKS[0].id);
  const navScrollRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const updateActive = () => {
      const scrollMarker = window.scrollY + 190;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        setActiveId(SECTION_LINKS[SECTION_LINKS.length - 1].id);
        return;
      }

      let current = SECTION_LINKS[0].id;
      for (const link of SECTION_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    const activeEl = linkRefs.current[activeId];
    const container = navScrollRef.current;
    if (activeEl && container && container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [activeId]);

  return (
    <>
      {/* Sticky Section Anchor Bar with Live Scroll-Spy Active Underline */}
      <nav
        aria-label="About page sections"
        className="sticky top-[76px] z-30 border-b border-graphite-200 bg-white/95 shadow-subtle backdrop-blur-md"
      >
        <div
          ref={navScrollRef}
          className="container-corp flex items-center gap-1 overflow-x-auto sm:gap-2"
        >
          {SECTION_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={`#${link.id}`}
                onClick={() => setActiveId(link.id)}
                className={`relative shrink-0 whitespace-nowrap px-3 py-3.5 text-xs font-semibold transition-colors sm:px-3.5 ${
                  isActive
                    ? "text-navy-900"
                    : "text-graphite-500 hover:text-navy-700"
                }`}
              >
                {locale === "de" ? link.labelDe : link.label}
                {isActive && (
                  <motion.span
                    layoutId="about-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-bronze-500"
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>

      {/* 01 / COMPANY OVERVIEW */}
      <section id="overview" className="scroll-mt-32 bg-white py-20 sm:py-24">
        <div className="container-corp">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow={t("01 / Company Overview", "01 / Unternehmensüberblick")}
                title={t(
                  "Engineered, Built and Commissioned by One Team",
                  "Entwickelt, gebaut und in Betrieb genommen aus einer Hand"
                )}
              />
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-graphite-600">
                <p>
                  {t(
                    "Robomec Automation Private Limited (RAPL) is an industrial automation manufacturer headquartered in Pune, Maharashtra, India — one of the country's leading engineering and manufacturing hubs. Founded in 2021, we design, prototype, manufacture, install and commission turnkey automation systems tailored around real customer workpieces.",
                    "Robomec Automation Private Limited (RAPL) ist ein Hersteller für industrielle Automation mit Hauptsitz in Pune, Indien. Seit 2021 entwickeln, fertigen und installieren wir schlüsselfertige Systeme rund um Ihre Bauteile."
                  )}
                </p>
                <p>
                  {t(
                    "Our seven core ranges span six-axis robotic welding cells, SAW/MIG/TIG welding automation, I/H beam welding lines, SAW offline/LSAW pipe welding systems, wind tower door fabrication systems, CNC plasma and oxy-fuel cutting machines, and heavy-duty material handling automation.",
                    "Unser Portfolio umfasst sieben Bereiche: Roboterschweißen, UP/MIG/WIG-Automation, I/H-Träger- und LSAW-Rohrschweißanlagen, Windturmtür-Fertigung, thermisches Schneiden und Handhabungsautomation."
                  )}
                </p>
                <p>
                  {t(
                    "As a single-source partner, we eliminate the risk and delay of coordinating separate mechanical, controls, and commissioning suppliers. With 500+ projects executed and 1,000+ installations worldwide, our systems operate across Europe, the Middle East, South America and Asia.",
                    "Als Komplettanbieter reduzieren wir Schnittstellenverluste. Mit 500+ Projekten und 1.000+ Installationen weltweit sind unsere Anlagen in Europa, dem Nahen Osten, Südamerika und Asien im Einsatz."
                  )}
                </p>
              </div>

              {/* Verified Metric Strip */}
              <div className="mt-10 grid grid-cols-2 gap-px border border-graphite-200 bg-graphite-200 sm:grid-cols-4">
                {COMPANY.stats.map((s) => (
                  <div key={s.label} className="bg-graphite-50 p-5">
                    <div className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-bronze-600">
                      {locale === "de" ? s.labelDe : s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fact Sheet */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-graphite-200 bg-white shadow-subtle">
                <div className="bg-navy-900 px-6 py-4 text-white">
                  <div className="eyebrow text-bronze-400">Fact Sheet</div>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    {t("Robomec at a Glance", "Robomec auf einen Blick")}
                  </h3>
                </div>
                <dl className="divide-y divide-graphite-100">
                  {AT_A_GLANCE.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-graphite-500 sm:col-span-4">
                        {locale === "de" ? row.labelDe : row.label}
                      </dt>
                      <dd className="text-sm font-medium text-navy-900 sm:col-span-8">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / OUR HISTORY */}
      <section
        id="history"
        className="scroll-mt-32 border-y border-graphite-200 bg-graphite-50 py-20 sm:py-24"
      >
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("02 / Our History", "02 / Unsere Geschichte")}
            title={t(
              "From Pune Foundation to Global Installations",
              "Von der Gründung in Pune zu weltweiten Installationen"
            )}
            description={t(
              "Founded in 2021 in Chakan, Pune, Robomec Automation built a single-source engineering and manufacturing model serving fabricators across four continents.",
              "Gegründet 2021 in Chakan, Pune, entwickelte sich Robomec zu einem internationalen Komplettanbieter."
            )}
          />

          <div className="relative mt-14 space-y-6 before:absolute before:bottom-2 before:left-[19px] before:top-2 before:w-px before:bg-graphite-300 md:before:left-1/2">
            {HISTORY_TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="relative grid gap-4 md:grid-cols-2 md:gap-12">
                    {/* Node dot */}
                    <div
                      className={`absolute left-[13px] top-6 z-10 h-3.5 w-3.5 rounded-full border-2 md:left-1/2 md:-translate-x-1/2 ${
                        item.editable
                          ? "border-graphite-400 bg-white"
                          : "border-bronze-500 bg-navy-900"
                      }`}
                    />

                    <div
                      className={`pl-12 md:pl-0 ${
                        isLeft ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"
                      }`}
                    >
                      <div
                        className={`rounded-sm border p-6 ${
                          item.editable
                            ? "border-dashed border-graphite-300 bg-white/70"
                            : "border-graphite-200 bg-white shadow-subtle"
                        }`}
                      >
                        <div
                          className={`flex flex-wrap items-center gap-2 ${
                            isLeft ? "md:justify-end" : ""
                          }`}
                        >
                          <span className="rounded-sm bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                            {item.period}
                          </span>
                          <span className="eyebrow text-bronze-600">
                            {locale === "de" ? item.tagDe : item.tag}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                          {locale === "de" ? item.titleDe : item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 / MISSION & VISION + CORE VALUES */}
      <section id="mission-vision" className="scroll-mt-32 bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("03 / Mission & Vision", "03 / Mission & Vision")}
            title={t(
              "Purpose, Direction and Core Values",
              "Auftrag, Zielbild und Unternehmenswerte"
            )}
            description={t(
              "Our engineering choices are guided by customer-first thinking, continuous innovation, uncompromised quality and long-term sustainability.",
              "Kundenorientierung, Innovationskraft, kompromisslose Qualität und Nachhaltigkeit prägen jede Anlage."
            )}
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-sm bg-navy-900 p-8 text-white sm:p-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-bronze-500/20 text-bronze-400">
                  <Target className="h-5 w-5" />
                </div>
                <div className="eyebrow mt-5 text-bronze-400">
                  {t("Our Mission", "Unsere Mission")}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug sm:text-3xl">
                  {t(
                    "Build turnkey automation around real customer workpieces — from first drawing to reliable daily production.",
                    "Schlüsselfertige Automation rund um reale Werkstücke entwickeln und weltweit zuverlässig betreiben."
                  )}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-graphite-200 sm:text-[15px]">
                  {t(
                    "We deliver single-source robotic welding, SAW/MIG/TIG, thermal cutting and heavy handling systems backed by prototyping, CE-certified components and responsive worldwide support.",
                    "Wir verbinden Konstruktion, Prototypenbau, Fertigung und weltweiten Service aus einer Hand."
                  )}
                </p>
                <p className="mt-4 font-mono text-[10px] text-graphite-400">
                  [Editable Positioning Statement — refine wording if desired]
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-sm border border-graphite-200 bg-graphite-50 p-8 sm:p-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy-900 text-bronze-400">
                  <Compass className="h-5 w-5" />
                </div>
                <div className="eyebrow mt-5 text-bronze-600">
                  {t("Our Vision", "Unsere Vision")}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-navy-900 sm:text-3xl">
                  {t(
                    "To be a trusted global automation partner for fabricators shaping energy, infrastructure and heavy industry.",
                    "Ein weltweit vertrauter Automationspartner für Energie, Infrastruktur und Schwerindustrie sein."
                  )}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-graphite-600 sm:text-[15px]">
                  {t(
                    "Combining engineering rigor from Pune with proximity across Europe, the Middle East, South America and Asia, we aim to make safe, repeatable, high-productivity automation accessible worldwide.",
                    "Mit Engineering aus Pune und internationaler Nähe gestalten wir produktive, nachhaltige Fertigung weltweit."
                  )}
                </p>
                <p className="mt-4 font-mono text-[10px] text-graphite-500">
                  [Editable Positioning Statement — refine wording if desired]
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="h-full rounded-sm border border-graphite-200 bg-white p-6">
                  <div className="font-display text-3xl font-extrabold text-bronze-500">
                    {v.letter}
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-navy-900">
                    {locale === "de" ? v.titleDe : v.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-graphite-500 sm:text-sm">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / LEADERSHIP & TEAM */}
      <section
        id="leadership"
        className="scroll-mt-32 border-y border-graphite-200 bg-graphite-50 py-20 sm:py-24"
      >
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("04 / Leadership & Team", "04 / Führung & Team")}
              title={t(
                "About 35 Specialists Driving Every Project",
                "Rund 35 Spezialisten hinter jeder Maschine"
              )}
              description={t(
                "Every machine Robomec delivers is engineered, built, programmed and commissioned by our dedicated in-house team.",
                "Jede Anlage wird von unserem eigenen interdisziplinären Team entwickelt, gebaut und in Betrieb genommen."
              )}
            />
            <Link
              href="/careers"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-navy-900 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
            >
              {t("Join our team", "Karriere bei Robomec")}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 4 Team Disciplines */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_DISCIPLINES.map((d, i) => {
              const Icon = d.icon;
              return (
                <Reveal key={d.title} delay={i * 0.05}>
                  <div className="h-full rounded-sm border border-graphite-200 bg-white p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-50 text-navy-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                      {locale === "de" ? d.titleDe : d.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-graphite-500 sm:text-sm">
                      {d.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Executive Leadership Cards (Editable Placeholders — zero fabricated names) */}
          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-navy-900">
                {t("Leadership Profiles", "Geschäftsführung & Leitung")}
              </h3>
              <span className="font-mono text-[11px] text-graphite-500">
                Editable placeholders — replace with approved names, photos & bios
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {LEADERSHIP_PLACEHOLDERS.map((person) => (
                <div
                  key={person.role}
                  className="flex flex-col rounded-sm border border-dashed border-graphite-300 bg-white p-6"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-graphite-200 bg-graphite-100 text-graphite-400">
                    <Users className="h-7 w-7" />
                  </div>
                  <div className="eyebrow mt-5 text-bronze-600">{person.role}</div>
                  <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                    {person.name}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-navy-700">{person.focus}</p>
                  <p className="mt-3 flex-1 text-sm italic leading-relaxed text-graphite-500">
                    {person.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 / INFRASTRUCTURE */}
      <section id="infrastructure" className="scroll-mt-32 bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("05 / Infrastructure", "05 / Infrastruktur")}
            title={t(
              "Built Inside Our Own Factory in Chakan, Pune",
              "Gefertigt im eigenen Werk in Chakan, Pune"
            )}
            description={t(
              "Located in Pune's industrial corridor, our facility integrates concept design, prototyping, heavy fabrication, assembly and pre-dispatch testing under one roof.",
              "Im Industriezentrum von Pune vereint unser Werk Konstruktion, Prototypenbau, Fertigung und Endprüfung."
            )}
          />

          {/* 4-Step In-House Capability Row */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.05}>
                <div className="h-full rounded-sm border border-graphite-200 bg-graphite-50 p-6">
                  <div className="font-mono text-xs font-semibold text-bronze-600">
                    {step.step} /
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                    {locale === "de" ? step.titleDe : step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                    {locale === "de" ? step.descriptionDe : step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Real Build & Shop Gallery */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA_GALLERY.map((item) => (
              <div
                key={item.src}
                className="overflow-hidden rounded-sm border border-graphite-200 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-graphite-100">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-display text-sm font-bold text-navy-900">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-graphite-500">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Editable Facility Specs Strip */}
          <div className="mt-10 rounded-sm border border-dashed border-graphite-300 bg-graphite-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="h-5 w-5 text-navy-700" />
                <h3 className="font-display text-base font-bold text-navy-900">
                  Facility Specifications (Chakan, Pune)
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-graphite-500">
                Editable Placeholders — Add Verified Plant Figures
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Plant Floor Area", val: "[e.g. XX,XXX sq. ft. / m²]" },
                { label: "Overhead Crane Capacity", val: "[e.g. XX Tonnes EOT]" },
                { label: "Testing & Weld-Trial Bay", val: "[Add dedicated bay specs]" },
                { label: "Location", val: "B133, Bhambholi, Chakan, Pune 410501" },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-sm border border-graphite-200 bg-white p-4"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-graphite-500">
                    {spec.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-navy-900">{spec.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 / QUALITY STANDARDS */}
      <section
        id="quality"
        className="scroll-mt-32 border-y border-graphite-200 bg-graphite-50 py-20 sm:py-24"
      >
        <div className="container-corp grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={t("06 / Quality Standards", "06 / Qualitätsstandards")}
              title={t(
                "CE-Focused Engineering & Zero-Compromise Quality",
                "CE-orientiertes Engineering & kompromisslose Qualität"
              )}
              description={t(
                "We do not stop at delivering the best — we validate, document and refine every system so it runs reliably shift after shift.",
                "Jede Anlage wird validiert, dokumentiert und auf zuverlässigen Dauerbetrieb ausgelegt."
              )}
            />

            <div className="mt-8 rounded-sm border border-navy-200 bg-white p-6 shadow-subtle">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-navy-700" />
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900">
                    Official CE Marking Statement
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                    {locale === "de" ? COMPANY.ceStatementDe : COMPANY.ceStatement}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {QUALITY_PILLARS.map((q) => (
                <div
                  key={q.title}
                  className="rounded-sm border border-graphite-200 bg-white p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-bronze-600" />
                  <h3 className="mt-3 font-display text-base font-bold text-navy-900">
                    {q.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-500">{q.desc}</p>
                </div>
              ))}
            </div>

            {/* Editable Certifications Slot */}
            <div className="rounded-sm border border-dashed border-graphite-300 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-bronze-600" />
                <h3 className="font-display text-base font-bold text-navy-900">
                  Additional Certifications & Welding Codes
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-graphite-500">
                [Editable Placeholder: Add verified management system or welding certifications here
                once approved — e.g., ISO 9001:2015, ISO 3834, EN 1090, or ASME/AWS compliance
                capabilities. No unverified certificates are claimed.]
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["CE-Certified Components", "[Editable: Cert Slot 01]", "[Editable: Cert Slot 02]"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="rounded-sm border border-graphite-200 bg-graphite-50 px-3 py-1.5 font-mono text-[11px] text-graphite-600"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 / GLOBAL PRESENCE */}
      <section
        id="global-presence"
        className="scroll-mt-32 relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24"
      >
        <div className="hairline-grid-dark absolute inset-0" />
        <div className="container-corp relative">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              dark
              eyebrow={t("07 / Global Presence", "07 / Weltweite Präsenz")}
              title={t(
                "Three Offices. Four Global Markets.",
                "Drei Standorte. Vier Weltmärkte."
              )}
              description={t(
                "Headquarters and manufacturing in Pune, India, supported by a European office in Germany and a regional office in Tbilisi, Georgia.",
                "Hauptsitz und Werk in Pune, Indien, unterstützt durch Büros in Deutschland und Tiflis, Georgien."
              )}
            />
            <div className="flex flex-wrap gap-2">
              {COMPANY.markets.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-graphite-200"
                >
                  <Layers className="h-3.5 w-3.5 text-bronze-400" />
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {COMPANY.offices.map((office) => (
              <div
                key={office.city}
                className="flex flex-col rounded-sm border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm"
              >
                <MapPin className="h-5 w-5 text-bronze-400" />
                <div className="eyebrow mt-4 text-bronze-400">
                  {locale === "de" ? office.roleDe : office.role}
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {office.city}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite-200">
                  {office.address}
                </p>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-graphite-400">
                  {office.details}
                </p>
                <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-bronze-400 hover:text-white"
                  >
                    Contact office <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {office.country === "India" && (
                    <a
                      href={COMPANY.hq.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite-300 hover:text-white"
                    >
                      Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
