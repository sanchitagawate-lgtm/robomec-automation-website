export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  technicalSkills: string[];
}

/**
 * REAL JOB VACANCIES ONLY
 * ----------------------
 * Intentionally left empty because Robomec Automation currently lists
 * no publicly advertised vacancies. Add verified openings here and they
 * will automatically appear as cards in "Open Positions", populate the
 * "Job Description" detail viewer, and appear in the "Position Applying For"
 * dropdown inside the Apply Online form.
 *
 * Example structure:
 * {
 *   id: "role-id",
 *   title: "Exact Job Title",
 *   department: "Engineering",
 *   location: "Chakan, Pune, India",
 *   experience: "2–5 years",
 *   employmentType: "Full-time",
 *   summary: "Short overview of the role.",
 *   responsibilities: ["Responsibility 1", "Responsibility 2"],
 *   qualifications: ["Qualification 1", "Qualification 2"],
 *   technicalSkills: ["Skill 1", "Skill 2"],
 * }
 */
export const OPEN_POSITIONS: JobOpening[] = [];

export const TALENT_DISCIPLINES = [
  {
    id: "mechanical",
    department: "Mechanical Engineering",
    title: "Mechanical Design & Fixturing",
    description:
      "Engineers experienced in custom weld fixtures, manipulators, positioners, rotators and heavy special-purpose machinery.",
    typicalSkills: ["3D CAD & Drafting", "Fixture & Tooling Design", "GD&T", "Heavy Fabrication"],
  },
  {
    id: "robotics",
    department: "Controls & Robotics",
    title: "Robotics, PLC & Automation Controls",
    description:
      "Specialists in six-axis industrial robots, synchronized servo motion, PLC/HMI automation and CE-certified control panels.",
    typicalSkills: ["PLC & HMI", "Six-Axis Robotics", "Servo Motion", "Electrical Panels"],
  },
  {
    id: "welding",
    department: "Welding & Process",
    title: "Welding Processes & Prototyping",
    description:
      "Professionals skilled in MIG/MAG, TIG, submerged arc (SAW), overlay cladding, proof-of-concept weld trials and operator training.",
    typicalSkills: ["MIG/MAG & TIG", "Submerged Arc (SAW)", "Weld Overlay", "Parameter Trials"],
  },
  {
    id: "service",
    department: "Installation & Service",
    title: "Commissioning & Global Field Support",
    description:
      "Hands-on technicians and engineers who install, commission, troubleshoot and support automated machines at customer plants worldwide.",
    typicalSkills: ["Site Commissioning", "Diagnostics", "Remote Support", "Operator Training"],
  },
];
