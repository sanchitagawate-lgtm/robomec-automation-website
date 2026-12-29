"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Cog,
  Compass,
  FileText,
  Globe2,
  Mail,
  MapPin,
  Send,
  Users,
  Wrench,
} from "lucide-react";
import { COMPANY } from "@/data/site";
import { useLocale } from "./LocaleContext";
import { Reveal, SectionHeader } from "./Motion";

const SECTION_LINKS = [
  { id: "opportunities", label: "Career Opportunities", labelDe: "Karrierechancen" },
  { id: "open-positions", label: "Open Positions", labelDe: "Offene Stellen" },
  { id: "job-descriptions", label: "Job Descriptions", labelDe: "Stellenprofile" },
  { id: "apply-online", label: "Apply Online", labelDe: "Online bewerben" },
];

type Department = "All" | "Engineering" | "Controls & Robotics" | "Manufacturing" | "Field Service";

interface RoleTemplate {
  id: string;
  title: string;
  department: Exclude<Department, "All">;
  location: string;
  type: string;
  experience: string;
  status: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
}

const ROLE_TEMPLATES: RoleTemplate[] = [
  {
    id: "mech-design-engineer",
    title: "Mechanical Design Engineer — Welding Automation",
    department: "Engineering",
    location: "Chakan, Pune, India",
    type: "Full-time · On-site",
    experience: "[Editable: e.g., 2–6 years]",
    status: "Talent Pool / Template",
    summary:
      "Design custom fixtures, welding manipulators, rotators, positioners and turnkey cell layouts around customer part drawings using 3D CAD.",
    responsibilities: [
      "Create concept layouts, 3D assemblies and manufacturing drawings for welding & handling systems.",
      "Design jigs, fixtures and clamping tooling tailored to heavy plates, pipes, beams and cylindrical shells.",
      "Collaborate closely with controls, prototyping and shop-floor fabrication teams during build and trials.",
      "Select standard CE-certified mechanical, pneumatic and drive components.",
    ],
    qualifications: [
      "Degree or diploma in Mechanical / Production Engineering (or equivalent experience).",
      "Proficiency in 3D CAD (e.g., SolidWorks, Inventor or similar) and GD&T fundamentals.",
      "Interest in heavy fabrication, industrial automation, robotics or special-purpose machinery.",
    ],
  },
  {
    id: "robotics-plc-engineer",
    title: "Robotics & PLC Controls Engineer",
    department: "Controls & Robotics",
    location: "Chakan, Pune, India",
    type: "Full-time · On-site + Travel",
    experience: "[Editable: e.g., 2–5 years]",
    status: "Talent Pool / Template",
    summary:
      "Program six-axis industrial welding robots, synchronized servo positioners, PLC/HMI automation panels and safety interlocks for turnkey cells.",
    responsibilities: [
      "Develop PLC, HMI and servo motion programs for welding, cutting and material handling machines.",
      "Support six-axis robotic cell setup, weld path programming, offline simulation and cycle optimization.",
      "Coordinate electrical panel wiring checks, I/O testing and factory acceptance trials in Pune.",
      "Assist remote troubleshooting and on-site commissioning for global customers.",
    ],
    qualifications: [
      "Degree or diploma in Electronics, Mechatronics, Instrumentation, Electrical or Automation.",
      "Hands-on familiarity with industrial PLCs, HMIs, VFDs/servos and/or six-axis robot programming.",
      "Structured troubleshooting mindset and readiness for occasional domestic/international travel.",
    ],
  },
  {
    id: "welding-process-engineer",
    title: "Welding Process & Applications Engineer",
    department: "Manufacturing",
    location: "Chakan, Pune, India",
    type: "Full-time · On-site",
    experience: "[Editable: e.g., 3–7 years]",
    status: "Talent Pool / Template",
    summary:
      "Lead proof-of-concept weld trials, parameter development and process validation across MIG/MAG, TIG, SAW and weld overlay cladding applications.",
    responsibilities: [
      "Run weld trials and prototyping builds to prove cycle times and joint quality prior to production.",
      "Develop and document welding procedures and parameters for tanks, pipes, valves and beams.",
      "Advise sales and design engineers on torch access, joint geometry and tooling requirements.",
      "Deliver operator training during handover and commissioning.",
    ],
    qualifications: [
      "Background in Metallurgy, Mechanical Engineering or Welding Technology.",
      "Practical knowledge of MIG/MAG, TIG and submerged arc (SAW) welding processes.",
      "Clear communication skills for writing technical parameter documentation and training operators.",
    ],
  },
  {
    id: "field-service-engineer",
    title: "Field Service & Commissioning Engineer",
    department: "Field Service",
    location: "Pune HQ + Global Travel",
    type: "Full-time · Travel",
    experience: "[Editable: e.g., 2–6 years]",
    status: "Talent Pool / Template",
    summary:
      "Install, commission and support Robomec welding, cutting and material handling systems directly at customer plants across India and international markets.",
    responsibilities: [
      "Execute mechanical, electrical and functional installation and commissioning at client sites.",
      "Train customer operators and maintenance teams on safe operation and routine servicing.",
      "Provide prompt remote diagnostics and on-site troubleshooting for running installations.",
      "Coordinate feedback with engineering teams to continuously improve reliability and serviceability.",
    ],
    qualifications: [
      "Degree or diploma in Mechanical, Electrical, Mechatronics or Industrial Automation.",
      "Hands-on experience maintaining or commissioning automated industrial machinery.",
      "Comfort traveling to customer sites across Europe, the Middle East, South America and Asia.",
    ],
  },
];

const DEPARTMENTS: Department[] = [
  "All",
  "Engineering",
  "Controls & Robotics",
  "Manufacturing",
  "Field Service",
];

const OPPORTUNITY_TRACKS = [
  {
    icon: Compass,
    title: "Mechanical & CAD Engineering",
    desc: "Shape heavy-duty fixtures, beam welders, pipe stations and custom manipulators from blank sheet to final build.",
  },
  {
    icon: Cog,
    title: "Robotics & Automation Controls",
    desc: "Integrate six-axis robots, servo positioners, PLC/HMI controls and CE-certified safety architectures.",
  },
  {
    icon: Wrench,
    title: "Prototyping & Fabrication",
    desc: "Work hands-on inside our Chakan, Pune factory running real weld trials, assembly and pre-dispatch testing.",
  },
  {
    icon: Globe2,
    title: "Global Commissioning & Support",
    desc: "Commission turnkey systems and train operators across Europe, the Middle East, South America and Asia.",
  },
];

const WHY_ROBOMEC = [
  {
    number: "01",
    title: "End-to-End Ownership",
    desc: "As a focused ~35-person team, you see your drawings, code and welds go all the way from concept to running machines at client factories.",
  },
  {
    number: "02",
    title: "Global Industrial Exposure",
    desc: "Work on real projects serving fabricators in four continents alongside offices in Pune, Germany and Tbilisi, Georgia.",
  },
  {
    number: "03",
    title: "Multidisciplinary Learning",
    desc: "Collaborate daily across robotics, SAW/MIG/TIG processes, CNC thermal cutting, heavy handling and mechanical design.",
  },
  {
    number: "04",
    title: "Built in Pune's Manufacturing Hub",
    desc: "Based in Chakan, Pune — one of India's strongest industrial ecosystems for engineering, robotics and precision fabrication.",
  },
];

export function CareersClient() {
  const { locale, t } = useLocale();
  const [activeId, setActiveId] = useState<string>(SECTION_LINKS[0].id);
  const [department, setDepartment] = useState<Department>("All");
  const [selectedJdId, setSelectedJdId] = useState<string>(ROLE_TEMPLATES[0].id);
  const navScrollRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Online Application form state
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    position: "General / Spontaneous Application",
    experience: "",
    currentCompany: "",
    linkedin: "",
    resumeFile: "",
    coverNote: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Scroll-spy active section tracking
  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + 190;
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
        if (el && el.offsetTop <= marker) {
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

  // Horizontal auto-center for active sub-nav link on mobile
  useEffect(() => {
    const activeEl = linkRefs.current[activeId];
    const container = navScrollRef.current;
    if (activeEl && container && container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [activeId]);

  const filteredRoles =
    department === "All"
      ? ROLE_TEMPLATES
      : ROLE_TEMPLATES.filter((r) => r.department === department);

  const selectedRole =
    ROLE_TEMPLATES.find((r) => r.id === selectedJdId) || ROLE_TEMPLATES[0];

  const handleViewJd = (id: string) => {
    setSelectedJdId(id);
    const el = document.getElementById("job-descriptions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplyForRole = (title: string) => {
    setForm((prev) => ({ ...prev, position: title }));
    setSubmitted(false);
    const el = document.getElementById("apply-online");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Please enter a contact phone number.";
    if (!form.coverNote.trim() || form.coverNote.trim().length < 20)
      next.coverNote = "Please share a short note about your experience (at least 20 characters).";
    if (!form.consent) next.consent = "Please accept the privacy notice before submitting.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8F9FB] text-[#2B3744]">
      {/* Sticky Sub-Navigation Bar with Live Scroll-Spy Underline */}
      <nav
        aria-label="Careers page sections"
        className="sticky top-[76px] z-30 border-b border-[#E3E8EE] bg-white/95 shadow-subtle backdrop-blur-md"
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
                className={`relative shrink-0 whitespace-nowrap px-3.5 py-3.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-[#0F233D]"
                    : "text-[#637080] hover:text-[#1D4983]"
                }`}
              >
                {locale === "de" ? link.labelDe : link.label}
                {isActive && (
                  <motion.span
                    layoutId="careers-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-bronze-500"
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>

      {/* 01 / CAREER OPPORTUNITIES */}
      <section id="opportunities" className="scroll-mt-32 bg-white py-20 sm:py-24">
        <div className="container-corp">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow={t("01 / Career Opportunities", "01 / Karrierechancen")}
                title={t(
                  "Engineering Careers With Real Shop-Floor Impact",
                  "Ingenieurs- und Technikkarrieren mit echtem Praxisbezug"
                )}
                description={t(
                  "From six-axis robotic welding cells in Pune to commissioning systems across Europe, the Middle East, South America and Asia, our ~35-person team designs, builds and installs machines that power global industry.",
                  "Von Sechsachs-Roboterzellen in Pune bis zur weltweiten Inbetriebnahme: Unser Team aus rund 35 Spezialisten baut Anlagen für die Industrie."
                )}
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {OPPORTUNITY_TRACKS.map((track, i) => {
                  const Icon = track.icon;
                  return (
                    <Reveal key={track.title} delay={i * 0.05}>
                      <div className="h-full rounded-sm border border-[#E6EAEF] bg-[#F8F9FB] p-5 transition-colors hover:border-[#C5D1DE]">
                        <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#EAF0F6] text-navy-700">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="mt-3.5 font-display text-[15px] font-bold text-[#0F233D]">
                          {track.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#526071]">
                          {track.desc}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="overflow-hidden rounded-sm border border-[#E6EAEF] bg-[#F4F7FA]">
                  <img
                    src="/images/robot-linear-track.jpg"
                    alt="Robotic welding automation built at Robomec Automation"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="grid grid-cols-3 divide-x divide-[#E3E8EE] border-t border-[#E3E8EE] bg-white">
                    <div className="p-4 text-center">
                      <div className="font-display text-xl font-extrabold text-[#0F233D]">~35</div>
                      <div className="mt-0.5 text-[11px] text-[#637080]">Team Size</div>
                    </div>
                    <div className="p-4 text-center">
                      <div className="font-display text-xl font-extrabold text-[#0F233D]">500+</div>
                      <div className="mt-0.5 text-[11px] text-[#637080]">Projects</div>
                    </div>
                    <div className="p-4 text-center">
                      <div className="font-display text-xl font-extrabold text-[#0F233D]">4</div>
                      <div className="mt-0.5 text-[11px] text-[#637080]">Global Markets</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Why Build Your Career Here */}
          <div className="mt-16 grid gap-5 border-t border-[#E6EAEF] pt-14 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ROBOMEC.map((item) => (
              <div
                key={item.number}
                className="rounded-sm border border-[#E6EAEF] bg-[#F8F9FB] p-6"
              >
                <div className="font-mono text-xs font-semibold text-bronze-600">
                  {item.number} /
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#0F233D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526071] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-32 border-y border-[#E3E8EE] bg-[#F4F6F9] py-20 sm:py-24"
      >
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("02 / Open Positions", "02 / Offene Stellen")}
              title={t(
                "Current Roles & Talent Pool",
                "Aktuelle Stellen & Initiativbewerbung"
              )}
              description={t(
                "We have no publicly advertised openings right now. The roles below are clearly marked talent-pool templates representing the core functions we regularly hire for — send your profile anytime.",
                "Aktuell sind keine Stellen öffentlich ausgeschrieben. Sie können sich jederzeit initiativ auf unsere Kernbereiche bewerben."
              )}
            />
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#D4DDE6] bg-white px-4 py-2.5 text-xs font-medium text-[#3F4E5F]">
              <Users className="h-4 w-4 text-bronze-600" />
              <span>Always welcoming skilled engineers</span>
            </div>
          </div>

          {/* Calm status banner */}
          <div className="mt-8 rounded-sm border border-[#D8E1EA] bg-[#EEF3F8] px-5 py-4 text-xs leading-relaxed text-[#38495B] sm:text-sm">
            <strong className="font-semibold text-[#0F233D]">Verified Hiring Status:</strong>{" "}
            Robomec Automation currently lists no active openings on its official careers page.
            Use these editable role templates to publish openings as they become available, or
            apply spontaneously below.
          </div>

          {/* Department Filter */}
          <div className="mt-8 flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDepartment(dept)}
                className={`rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  department === dept
                    ? "border-[#0F233D] bg-[#0F233D] text-white"
                    : "border-[#D8E0E8] bg-white text-[#4B5663] hover:border-navy-700 hover:text-[#0F233D]"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Positions List */}
          <div className="mt-6 space-y-4">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between gap-5 rounded-sm border border-[#E0E6ED] bg-white p-6 transition-all hover:border-[#B9C7D6] hover:shadow-subtle lg:flex-row lg:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-sm bg-[#EEF3F8] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-navy-700">
                      {role.department}
                    </span>
                    <span className="rounded-sm border border-dashed border-[#CBD5E1] bg-[#FAFBFD] px-2.5 py-1 font-mono text-[10px] text-[#64748B]">
                      {role.status}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#0F233D] sm:text-xl">
                    {role.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#5B6877]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-bronze-600" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-bronze-600" />
                      {role.type}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B7785]">
                      Exp: {role.experience}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleViewJd(role.id)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#CFD8E2] bg-[#F8F9FB] px-4 text-xs font-semibold text-[#0F233D] transition-colors hover:border-navy-700 hover:bg-white"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Job Description
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyForRole(role.title)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-[#0F233D] px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
                  >
                    Apply Now
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / JOB DESCRIPTIONS */}
      <section id="job-descriptions" className="scroll-mt-32 bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("03 / Job Descriptions", "03 / Stellenprofile")}
            title={t(
              "Detailed Role Profiles & Expectations",
              "Aufgaben und Anforderungen im Überblick"
            )}
            description={t(
              "Select any role profile below to review responsibilities and preferred qualifications. Update text inside CareersClient.tsx when finalizing live postings.",
              "Wählen Sie eine Position aus, um Aufgaben und Anforderungen einzusehen."
            )}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Role Selector */}
            <div className="space-y-2 lg:col-span-4">
              {ROLE_TEMPLATES.map((role) => {
                const selected = role.id === selectedRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedJdId(role.id)}
                    className={`w-full rounded-sm border p-4 text-left transition-all ${
                      selected
                        ? "border-[#0F233D] bg-[#0F233D] text-white shadow-subtle"
                        : "border-[#E3E8EE] bg-[#F8F9FB] text-[#0F233D] hover:border-[#B9C7D6]"
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        selected ? "text-bronze-400" : "text-bronze-600"
                      }`}
                    >
                      {role.department}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold leading-snug">
                      {role.title}
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        selected ? "text-[#CBD5E1]" : "text-[#64748B]"
                      }`}
                    >
                      {role.location}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active JD Detail Card */}
            <div className="lg:col-span-8">
              <div className="rounded-sm border border-[#DFE6ED] bg-[#FAFBFD] p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E8EE] pb-5">
                  <div>
                    <div className="eyebrow text-bronze-600">
                      {selectedRole.department} · {selectedRole.status}
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0F233D]">
                      {selectedRole.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyForRole(selectedRole.title)}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-sm bg-bronze-500 px-5 text-xs font-semibold text-white transition-colors hover:bg-bronze-600"
                  >
                    Apply for This Role
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#526071]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-navy-700" />
                    {selectedRole.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-navy-700" />
                    {selectedRole.type}
                  </span>
                  <span className="font-mono text-[11px]">
                    Experience: {selectedRole.experience}
                  </span>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-[#425061]">
                  {selectedRole.summary}
                </p>

                <div className="mt-7 grid gap-6 md:grid-cols-2">
                  <div className="rounded-sm border border-[#E6EAEF] bg-white p-5">
                    <h4 className="font-display text-sm font-bold text-[#0F233D]">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4B5663] sm:text-[13px]">
                      {selectedRole.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-sm border border-[#E6EAEF] bg-white p-5">
                    <h4 className="font-display text-sm font-bold text-[#0F233D]">
                      Preferred Qualifications
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4B5663] sm:text-[13px]">
                      {selectedRole.qualifications.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-5 font-mono text-[10px] text-[#6E7C8C]">
                  [Editable Template — Confirm experience range, compensation and exact hiring
                  criteria before publishing as a live vacancy.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / APPLY ONLINE */}
      <section
        id="apply-online"
        className="scroll-mt-32 border-t border-[#E3E8EE] bg-[#F2F5F8] py-20 sm:py-24"
      >
        <div className="container-corp grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow={t("04 / Apply Online", "04 / Online bewerben")}
              title={t("Start Your Application", "Jetzt bewerben")}
              description={t(
                "Submit your details below or write directly to our recruitment team. We review applications from engineers, programmers and fabricators year-round.",
                "Senden Sie uns Ihre Angaben direkt online oder per E-Mail an unser Team."
              )}
            />

            <div className="mt-8 space-y-4">
              <div className="rounded-sm border border-[#DFE6ED] bg-white p-5">
                <div className="eyebrow text-bronze-600">Hiring Process</div>
                <ol className="mt-3 space-y-2.5 text-xs text-[#4B5663]">
                  <li>
                    <strong className="font-semibold text-[#0F233D]">1. Review:</strong> Engineering
                    team reviews your resume & project background.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0F233D]">2. Technical Call:</strong>{" "}
                    Short conversation about your hands-on automation skills.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0F233D]">3. Final Meeting:</strong>{" "}
                    Discussion in Pune (or video call) regarding role & onboarding.
                  </li>
                </ol>
              </div>

              <div className="rounded-sm bg-[#0F233D] p-6 text-white">
                <div className="eyebrow text-bronze-400">Direct Email</div>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  Prefer sending your CV directly? Email us with the role title in the subject line.
                </p>
                <a
                  href={`mailto:${COMPANY.email}?subject=Career%20Application%20%E2%80%94%20Robomec%20Automation`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-bronze-400 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  {COMPANY.email}
                </a>
                <p className="mt-3 text-[11px] text-[#94A3B8]">
                  Location: Chakan, Pune 410501, India
                </p>
              </div>
            </div>
          </div>

          {/* Right Application Form */}
          <div className="lg:col-span-8">
            <div className="rounded-sm border border-[#DCE3EB] bg-white p-6 shadow-subtle sm:p-9">
              {submitted ? (
                <div className="rounded-sm border border-[#CBD8E6] bg-[#F2F6FA] p-7">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-navy-700" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0F233D]">
                        Application ready to send
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5663]">
                        Thank you, <strong>{form.fullName}</strong>. Your application for{" "}
                        <strong>{form.position}</strong> passed validation. Click below to send it
                        directly through your email client — and remember to attach your PDF/DOCX
                        resume!
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                            `Job Application: ${form.position} — ${form.fullName}`
                          )}&body=${encodeURIComponent(
                            `Full Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nLocation: ${form.city}\nPosition: ${form.position}\nExperience: ${form.experience}\nCurrent Company: ${form.currentCompany}\nLinkedIn/Portfolio: ${form.linkedin}\nResume Note: ${form.resumeFile || "(Please attach resume PDF/DOCX)"}\n\nCover Note:\n${form.coverNote}`
                          )}`}
                          className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#0F233D] px-5 text-sm font-semibold text-white hover:bg-navy-700"
                        >
                          <Mail className="h-4 w-4" />
                          Open Pre-Filled Email & Attach CV
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({
                              fullName: "",
                              email: "",
                              phone: "",
                              city: "",
                              position: "General / Spontaneous Application",
                              experience: "",
                              currentCompany: "",
                              linkedin: "",
                              resumeFile: "",
                              coverNote: "",
                              consent: false,
                            });
                          }}
                          className="inline-flex h-11 items-center rounded-sm border border-[#CFD8E2] bg-white px-4 text-sm font-medium text-[#0F233D] hover:bg-[#F8F9FB]"
                        >
                          Submit another application
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@email.com"
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Current City / Country
                      </label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="e.g. Pune, India"
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Position Applying For
                      </label>
                      <select
                        value={form.position}
                        onChange={(e) => setForm({ ...form, position: e.target.value })}
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      >
                        <option value="General / Spontaneous Application">
                          General / Spontaneous Application
                        </option>
                        {ROLE_TEMPLATES.map((r) => (
                          <option key={r.id} value={r.title}>
                            {r.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Total Experience
                      </label>
                      <input
                        type="text"
                        value={form.experience}
                        onChange={(e) => setForm({ ...form, experience: e.target.value })}
                        placeholder="e.g. 4 years / Fresher"
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        Current Company / Role
                      </label>
                      <input
                        type="text"
                        value={form.currentCompany}
                        onChange={(e) => setForm({ ...form, currentCompany: e.target.value })}
                        placeholder="Optional"
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                        LinkedIn / Portfolio URL
                      </label>
                      <input
                        type="url"
                        value={form.linkedin}
                        onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/..."
                        className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                      Resume / CV Reference (Optional)
                    </label>
                    <input
                      type="text"
                      value={form.resumeFile}
                      onChange={(e) => setForm({ ...form, resumeFile: e.target.value })}
                      placeholder="Paste Drive/portfolio link, or attach PDF/DOCX on the next email step"
                      className="h-11 w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] px-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#526071]">
                      Short Cover Note *
                    </label>
                    <textarea
                      rows={4}
                      value={form.coverNote}
                      onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                      placeholder="Tell us about your welding, robotics, CAD, controls or commissioning experience — and what you would like to build at Robomec."
                      className="w-full rounded-sm border border-[#D4DCE5] bg-[#FAFBFD] p-3.5 text-sm text-[#0F233D] outline-none focus:border-navy-700 focus:bg-white"
                    />
                    {errors.coverNote && (
                      <p className="mt-1 text-xs text-red-600">{errors.coverNote}</p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-[#526071]">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-0.5 h-4 w-4 rounded-sm border-[#CBD5E1] text-navy-900"
                      />
                      <span>
                        I agree that my application details may be used for recruitment review in
                        accordance with the{" "}
                        <a href="/privacy" className="font-semibold text-navy-700 underline">
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-xs text-red-600">{errors.consent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#0F233D] px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-700 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
