"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  Info,
  Mail,
  MapPin,
  Paperclip,
  Send,
  Upload,
  X,
} from "lucide-react";
import { COMPANY } from "@/data/site";
import { OPEN_POSITIONS, TALENT_DISCIPLINES, type JobOpening } from "@/data/careers";
import { useLocale } from "./LocaleContext";

const SECTION_LINKS = [
  { id: "opportunities", label: "Careers Opportunities", labelDe: "Karrierechancen" },
  { id: "open-positions", label: "Open Positions", labelDe: "Offene Stellen" },
  { id: "job-description", label: "Job Description", labelDe: "Stellenbeschreibung" },
  { id: "apply-online", label: "Apply Online", labelDe: "Online bewerben" },
];

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function CareersClient() {
  const { locale, t } = useLocale();
  const [activeId, setActiveId] = useState<string>(SECTION_LINKS[0].id);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(
    OPEN_POSITIONS.length > 0 ? OPEN_POSITIONS[0] : null
  );
  const navScrollRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Online Application Form State
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    position: "General / Future Opportunities",
    qualification: "",
    experience: "",
    message: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyToSend, setReadyToSend] = useState(false);

  // Smooth scroll-spy tracking for sticky sub-navigation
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

  // Auto-center active link inside horizontal sub-nav on smaller screens
  useEffect(() => {
    const activeEl = linkRefs.current[activeId];
    const container = navScrollRef.current;
    if (activeEl && container && container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [activeId]);

  const handleViewDetails = (job: JobOpening) => {
    setSelectedJob(job);
    const el = document.getElementById("job-description");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplyFor = (title: string) => {
    setForm((prev) => ({ ...prev, position: title }));
    setReadyToSend(false);
    const el = document.getElementById("apply-online");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Invalid file format. Please select a PDF, DOC, or DOCX file.",
      }));
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "File is too large. Please select a resume smaller than 5 MB.",
      }));
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.resume;
      return copy;
    });
    setResumeFile(file);
  };

  const clearResume = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = form.mobile.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      next.mobile = "Please enter a valid mobile number (8–15 digits).";
    }
    if (!form.position.trim()) {
      next.position = "Please select or specify a position.";
    }
    if (!form.qualification.trim()) {
      next.qualification = "Please enter your highest qualification.";
    }
    if (!form.experience.trim()) {
      next.experience = "Please enter your work experience (e.g., Fresher, 3 years).";
    }
    if (!resumeFile) {
      next.resume = "Please select your resume file (PDF, DOC, or DOCX).";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setReadyToSend(false);
      return;
    }
    // No backend server is configured on this static deployment.
    // Never show a fake "uploaded successfully" message — instead guide the user transparently.
    setReadyToSend(true);
  };

  const mailtoHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Career Application: ${form.position} — ${form.fullName}`
  )}&body=${encodeURIComponent(
    `Full Name: ${form.fullName}\nEmail: ${form.email}\nMobile Number: ${form.mobile}\nPosition Applying For: ${form.position}\nQualification: ${form.qualification}\nWork Experience: ${form.experience}\nSelected Resume File: ${resumeFile?.name ?? "Please attach"} (please attach manually before sending)\n\nAdditional Message:\n${form.message || "-"}`
  )}`;

  return (
    <div className="bg-[#F6F8FA] text-[#2D3B48]">
      {/* Sticky Sub-Navigation Bar with Subtle Blue/Teal Active Underline */}
      <nav
        aria-label="Careers page sections"
        className="sticky top-[76px] z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md"
      >
        <div
          ref={navScrollRef}
          className="container-corp flex items-center gap-1 overflow-x-auto sm:gap-3"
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
                    ? "text-[#163A63]"
                    : "text-[#64748B] hover:text-[#0D7A72]"
                }`}
              >
                {locale === "de" ? link.labelDe : link.label}
                {isActive && (
                  <motion.span
                    layoutId="careers-active-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-t-full bg-[#0D7A72]"
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>

      {/* A. CAREERS OPPORTUNITIES */}
      <section id="opportunities" className="scroll-mt-32 bg-white py-16 sm:py-24">
        <div className="container-corp grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF5F4] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0D7A72]">
              {t("Careers Opportunities", "Karrierechancen")}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-[#0F2744] sm:text-4xl">
              {t(
                "Join Engineers Building Turnkey Industrial Automation",
                "Werden Sie Teil unseres Engineering-Teams"
              )}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4E5D6C]">
              {t(
                "At Robomec Automation Private Limited, our team of around 35 engineers, robot programmers, welding specialists and fabricators designs, builds and commissions automated systems in Chakan, Pune for customers across Europe, the Middle East, South America and Asia.",
                "Bei Robomec Automation entwickeln, bauen und installieren rund 35 Ingenieure, Programmierer und Fachkräfte schlüsselfertige Anlagen für Kunden weltweit."
              )}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E5D6C]">
              {t(
                "Whether you are passionate about 3D CAD fixturing, six-axis robotics, PLC/HMI controls, SAW/MIG/TIG welding or global commissioning, we welcome thoughtful problem-solvers who take pride in practical engineering.",
                "Ob CAD-Konstruktion, Robotik, SPS/HMI-Steuerung, Schweißtechnik oder Inbetriebnahme: Wir freuen uns auf engagierte Fachkräfte."
              )}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { val: "~35", lbl: "Team Specialists" },
                { val: "500+", lbl: "Projects Delivered" },
                { val: "4", lbl: "Global Markets" },
              ].map((stat) => (
                <div
                  key={stat.lbl}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                >
                  <div className="font-display text-2xl font-bold text-[#163A63]">
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-xs text-[#64748B]">{stat.lbl}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#open-positions"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#163A63] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4983]"
              >
                View Open Positions
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#apply-online"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#0D7A72]/40 bg-[#EBF5F4] px-5 text-sm font-semibold text-[#0D7A72] transition-colors hover:border-[#0D7A72] hover:bg-[#DFF0EE]"
              >
                Apply Online
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-subtle">
              <img
                src="/images/robot-station-two-tone.jpg"
                alt="Robotic welding cell engineered by Robomec Automation"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white px-5 py-4 text-xs text-[#5B6877]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#163A63]">
                  <MapPin className="h-3.5 w-3.5 text-[#0D7A72]" />
                  Chakan, Pune, Maharashtra, India
                </span>
                <span>Robotics · SAW/MIG/TIG · Cutting · Handling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-32 border-y border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-24"
      >
        <div className="container-corp">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#EBF2F9] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1D4983]">
              {t("Open Positions", "Offene Stellen")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F2744] sm:text-4xl">
              {t("Available Job Vacancies", "Aktuelle Stellenangebote")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E5D6C]">
              {t(
                "Only verified, currently open vacancies are listed here. No placeholder or sample roles are published as live openings.",
                "Hier werden ausschließlich echte, aktuell offene Positionen veröffentlicht."
              )}
            </p>
          </div>

          {OPEN_POSITIONS.length === 0 ? (
            <div className="mt-10 rounded-xl border border-[#DCE5EE] bg-white p-8 shadow-subtle sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#EBF5F4] text-[#0D7A72]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0F2744] sm:text-2xl">
                    No active openings are advertised at the moment
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5D6C] sm:text-[15px]">
                    We keep this section ready for real job postings as hiring opens. If you have
                    experience in industrial automation, robotics, PLC/HMI controls, welding
                    processes or heavy fabrication, we still invite you to submit your resume
                    below for future opportunities.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <button
                    type="button"
                    onClick={() => handleApplyFor("General / Future Opportunities")}
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-[#0D7A72] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0A625B]"
                  >
                    Submit Your Profile
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {OPEN_POSITIONS.map((job) => (
                <article
                  key={job.id}
                  className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-subtle transition-all hover:border-[#1D4983]/40 hover:shadow-elevated"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EBF2F9] px-3 py-1 text-[11px] font-semibold text-[#1D4983]">
                      {job.department}
                    </span>
                    <span className="text-xs font-medium text-[#0D7A72]">
                      {job.employmentType}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F2744]">
                    {job.title}
                  </h3>
                  <div className="mt-3 space-y-1.5 text-xs text-[#5B6877]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#0D7A72]" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#0D7A72]" />
                      Experience: {job.experience}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2 border-t border-[#F1F5F9] pt-4">
                    <button
                      type="button"
                      onClick={() => handleViewDetails(job)}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-xs font-semibold text-[#163A63] hover:border-[#1D4983] hover:bg-white"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyFor(job.title)}
                      className="inline-flex h-10 items-center justify-center rounded-md bg-[#163A63] px-4 text-xs font-semibold text-white hover:bg-[#1D4983]"
                    >
                      Apply
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* C. JOB DESCRIPTION */}
      <section id="job-description" className="scroll-mt-32 bg-white py-16 sm:py-24">
        <div className="container-corp">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#EBF5F4] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0D7A72]">
              {t("Job Description", "Stellenbeschreibung")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F2744] sm:text-4xl">
              {selectedJob
                ? selectedJob.title
                : t("Skills & Disciplines We Value", "Gefragte Fachbereiche & Kenntnisse")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E5D6C]">
              {selectedJob
                ? selectedJob.summary
                : t(
                    "When a live vacancy is published in src/data/careers.ts, its full job description (responsibilities, qualifications, technical skills and experience) appears here. Meanwhile, explore the core engineering disciplines across Robomec.",
                    "Sobald offene Stellen hinterlegt sind, erscheinen hier Aufgaben, Qualifikationen und Fachkenntnisse."
                  )}
            </p>
          </div>

          {selectedJob ? (
            <div className="mt-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
                <div className="flex flex-wrap gap-4 text-xs text-[#4E5D6C]">
                  <span className="font-semibold text-[#163A63]">{selectedJob.department}</span>
                  <span>{selectedJob.location}</span>
                  <span>{selectedJob.employmentType}</span>
                  <span>Experience: {selectedJob.experience}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleApplyFor(selectedJob.title)}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-[#0D7A72] px-5 text-xs font-semibold text-white hover:bg-[#0A625B]"
                >
                  Apply for This Position
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-7 grid gap-6 md:grid-cols-3">
                <div className="rounded-lg border border-[#E2E8F0] bg-white p-5">
                  <h3 className="font-display text-sm font-bold text-[#0F2744]">
                    Responsibilities
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4E5D6C] sm:text-[13px]">
                    {selectedJob.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7A72]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[#E2E8F0] bg-white p-5">
                  <h3 className="font-display text-sm font-bold text-[#0F2744]">
                    Required Qualifications
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4E5D6C] sm:text-[13px]">
                    {selectedJob.qualifications.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4983]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[#E2E8F0] bg-white p-5">
                  <h3 className="font-display text-sm font-bold text-[#0F2744]">
                    Technical Skills
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedJob.technicalSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#DCE5EE] bg-[#F4F7FA] px-2.5 py-1 text-xs font-medium text-[#163A63]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {TALENT_DISCIPLINES.map((disc) => (
                <div
                  key={disc.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#BFD0E0]"
                >
                  <span className="rounded-full bg-[#EBF2F9] px-3 py-1 text-[11px] font-semibold text-[#1D4983]">
                    {disc.department}
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-bold text-[#0F2744]">
                    {disc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5D6C]">
                    {disc.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {disc.typicalSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#DCE5EE] bg-white px-2.5 py-1 text-xs font-medium text-[#0D7A72]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* D. APPLY ONLINE */}
      <section
        id="apply-online"
        className="scroll-mt-32 border-t border-[#E2E8F0] bg-[#F4F7FA] py-16 sm:py-24"
      >
        <div className="container-corp grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sidebar Info */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center rounded-full bg-[#EBF2F9] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1D4983]">
              {t("Apply Online", "Online bewerben")}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#0F2744]">
              {t("Submit Your Application", "Bewerbung einreichen")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4E5D6C]">
              Fill in your details and select your resume (PDF, DOC, or DOCX — up to 5 MB). We
              validate all fields before preparing your email submission.
            </p>

            <div className="mt-6 rounded-xl border border-[#CBE4E1] bg-[#EBF5F4] p-5 text-xs leading-relaxed text-[#25514D]">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7A72]" />
                <p>
                  <strong className="font-semibold">Honest Notice:</strong> Direct online server
                  upload is not yet connected on this static website. After validation, click the
                  button to open a pre-filled email to{" "}
                  <a href={`mailto:${COMPANY.email}`} className="font-semibold underline">
                    {COMPANY.email}
                  </a>{" "}
                  and attach your selected resume file before sending.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Direct Recruitment Contact
              </div>
              <a
                href={`mailto:${COMPANY.email}?subject=Career%20Application%20%E2%80%94%20Robomec%20Automation`}
                className="mt-2.5 inline-flex items-center gap-2 text-sm font-semibold text-[#163A63] hover:text-[#0D7A72]"
              >
                <Mail className="h-4 w-4 text-[#0D7A72]" />
                {COMPANY.email}
              </a>
              <p className="mt-2 text-xs text-[#64748B]">
                {COMPANY.hq.addressLine1}, {COMPANY.hq.addressLine2}
              </p>
            </div>
          </div>

          {/* Application Form Card */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-[#DCE4EC] bg-white p-6 shadow-subtle sm:p-9">
              {readyToSend && (
                <div className="mb-6 rounded-lg border border-[#B8D4EA] bg-[#EEF5FB] p-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4983]" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0F2744]">
                        Application validated — backend upload not yet configured
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3E5063]">
                        Your details have <strong>not</strong> been stored on a server because no
                        backend API is configured yet. To deliver your application right now,
                        click below to open a pre-filled email and manually attach{" "}
                        <strong>{resumeFile?.name}</strong> before pressing Send.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#163A63] px-4 text-xs font-semibold text-white hover:bg-[#1D4983]"
                        >
                          <Mail className="h-4 w-4" />
                          Open Pre-Filled Email to {COMPANY.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => setReadyToSend(false)}
                          className="inline-flex h-10 items-center rounded-md border border-[#CBD5E1] bg-white px-4 text-xs font-medium text-[#334155] hover:bg-[#F8FAFC]"
                        >
                          Edit Form
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Full Name <span className="text-[#0D7A72]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="h-11 w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] px-3.5 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Email Address <span className="text-[#0D7A72]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="h-11 w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] px-3.5 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mobile"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Mobile Number <span className="text-[#0D7A72]">*</span>
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="h-11 w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] px-3.5 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="position"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Position Applying For <span className="text-[#0D7A72]">*</span>
                    </label>
                    <select
                      id="position"
                      value={form.position}
                      onChange={(e) => setForm({ ...form, position: e.target.value })}
                      className="h-11 w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] px-3 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                    >
                      <option value="General / Future Opportunities">
                        General / Future Opportunities
                      </option>
                      {OPEN_POSITIONS.map((job) => (
                        <option key={job.id} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                      {TALENT_DISCIPLINES.map((disc) => (
                        <option key={disc.id} value={`Talent Pool — ${disc.title}`}>
                          Talent Pool — {disc.title}
                        </option>
                      ))}
                    </select>
                    {errors.position && (
                      <p className="mt-1 text-xs text-red-600">{errors.position}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="qualification"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Qualification <span className="text-[#0D7A72]">*</span>
                    </label>
                    <input
                      id="qualification"
                      type="text"
                      value={form.qualification}
                      onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                      placeholder="e.g. B.E. Mechanical / Diploma / ITI"
                      className="h-11 w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] px-3.5 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                    />
                    {errors.qualification && (
                      <p className="mt-1 text-xs text-red-600">{errors.qualification}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="experience"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Work Experience <span className="text-[#0D7A72]">*</span>
                    </label>
                    <input
                      id="experience"
                      type="text"
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                      placeholder="e.g. Fresher / 3 years in welding automation"
                      className="h-11 w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] px-3.5 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                    />
                    {errors.experience && (
                      <p className="mt-1 text-xs text-red-600">{errors.experience}</p>
                    )}
                  </div>
                </div>

                {/* Upload Resume (PDF/DOC/DOCX) */}
                <div>
                  <label
                    htmlFor="resume"
                    className="mb-1.5 block text-xs font-semibold text-[#334155]"
                  >
                    Upload Resume (PDF / DOC / DOCX, max 5 MB){" "}
                    <span className="text-[#0D7A72]">*</span>
                  </label>
                  <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-dashed border-[#B8C7D6] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#EBF5F4] text-[#0D7A72]">
                        {resumeFile ? (
                          <Paperclip className="h-4 w-4" />
                        ) : (
                          <Upload className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        {resumeFile ? (
                          <>
                            <p className="truncate text-sm font-semibold text-[#0F2744]">
                              {resumeFile.name}
                            </p>
                            <p className="text-xs text-[#64748B]">
                              {(resumeFile.size / 1024).toFixed(0)} KB · Ready to attach to email
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="text-sm font-medium text-[#334155]">
                              Choose your resume file
                            </p>
                            <p className="text-xs text-[#64748B]">
                              Accepted formats: .pdf, .doc, .docx (max 5 MB)
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        ref={fileInputRef}
                        id="resume"
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      <label
                        htmlFor="resume"
                        className="cursor-pointer rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#163A63] transition-colors hover:border-[#1D4983] hover:bg-[#F1F5F9]"
                      >
                        {resumeFile ? "Change File" : "Browse File"}
                      </label>
                      {resumeFile && (
                        <button
                          type="button"
                          onClick={clearResume}
                          aria-label="Remove resume file"
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] text-[#64748B] hover:bg-white hover:text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  {errors.resume && (
                    <p className="mt-1 text-xs text-red-600">{errors.resume}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold text-[#334155]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share a brief note about your skills, projects, or what you would like to build at Robomec."
                    className="w-full rounded-md border border-[#D4DCE5] bg-[#F8FAFC] p-3.5 text-sm text-[#0F2744] outline-none transition-colors focus:border-[#1D4983] focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#163A63] px-7 text-sm font-semibold text-white shadow-subtle transition-colors hover:bg-[#1D4983]"
                  >
                    <Send className="h-4 w-4" />
                    Submit Application
                  </button>
                  <p className="text-xs text-[#64748B]">
                    Fields marked with <span className="text-[#0D7A72]">*</span> are required.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
