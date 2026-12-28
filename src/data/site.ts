export type Locale = "en" | "de";

export interface MachineItem {
  title: string;
  description: string;
  images: { src: string; alt: string; caption?: string }[];
}

export interface ProductRange {
  slug: string;
  code: string;
  title: string;
  titleDe: string;
  shortTitle: string;
  shortTitleDe: string;
  category: "Welding" | "Cutting" | "Handling" | "Wind Energy";
  categoryDe: string;
  tagline: string;
  taglineDe: string;
  summary: string[];
  summaryDe: string[];
  heroImage: string;
  heroAlt: string;
  coverage: string[];
  coverageDe: string[];
  specs: { label: string; value: string }[];
  machines: MachineItem[];
  videos?: { id: string; title: string; thumb: string; url: string }[];
  faqs: { q: string; a: string }[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  titleDe: string;
  workpiece: string;
  description: string;
  descriptionDe: string;
  image: string;
  relatedProductSlug: string;
  applications: string[];
}

export interface VideoShowcase {
  id: string;
  title: string;
  titleDe: string;
  category: string;
  thumb: string;
  youtubeUrl: string;
  embedId: string;
}

export const COMPANY = {
  legalName: "Robomec Automation Private Limited",
  shortName: "Robomec Automation",
  acronym: "RAPL",
  founded: "2021",
  teamSize: "About 35 people",
  email: "info@robomecautomation.com",
  phonePlaceholder: "[Add Phone Number — e.g., +91 XX XXXX XXXX]",
  website: "https://www.robomecautomation.com",
  hq: {
    city: "Pune, India",
    role: "Headquarters & Manufacturing Factory",
    addressLine1: "B133, Opp Sukrut Company, Near Bharat Petroleum Pump",
    addressLine2: "Bhambholi, Chakan, Pune 410501, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Robomec+Automation+Private+Limited+Bhambholi+Chakan+Pune+410501",
  },
  offices: [
    {
      country: "India",
      city: "Pune (Chakan)",
      role: "Headquarters & Factory",
      roleDe: "Hauptsitz & Werk",
      address:
        "Robomec Automation Private Limited, B133, Opp Sukrut Company, Near Bharat Petroleum Pump, Bhambholi, Chakan, Pune 410501, India",
      details: "Design, prototyping, fabrication, assembly, FAT and global dispatch.",
      coordinates: { x: 67, y: 54 },
    },
    {
      country: "Germany",
      city: "Germany",
      role: "European Office",
      roleDe: "Europäisches Büro",
      address: "[Editable Placeholder: Insert German Office Street & City]",
      details: "Customer support, proposals and project coordination across Europe.",
      coordinates: { x: 50, y: 31 },
    },
    {
      country: "Georgia",
      city: "Tbilisi",
      role: "Regional Office",
      roleDe: "Regionalbüro",
      address: "[Editable Placeholder: Insert Tbilisi Office Street & Building]",
      details: "Regional sales and project coordination for Caucasus & neighboring markets.",
      coordinates: { x: 58, y: 36 },
    },
  ],
  socials: {
    linkedin: "https://www.linkedin.com/company/robomec-automation",
    youtube: "https://www.youtube.com/@RobomecAutomation",
    facebook: "https://www.facebook.com/robomecautomation",
  },
  ceStatement:
    "Several Robomec systems already carry Conformité Européenne (CE) marking; the remaining systems are not yet certified but the path is confirmed, and the full range is built exclusively from CE-certified components.",
  ceStatementDe:
    "Mehrere Robomec-Systeme tragen bereits die CE-Kennzeichnung (Conformité Européenne); für die übrigen Systeme ist der Weg bestätigt, und das gesamte Programm wird ausschließlich aus CE-zertifizierten Komponenten gefertigt.",
  stats: [
    { value: "500+", label: "Projects Executed", labelDe: "Ausgeführte Projekte", note: "Turnkey systems delivered" },
    { value: "1,000+", label: "Installations Worldwide", labelDe: "Installationen weltweit", note: "Europe, Middle East, South America & Asia" },
    { value: "~35", label: "Team Specialists", labelDe: "Spezialisten im Team", note: "Engineering, fabrication & commissioning" },
    { value: "2021", label: "Founded in Pune", labelDe: "Gegründet in Pune", note: "Single-source Indian OEM" },
  ],
  markets: ["Europe", "Middle East", "South America", "Asia"],
};

export const PRODUCT_RANGES: ProductRange[] = [
  {
    slug: "robotic-welding-systems",
    code: "01",
    title: "Robotic Welding Systems",
    titleDe: "Roboter-Schweißsysteme",
    shortTitle: "Robotic Welding",
    shortTitleDe: "Roboterschweißen",
    category: "Welding",
    categoryDe: "Schweißen",
    tagline: "Six-axis robotic welding cells for precision, repeatability and throughput.",
    taglineDe: "Sechsachs-Roboterschweißzellen für Präzision, Wiederholgenauigkeit und Durchsatz.",
    summary: [
      "Robomec's robotic welding systems are six-axis robotic cells that combine industrial robots with purpose-built fixtures, tracks and positioners. They deliver consistent, high-quality welds at production speed.",
      "Every cell is engineered around your parts, from single-station cells for small fabrications to multi-station lines with servo-driven positioners for heavy weldments.",
    ],
    summaryDe: [
      "Die Roboterschweißsysteme von Robomec sind Sechsachs-Roboterzellen, die Industrieroboter mit maßgeschneiderten Vorrichtungen, Verfahrachsen und Positionierern kombinieren.",
      "Jede Zelle wird exakt um Ihre Bauteile herum konstruiert – von Einzelplatz-Zellen für kleinere Baugruppen bis zu Mehrstationslinien mit servogetriebenen Positionierern für schwere Schweißkonstruktionen.",
    ],
    heroImage: "/images/robot-station-two-tone.jpg",
    heroAlt: "Six-axis robotic welding station with dual-station fixture layout",
    coverage: [
      "Six-axis robotic MIG/MAG and TIG welding cells",
      "Custom fixtures and tooling designed around your parts",
      "Robot tracks and gantries for a longer working range",
      "Integrated servo positioners for coordinated motion",
      "Offline programming and weld-parameter documentation",
    ],
    coverageDe: [
      "Sechsachs-Roboter-MIG/MAG- und WIG-Schweißzellen",
      "Kundenspezifische Vorrichtungen und Werkzeuge für Ihre Bauteile",
      "Verfahrachsen und Portale für erweiterte Arbeitsbereiche",
      "Integrierte Servopositionierer für koordinierte Bewegungen",
      "Offline-Programmierung und Schweißparameter-Dokumentation",
    ],
    specs: [
      { label: "Welding Processes", value: "MIG/MAG, TIG" },
      { label: "Configuration", value: "Single-station, multi-station & track/gantry" },
      { label: "Motion Integration", value: "Integrated servo positioners" },
      { label: "Component Standard", value: "CE-certified components" },
    ],
    machines: [
      {
        title: "Robotic Welding Cells",
        description: "Complete six-axis robotic cells engineered for precise, repeatable and efficient production welding.",
        images: [
          { src: "/images/robot-station-two-tone.jpg", alt: "Robotic welding station", caption: "Multi-axis robotic cell configuration" },
          { src: "/images/robot-table-neutral.jpg", alt: "Robotic welding cell with indexing table", caption: "Compact fixture table workstation" },
          { src: "/images/robot-package-neutral.jpg", alt: "Robotic welding package", caption: "Integrated robot arm and power source package" },
        ],
      },
      {
        title: "Fixtures, Tracks & Positioners",
        description: "Custom fixtures, linear robot tracks and servo/hydraulic positioners that hold your parts and extend the robot's reach.",
        images: [
          { src: "/images/tracked-positioner-1600.jpg", alt: "Tracked welding positioner", caption: "Rail-mounted welding positioner" },
          { src: "/images/robot-linear-track.jpg", alt: "Robot linear track", caption: "Linear track for extended welding envelope" },
          { src: "/images/hydraulic-positioner.jpg", alt: "Hydraulic welding positioner", caption: "Heavy-duty hydraulic positioner" },
          { src: "/images/spool-positioner.jpg", alt: "Spool welding positioner", caption: "Spool welding positioner configuration" },
        ],
      },
    ],
    videos: [
      { id: "v1", title: "Robotic welding solution", thumb: "/images/yt-robotic-welding.jpg", url: "https://www.youtube.com/watch?v=UZ-Q3CAAH3Q" },
      { id: "v2", title: "Robotic automation: welding", thumb: "/images/yt-robotic-auto.jpg", url: "https://www.youtube.com/watch?v=3MboIM0C-p8" },
      { id: "v3", title: "Robotic welding of a fixtured part", thumb: "/images/yt-fixtured-part.jpg", url: "https://www.youtube.com/watch?v=h6cap_mLIWQ" },
      { id: "v4", title: "Robotic welding system", thumb: "/images/yt-robotic-system.jpg", url: "https://www.youtube.com/watch?v=ghA8yMt3DOw" },
      { id: "v5", title: "Pipe welding", thumb: "/images/yt-pipe-welding.jpg", url: "https://www.youtube.com/watch?v=CFguDl9uYUc" },
    ],
    faqs: [
      {
        q: "What does a Robomec robotic welding cell include?",
        a: "Six-axis industrial robots combined with purpose-built fixtures, tracks and positioners. Cells range from a single station for small fabrications to multi-station lines with servo-driven positioners for heavy weldments.",
      },
      {
        q: "Which welding processes can the cells run?",
        a: "MIG/MAG and TIG.",
      },
      {
        q: "Can a cell be built for our own parts?",
        a: "Yes. Every cell is engineered around the customer's parts, with fixtures and tooling designed for them.",
      },
      {
        q: "Who installs the cell and trains our operators?",
        a: "Robomec's own team. We install and commission the cell at your site, train your operators and support you after handover.",
      },
    ],
  },
  {
    slug: "saw-mig-tig-automation-systems",
    code: "02",
    title: "SAW/MIG/TIG Automation Systems",
    titleDe: "UP/MIG/WIG-Automationssysteme",
    shortTitle: "SAW / MIG / TIG Automation",
    shortTitleDe: "UP / MIG / WIG-Automation",
    category: "Welding",
    categoryDe: "Schweißen",
    tagline: "Girth welders, seamers, cladding and pipe-welding systems for continuous, code-quality seams.",
    taglineDe: "Rundnaht-, Längsnaht-, Auftragschweiß- und Rohrschweißsysteme für reproduzierbare Nähte.",
    summary: [
      "Robomec's SAW/MIG/TIG automation systems are mechanized welding systems for circumferential, longitudinal and overlay (cladding) welds on tanks, vessels, pipes and valves.",
      "From automatic girth welders for storage tanks to internal and external pipe-cladding systems, each machine is built for continuous duty and repeatable, code-quality seams.",
    ],
    summaryDe: [
      "Mechanisierte Schweißsysteme für Rundnähte, Längsnähte und Auftragschweißen (Cladding) an Behältern, Tanks, Rohren und Armaturen.",
      "Vom automatischen Rundnahtschweißer für Lagertanks bis zur Innen- und Außenrohrplattierung – ausgelegt für Dauerbetrieb und reproduzierbare Nahtqualität.",
    ],
    heroImage: "/images/saw-system.jpg",
    heroAlt: "Submerged arc welding automation system",
    coverage: [
      "Automatic girth welders for tank circumferential seams",
      "Longitudinal weld seamers for sheet and shell sections",
      "Valve and pipe cladding (weld overlay) systems",
      "Orbital and spiral pipe welding systems",
      "Welding columns and booms for large weldments",
    ],
    coverageDe: [
      "Automatische Rundnahtschweißer für Lagertanks",
      "Längsnahtschweißanlagen für Blech- und Mantelschüsse",
      "Armaturen- und Rohr-Auftragschweißanlagen (Cladding)",
      "Orbital- und Spiralrohrschweißsysteme",
      "Schweißmasten und Ausleger für Großbauteile",
    ],
    specs: [
      { label: "Welding Processes", value: "SAW, MIG/MAG, TIG, overlay cladding" },
      { label: "Seam Types", value: "Circumferential, longitudinal, spiral, overlay" },
      { label: "Duty Rating", value: "Built for continuous industrial duty" },
      { label: "Component Standard", value: "CE-certified components" },
    ],
    machines: [
      {
        title: "SAW Tractor & Submerged Arc Welding",
        description: "Mechanized submerged arc tractors and heavy-duty continuous welding systems for thick plates, shells and vessels.",
        images: [
          { src: "/images/saw-system.jpg", alt: "Submerged arc welding system", caption: "Submerged arc welding station" },
          { src: "/images/saw-tractor-1.jpg", alt: "SAW tractor welding unit", caption: "SAW tractor welding carriage" },
          { src: "/images/saw-tractor-2.jpg", alt: "SAW tractor welding close-up", caption: "Heavy-plate seam welding tractor" },
        ],
      },
      {
        title: "Cladding, Rebuilding & Pipe Welding",
        description: "Girth welders, longitudinal seamers, valve and pipe cladding systems, orbital pipe welding and automated roll rebuilding.",
        images: [
          { src: "/images/roll-rebuilding-gray.jpg", alt: "Automated roll rebuilding machine", caption: "Automated overlay roll rebuilding machine" },
        ],
      },
    ],
    videos: [
      { id: "v6", title: "Spiral pipe-welding system", thumb: "/images/yt-spiral-pipe.jpg", url: "https://www.youtube.com/watch?v=AHNFbBnfhxc" },
    ],
    faqs: [
      {
        q: "Which seams can the machines weld?",
        a: "Circumferential, longitudinal, spiral and overlay (cladding) seams on tanks, vessels, pipes and valves.",
      },
      {
        q: "Which welding processes are available?",
        a: "Submerged arc (SAW), MIG/MAG and TIG, plus overlay cladding.",
      },
      {
        q: "Do you build automatic girth welders for storage tanks?",
        a: "Yes. Automatic girth welders for the circumferential seams of storage tanks are part of the range, together with longitudinal seamers, pipe cladding and welding columns and booms.",
      },
      {
        q: "Are the machines built for continuous duty?",
        a: "Yes. Each machine is built for continuous duty and for repeatable seams.",
      },
    ],
  },
  {
    slug: "ih-beam-welding-systems",
    code: "03",
    title: "I/H Beam Welding Systems",
    titleDe: "I/H-Träger-Schweißsysteme",
    shortTitle: "I/H Beam Welding",
    shortTitleDe: "I/H-Träger-Schweißen",
    category: "Welding",
    categoryDe: "Schweißen",
    tagline: "Welding systems for fabricating I and H beams from plate.",
    taglineDe: "Schweißsysteme für die Fertigung von I- und H-Trägern aus Blech.",
    summary: [
      "Robomec's I/H beam welding systems are built for fabricators who produce welded I and H beams from plate, joining the web and the flanges along the length of the beam.",
      "Each system is engineered around your beam sizes and volumes, and installed and commissioned at your site by Robomec's own team.",
    ],
    summaryDe: [
      "Konzipiert für Stahlbauer, die geschweißte I- und H-Träger aus Blech herstellen und Steg sowie Flansche über die gesamte Trägerlänge verbinden.",
      "Jede Anlage wird für Ihre Trägerabmessungen und Produktionsmengen ausgelegt und von unserem Team vor Ort installiert und in Betrieb genommen.",
    ],
    heroImage: "/images/beam-welding-station.jpg",
    heroAlt: "I/H beam welding station illustration",
    coverage: [
      "Web-to-flange welding of fabricated I and H beams",
      "Systems engineered around your beam sizes and production volumes",
      "Integration with Robomec positioners and handling equipment for complete turnkey lines",
    ],
    coverageDe: [
      "Steg-Flansch-Schweißen von I- und H-Trägern",
      "Auslegung nach Trägergrößen und Produktionsvolumen",
      "Integration mit Robomec-Positionierern und Handhabungstechnik",
    ],
    specs: [
      { label: "Application", value: "Fabricated I and H beams from plate" },
      { label: "Joint Type", value: "Longitudinal web-to-flange welding" },
      { label: "Integration", value: "Turnkey line with handling equipment" },
      { label: "Component Standard", value: "CE-certified components" },
    ],
    machines: [
      {
        title: "I/H Beam Welding Machines",
        description: "Dedicated beam welding stations with precision guides for joining vertical webs and flanges cleanly along full beam lengths.",
        images: [
          { src: "/images/beam-welding-station.jpg", alt: "Beam welding station", caption: "Complete I/H beam welding station layout" },
          { src: "/images/beam-station-guides.jpg", alt: "Beam station guide rolls", caption: "Precision alignment guide assembly" },
          { src: "/images/beam-vertical-web.jpg", alt: "Vertical web side view", caption: "Vertical web-to-flange welding arrangement" },
        ],
      },
    ],
    faqs: [
      {
        q: "What does the I/H beam welding range cover?",
        a: "Systems for welding fabricated I and H beams, joining the web and the flanges. Each is engineered around the customer's beam sizes and volumes.",
      },
      {
        q: "Can a system be built for our beam sizes?",
        a: "Yes. Send us the beam dimensions, the plate thicknesses and the volumes you plan to run, and we engineer the system around them.",
      },
    ],
  },
  {
    slug: "saw-offline-lsaw-pipe-welding-system",
    code: "04",
    title: "SAW Offline / LSAW Pipe Welding System",
    titleDe: "UP-Offline / LSAW-Rohrschweißsystem",
    shortTitle: "SAW Offline / LSAW Pipe",
    shortTitleDe: "UP-Offline / LSAW-Rohr",
    category: "Welding",
    categoryDe: "Schweißen",
    tagline: "Submerged arc welding systems for the longitudinal seams of LSAW pipe.",
    taglineDe: "Unterpulverschweißanlagen für die Längsnähte von LSAW-Rohren.",
    summary: [
      "Robomec's SAW offline/LSAW pipe welding systems use submerged arc welding (SAW) to weld the longitudinal seams of LSAW (longitudinal submerged arc welded) pipe, offline, at a station separate from the pipe forming line.",
      "Each system is engineered around your pipe diameters, lengths and wall thicknesses, and installed and commissioned at your site by Robomec's own team.",
    ],
    summaryDe: [
      "Unterpulverschweißanlagen (UP) für das Offline-Schweißen der Längsnähte von LSAW-Rohren außerhalb der Umformlinie.",
      "Maßgeschneidert nach Rohrdurchmesser, Länge und Wandstärke – inklusive Montage und Inbetriebnahme durch Robomec.",
    ],
    heroImage: "/images/lsaw-station.jpg",
    heroAlt: "Offline submerged arc welding station for heavy pipe",
    coverage: [
      "Submerged arc welding (SAW) of longitudinal pipe seams",
      "Offline welding stations, separate from the pipe forming line",
      "Systems engineered around your pipe diameters, lengths and wall thicknesses",
    ],
    coverageDe: [
      "Unterpulverschweißen (UP) von Rohrlängsnähten",
      "Offline-Schweißstationen getrennt von der Rohrformlinie",
      "Auslegung nach Rohrdurchmesser, Länge und Wandstärke",
    ],
    specs: [
      { label: "Welding Process", value: "Submerged arc (SAW)" },
      { label: "Seam Type", value: "Longitudinal (plus offline HSAW)" },
      { label: "Station Layout", value: "Offline, separate from forming line" },
      { label: "Component Standard", value: "CE-certified components" },
    ],
    machines: [
      {
        title: "Offline Spiral & Longitudinal Pipe Welding (HSAW / LSAW)",
        description: "Heavy-duty offline stations with long-reach welding booms and service lines completing submerged arc welds after forming.",
        images: [
          { src: "/images/lsaw-station.jpg", alt: "Offline pipe welding station", caption: "Overview of the offline submerged arc welding station" },
          { src: "/images/lsaw-head-on.jpg", alt: "Head-on view of pipe welding station", caption: "Head-on view of pipe and welding tooling" },
          { src: "/images/lsaw-opposite.jpg", alt: "Opposite end view of station", caption: "View looking along the welding boom" },
          { src: "/images/lsaw-boom-tooling.jpg", alt: "Welding boom tooling", caption: "Welding head and service lines on the boom" },
        ],
      },
      {
        title: "Nozzle Welding, Roll Cladding & Manipulators",
        description: "Equipment for nozzle-to-shell joints, roll cladding stations, automated roll rebuilding and rail-mounted column-and-boom manipulators.",
        images: [
          { src: "/images/nozzle-welding.jpg", alt: "Nozzle welding head and shell", caption: "Welding head positioned at a nozzle-to-shell joint" },
          { src: "/images/roll-cladding-station.jpg", alt: "Roll cladding station", caption: "Roll cladding station between chucks" },
          { src: "/images/roll-cladding-head.jpg", alt: "Roll cladding head and wire reel", caption: "Close-up of cladding head and wire reel" },
          { src: "/images/cylindrical-fixture.jpg", alt: "Cylindrical workpiece fixture", caption: "End-on view of workpiece support fixture" },
          { src: "/images/roll-rebuilding.jpg", alt: "Automated roll rebuilding", caption: "Automated roll rebuilding machine" },
          { src: "/images/column-and-boom.jpg", alt: "Column and boom manipulator", caption: "Rail-mounted column-and-boom welding manipulator" },
        ],
      },
    ],
    faqs: [
      {
        q: "What does the SAW offline/LSAW pipe welding system do?",
        a: "It welds the longitudinal seams of LSAW pipe with submerged arc welding, offline, at a station separate from the pipe forming line.",
      },
      {
        q: "Can a system be built for our pipe sizes?",
        a: "Yes. Send us your pipe diameters, wall thicknesses and lengths, and the volumes you plan to run, and we engineer the system around them.",
      },
    ],
  },
  {
    slug: "wind-tower-door-fabrication-system",
    code: "05",
    title: "Wind Tower Door Fabrication System",
    titleDe: "Windturm-Tür-Fertigungssystem",
    shortTitle: "Wind Tower Door Systems",
    shortTitleDe: "Windturm-Türen",
    category: "Wind Energy",
    categoryDe: "Windenergie",
    tagline: "Fabrication systems for the doors of onshore and offshore wind turbine towers.",
    taglineDe: "Fertigungssysteme für Türen von Onshore- und Offshore-Windkrafttürmen.",
    summary: [
      "Robomec's wind tower door fabrication systems are built for manufacturers of wind turbine towers, covering the complete fabrication of the tower access door.",
      "Each system is engineered around your door design and production volumes, and installed and commissioned at your site by Robomec's own team.",
    ],
    summaryDe: [
      "Speziell für Hersteller von Windkrafttürmen entwickelt – für die vollständige Fertigung von Turmzugangstüren.",
      "Ausgelegt nach Ihrem Türdesign und Produktionsvolumen, inklusive weltweiter Installation durch unser Team.",
    ],
    heroImage: "/images/wind-tower-overview.jpg",
    heroAlt: "Wind tower door fabrication system rendering",
    coverage: [
      "Fabrication of onshore and offshore wind turbine tower doors",
      "Systems engineered around your door design and production volumes",
      "Integration with Robomec welding and handling equipment for complete turnkey lines",
    ],
    coverageDe: [
      "Fertigung von Onshore- und Offshore-Windturmzugangstüren",
      "Auslegung nach Türkonstruktion und Stückzahlen",
      "Integration mit Robomec-Schweiß- und Handhabungstechnik",
    ],
    specs: [
      { label: "Industry Sector", value: "Onshore & offshore wind towers" },
      { label: "Application", value: "Access door & frame fabrication" },
      { label: "Delivery Scope", value: "Turnkey engineered to drawings" },
      { label: "Component Standard", value: "CE-certified components" },
    ],
    machines: [
      {
        title: "Wind Tower Door Fabrication System",
        description: "Engineered station for automated welding and assembly of wind turbine tower doors and curved access-door frames.",
        images: [
          { src: "/images/wind-tower-overview.jpg", alt: "Wind tower door fabrication system overview", caption: "Wind tower door fabrication system — product overview" },
          { src: "/images/wind-tower-detail.jpg", alt: "Welding head and access-door frame", caption: "Welding head and access-door frame detail" },
        ],
      },
    ],
    faqs: [
      {
        q: "What does the wind tower door fabrication system cover?",
        a: "The fabrication of the doors of wind turbine towers. Each system is engineered around the customer's door design and volumes.",
      },
      {
        q: "Can a system be built for our door design?",
        a: "Yes. Send us your door drawings, the materials and thicknesses, and the volumes you plan to run, and we engineer the system around them.",
      },
    ],
  },
  {
    slug: "thermal-cutting-systems",
    code: "06",
    title: "Thermal Cutting Systems",
    titleDe: "Thermische Schneidanlagen",
    shortTitle: "Thermal Cutting",
    shortTitleDe: "Thermisches Schneiden",
    category: "Cutting",
    categoryDe: "Schneiden",
    tagline: "High-performance plasma and oxy-fuel cutting for plates, pipes and profiles.",
    taglineDe: "Leistungsstarkes Plasma- und Autogenschneiden für Bleche, Rohre und Profile.",
    summary: [
      "Robomec's thermal cutting systems are CNC-controlled plasma and oxy-fuel machines that cut plates, pipes and structural profiles quickly and accurately.",
      "CNC-controlled gantries and dedicated pipe-cutting solutions handle intricate profiles and bevels while keeping heat distortion to a minimum.",
    ],
    summaryDe: [
      "CNC-gesteuerte Plasma- und Autogenschneidanlagen zum schnellen und präzisen Trennen von Blechen, Rohren und Strukturprofilen.",
      "Portale und Rohrschneidlösungen fertigen komplexe Konturen und Fasen bei minimalem Wärmeverzug.",
    ],
    heroImage: "/images/cnc-plasma.jpg",
    heroAlt: "CNC plasma cutting machine in operation",
    coverage: [
      "CNC plasma cutting gantries",
      "Oxy-fuel cutting for heavy plate",
      "Pipe profiling and bevel cutting",
      "Nesting and CAM software integration",
      "Fume extraction and downdraft tables",
    ],
    coverageDe: [
      "CNC-Plasmaschneidportale",
      "Autogenschneiden für Dickbleche",
      "Rohrkontur- und Fasenschneiden",
      "Nesting- und CAM-Software-Integration",
      "Absaugung und Unterflur-Schneidtische",
    ],
    specs: [
      { label: "Cutting Processes", value: "Plasma, oxy-fuel" },
      { label: "Materials & Shapes", value: "Plates, pipes, structural profiles & bevels" },
      { label: "Software", value: "Nesting & CAM integration" },
      { label: "Safety & Environment", value: "Fume extraction & downdraft tables" },
    ],
    machines: [
      {
        title: "CNC Plasma, Oxy-Fuel & Laser Examples",
        description: "High-speed plasma gantries for plates and profiles, oxy-fuel systems for thick structural plate, and enclosed CNC laser cutting examples.",
        images: [
          { src: "/images/cnc-plasma.jpg", alt: "CNC plasma cutting in progress", caption: "CNC plasma cutting gantry in operation" },
          { src: "/images/cnc-oxy-fuel.jpg", alt: "CNC oxy-fuel cutting thick steel plate", caption: "CNC oxy-fuel cutting on heavy steel plate" },
          { src: "/images/cnc-laser.jpg", alt: "Enclosed CNC laser cutting", caption: "Enclosed CNC laser cutting example" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which cutting processes do you offer?",
        a: "Plasma and oxy-fuel, on CNC-controlled machines.",
      },
      {
        q: "What can the systems cut?",
        a: "Plates, pipes and structural profiles, including intricate profiles and bevels.",
      },
      {
        q: "Can the machines work with our nesting and CAM software?",
        a: "Integration with nesting and CAM software is part of the range. Tell us which software you use and we will confirm what is possible for your machine.",
      },
    ],
  },
  {
    slug: "material-handling-automation",
    code: "07",
    title: "Material Handling Automation",
    titleDe: "Handhabungsautomation",
    shortTitle: "Material Handling",
    shortTitleDe: "Handhabungstechnik",
    category: "Handling",
    categoryDe: "Handhabung",
    tagline: "Rotators, positioners, turntables and robotic handling that keep your workpieces moving.",
    taglineDe: "Drehvorrichtungen, Positionierer, Drehtische und Roboterhandhabung für schwere Werkstücke.",
    summary: [
      "Robomec's material handling range comprises welding rotators, servo positioners, turntables and robotic handling cells that position, rotate and transfer workpieces from a few kilograms to hundreds of tonnes, safely and precisely.",
      "We integrate workpiece handling and weld-head positioning into complete welding and cutting systems.",
    ],
    summaryDe: [
      "Schweißdrehvorrichtungen, Servopositionierer, Drehtische und Roboterzellen zum sicheren Positionieren, Drehen und Transportieren von Werkstücken – von wenigen Kilogramm bis zu Hunderten Tonnen.",
      "Nahtlose Integration in komplette Schweiß- und Schneidanlagen aus einer Hand.",
    ],
    heroImage: "/images/rotator-self-aligning.jpg",
    heroAlt: "Self-aligning welding rotator",
    coverage: [
      "Conventional and self-aligning welding rotators",
      "Servo-driven positioners and turntables",
      "Robotic pick-and-place and machine-tending cells",
      "Custom transfer cars and conveyors",
      "Integration with welding and cutting lines",
    ],
    coverageDe: [
      "Konventionelle und selbsteinstellende Schweißdrehvorrichtungen",
      "Servogetriebene Positionierer und Drehtische",
      "Roboter-Pick-and-Place- und Maschinenbeschickungszellen",
      "Kundenspezifische Transportwagen und Fördertechnik",
      "Integration in Schweiß- und Schneidlinien",
    ],
    specs: [
      { label: "Payload Spectrum", value: "A few kilograms to hundreds of tonnes" },
      { label: "Equipment Types", value: "Rotators, positioners, turntables, manipulators" },
      { label: "Control Options", value: "Servo-driven & synchronized motion" },
      { label: "Integration", value: "Direct sync with Robomec welding lines" },
    ],
    machines: [
      {
        title: "Welding Rotators",
        description: "Powered and idler roller beds supporting pipes, shells and vessels. Self-aligning pivots and handwheel-adjustable spacing accommodate varying workpiece diameters.",
        images: [
          { src: "/images/rotator-self-aligning.jpg", alt: "Self-aligning welding rotator", caption: "Pivoting self-aligning roller bed" },
          { src: "/images/rotator-shell-front.jpg", alt: "Shell seated on welding rotators", caption: "End view of steel shell on rollers" },
          { src: "/images/rotator-shell-side.jpg", alt: "Side view of shell on rotators", caption: "Drive mount and roller support geometry" },
          { src: "/images/rotator-adjustable.jpg", alt: "Adjustable welding rotators", caption: "Handwheel-adjusted roller spacing" },
        ],
      },
      {
        title: "Welding Positioners",
        description: "Rotary tables and tilt-and-turn positioners bringing complex weld joints into the optimal flat position.",
        images: [
          { src: "/images/positioner-level.jpg", alt: "Welding positioner level table", caption: "Level rotary table with four-jaw clamping" },
          { src: "/images/positioner-tilted.jpg", alt: "Welding positioner tilted table", caption: "Tilted table for ergonomic weld access" },
          { src: "/images/positioner-enclosed.jpg", alt: "Enclosed horizontal table positioner", caption: "Enclosed base with side-mounted controls" },
          { src: "/images/positioner-spool.jpg", alt: "Spool welding positioner in workshop", caption: "Workshop unit holding an angled steel spool" },
        ],
      },
      {
        title: "Narrow-Gap Manipulator & Roll Cladding Station",
        description: "Slim welding heads reaching deep into thick-section narrow grooves, plus opposing-chuck roll cladding positioning systems.",
        images: [
          { src: "/images/narrow-gap-manipulator.jpg", alt: "Narrow-gap welding manipulator", caption: "Column-and-boom narrow-gap welding head" },
          { src: "/images/roll-cladding-positioning.jpg", alt: "Roll cladding positioning station", caption: "Roll cladding station with chuck drive" },
        ],
      },
    ],
    videos: [
      { id: "v7", title: "Welding positioner", thumb: "/images/yt-welding-positioner.jpg", url: "https://www.youtube.com/watch?v=s7nGeAJAW4Q" },
    ],
    faqs: [
      {
        q: "What do you offer for handling heavy workpieces?",
        a: "Welding rotators, servo positioners, turntables and robotic handling cells that position, rotate and transfer workpieces from a few kilograms to hundreds of tonnes.",
      },
      {
        q: "Do the units work with Robomec welding and cutting machines?",
        a: "Yes. Each unit integrates directly with our welding and cutting systems, so a complete line comes from one supplier.",
      },
      {
        q: "Can you build transfer cars and conveyors to our layout?",
        a: "Custom transfer cars and conveyors are part of the range. Send us your layout and workpieces and we will propose a solution.",
      },
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "storage-tanks-vessels",
    title: "Storage Tanks & Pressure Vessels",
    titleDe: "Lagertanks & Druckbehälter",
    workpiece: "Storage tanks and vessels",
    description: "Automatic girth welders and longitudinal seamers for circumferential and longitudinal shell seams.",
    descriptionDe: "Automatische Rundnaht- und Längsnahtschweißer für Mantel- und Behälterfertigung.",
    image: "/images/rotator-shell-front.jpg",
    relatedProductSlug: "saw-mig-tig-automation-systems",
    applications: ["Circumferential girth seams", "Longitudinal shell seams", "Nozzle-to-shell welding"],
  },
  {
    slug: "oil-gas-pipes",
    title: "Pipe Manufacturing & Cladding",
    titleDe: "Rohrfertigung & Plattierung",
    workpiece: "Pipes & LSAW pipes",
    description: "Orbital and spiral pipe welding, offline LSAW longitudinal SAW welding, and internal/external weld overlay cladding.",
    descriptionDe: "Orbital- und Spiralrohrschweißen, Offline-LSAW-Längsnahtschweißen sowie Innen-/Außenplattierung.",
    image: "/images/lsaw-station.jpg",
    relatedProductSlug: "saw-offline-lsaw-pipe-welding-system",
    applications: ["LSAW longitudinal seams", "HSAW offline welding", "Internal & external cladding"],
  },
  {
    slug: "valves-flow-control",
    title: "Valves & Corrosion Protection",
    titleDe: "Armaturen & Verschleißschutz",
    workpiece: "Valves",
    description: "Precision weld overlay cladding systems engineered to protect critical valve surfaces against wear and corrosion.",
    descriptionDe: "Präzise Auftragschweißanlagen zum Schutz von Armaturenoberflächen vor Verschleiß und Korrosion.",
    image: "/images/roll-cladding-head.jpg",
    relatedProductSlug: "saw-mig-tig-automation-systems",
    applications: ["Hardfacing overlay", "Corrosion-resistant cladding", "Automated roll rebuilding"],
  },
  {
    slug: "structural-steel-beams",
    title: "Structural Steel & Heavy Beams",
    titleDe: "Stahlbau & Trägerfertigung",
    workpiece: "Fabricated I and H beams",
    description: "Dedicated I/H beam welding systems that join web and flanges continuously for heavy structural steel fabricators.",
    descriptionDe: "Dedizierte I/H-Träger-Schweißanlagen für Steg- und Flanschverbindungen aus Blech.",
    image: "/images/beam-welding-station.jpg",
    relatedProductSlug: "ih-beam-welding-systems",
    applications: ["Plate girder assembly", "Continuous web-to-flange welds", "Integrated beam handling"],
  },
  {
    slug: "wind-energy",
    title: "Onshore & Offshore Wind Energy",
    titleDe: "Onshore- & Offshore-Windenergie",
    workpiece: "Wind turbine towers",
    description: "Specialized wind tower door fabrication systems and heavy shell handling rotators for renewable energy towers.",
    descriptionDe: "Spezialsysteme zur Fertigung von Windturmtüren und Schwerlast-Drehvorrichtungen.",
    image: "/images/wind-tower-overview.jpg",
    relatedProductSlug: "wind-tower-door-fabrication-system",
    applications: ["Tower access door welding", "Door frame detailing", "Heavy tower shell rotation"],
  },
  {
    slug: "metal-cutting-profiling",
    title: "Plate & Profile Service Centers",
    titleDe: "Blech- & Profilbearbeitung",
    workpiece: "Plates, pipes and structural profiles",
    description: "CNC plasma and oxy-fuel cutting gantries for intricate contours, heavy plate cutting, pipe profiling and weld bevels.",
    descriptionDe: "CNC-Plasma- und Autogenportale für komplexe Konturen, Dickbleche, Rohre und Schweißfasen.",
    image: "/images/cnc-plasma.jpg",
    relatedProductSlug: "thermal-cutting-systems",
    applications: ["High-speed plasma cutting", "Heavy oxy-fuel cutting", "Pipe bevel profiling"],
  },
  {
    slug: "general-heavy-fabrication",
    title: "General & Heavy Fabrication",
    titleDe: "Allgemeiner & Schwerer Stahlbau",
    workpiece: "Small to heavy fabrications",
    description: "Six-axis robotic welding cells with custom fixtures, linear tracks and servo positioners engineered around your parts.",
    descriptionDe: "Sechsachs-Roboterzellen mit kundenspezifischen Vorrichtungen und Servopositionierern.",
    image: "/images/robot-station-two-tone.jpg",
    relatedProductSlug: "robotic-welding-systems",
    applications: ["Multi-station robotic cells", "Tracked heavy weldments", "Custom fixturing & tooling"],
  },
  {
    slug: "heavy-machinery-handling",
    title: "Heavy Cylindrical Workpieces",
    titleDe: "Schwere zylindrische Bauteile",
    workpiece: "Cylindrical and heavy workpieces",
    description: "Rotators, tilt-and-turn positioners and turntables handling payloads from a few kilograms to hundreds of tonnes.",
    descriptionDe: "Drehvorrichtungen, Positionierer und Drehtische von wenigen Kilogramm bis zu Hunderten Tonnen.",
    image: "/images/positioner-tilted.jpg",
    relatedProductSlug: "material-handling-automation",
    applications: ["Self-aligning roller beds", "Narrow-gap manipulators", "Custom transfer cars"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Design and Engineering",
    titleDe: "Konstruktion und Engineering",
    description:
      "Concept, mechanical and controls engineering built directly around your part drawings, weld standards and throughput goals.",
    descriptionDe:
      "Konzept-, Mechanik- und Steuerungsengineering exakt abgestimmt auf Ihre Zeichnungen und Fertigungsanforderungen.",
  },
  {
    step: "02",
    title: "Prototyping",
    titleDe: "Prototypenbau",
    description:
      "Proof-of-concept builds and real weld trials so process parameters are validated before you commit to a full production system.",
    descriptionDe:
      "Machbarkeitsstudien und reale Schweißversuche zur Absicherung vor Investition in die Gesamtanlage.",
  },
  {
    step: "03",
    title: "Manufacturing",
    titleDe: "Fertigung",
    description:
      "Complete fabrication, machining, electrical integration and assembly inside our own factory in Chakan, Pune, India.",
    descriptionDe:
      "Komplette Fertigung, Montage und Integration in unserem eigenen Werk in Chakan, Pune, Indien.",
  },
  {
    step: "04",
    title: "Installation and Commissioning",
    titleDe: "Installation und Inbetriebnahme",
    description:
      "On-site installation, commissioning, operator training and ongoing after-sales support by Robomec's own team worldwide.",
    descriptionDe:
      "Weltweite Montage, Inbetriebnahme, Bedienerschulung und After-Sales-Support durch unser eigenes Team.",
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "One team from drawing to handover",
    titleDe: "Ein Team von der Zeichnung bis zur Übergabe",
    description:
      "Robomec engineers, builds, installs and commissions every machine itself. There is no hand-off between separate suppliers.",
    descriptionDe:
      "Konstruktion, Bau, Montage und Inbetriebnahme erfolgen komplett durch Robomec ohne Schnittstellenverluste.",
  },
  {
    number: "02",
    title: "Built in our own factory",
    titleDe: "Gefertigt im eigenen Werk",
    description:
      "Every machine is fabricated and assembled at our factory in Chakan, Pune, India—one of the country's leading industrial hubs.",
    descriptionDe:
      "Jede Maschine entsteht in unserem eigenen Werk in Chakan, Pune, einem führenden Industriestandort Indiens.",
  },
  {
    number: "03",
    title: "CE marking & certified components",
    titleDe: "CE-Kennzeichnung & zertifizierte Komponenten",
    description:
      "Several Robomec systems already carry CE marking; the path for the remaining range is confirmed, and all systems use exclusively CE-certified components.",
    descriptionDe:
      "Mehrere Systeme tragen bereits das CE-Zeichen; alle Anlagen nutzen ausschließlich CE-zertifizierte Komponenten.",
  },
  {
    number: "04",
    title: "Support after handover",
    titleDe: "Support nach der Übergabe",
    description:
      "Commissioning, operator training, on-site support, remote diagnostics and genuine spare parts keep your line running.",
    descriptionDe:
      "Inbetriebnahme, Schulung, Vor-Ort-Service, Remote-Support und Ersatzteile sichern Ihre Verfügbarkeit.",
  },
];

export const SERVICE_PILLARS = [
  {
    phase: "At Handover",
    phaseDe: "Bei Übergabe",
    title: "Commissioning",
    titleDe: "Inbetriebnahme",
    description: "Our own engineering team installs the machine at your facility and commissions it into full production.",
    descriptionDe: "Unser Team installiert die Anlage an Ihrem Standort und nimmt sie vollständig in Betrieb.",
  },
  {
    phase: "At Handover",
    phaseDe: "Bei Übergabe",
    title: "Operator Training",
    titleDe: "Bedienerschulung",
    description: "Structured hands-on training equips your operators and maintenance team to run the system safely and efficiently.",
    descriptionDe: "Wir schulen Ihre Bediener für einen sicheren und effizienten Betrieb der Maschine.",
  },
  {
    phase: "While Running",
    phaseDe: "Im Betrieb",
    title: "On-Site Support",
    titleDe: "Vor-Ort-Support",
    description: "When a system requires physical attention, Robomec's specialists support your team directly at your shop floor.",
    descriptionDe: "Bei Bedarf unterstützt unser Serviceteam Sie direkt an Ihrer Anlage vor Ort.",
  },
  {
    phase: "While Running",
    phaseDe: "Im Betrieb",
    title: "Remote Support",
    titleDe: "Remote-Support",
    description: "Fast remote troubleshooting gets you connected to our controls engineers without waiting for travel.",
    descriptionDe: "Schnelle Fernwartung und Diagnose ohne Wartezeiten auf einen Vor-Ort-Einsatz.",
  },
  {
    phase: "Lifecycle",
    phaseDe: "Lebenszyklus",
    title: "Spare Parts",
    titleDe: "Ersatzteile",
    description: "Robomec supplies dedicated replacement and wear parts engineered for every machine we build.",
    descriptionDe: "Robomec liefert passgenaue Ersatz- und Verschleißteile für alle gebauten Maschinen.",
  },
];

export const VIDEO_SHOWCASE: VideoShowcase[] = [
  {
    id: "rob-1",
    title: "Robotic welding solution",
    titleDe: "Roboterschweißlösung",
    category: "Robotic Welding",
    thumb: "/images/yt-robotic-welding.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=UZ-Q3CAAH3Q",
    embedId: "UZ-Q3CAAH3Q",
  },
  {
    id: "rob-2",
    title: "Spiral pipe-welding system",
    titleDe: "Spiralrohrschweißsystem",
    category: "SAW / Pipe Welding",
    thumb: "/images/yt-spiral-pipe.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=AHNFbBnfhxc",
    embedId: "AHNFbBnfhxc",
  },
  {
    id: "rob-3",
    title: "Welding positioner",
    titleDe: "Schweißpositionierer",
    category: "Material Handling",
    thumb: "/images/yt-welding-positioner.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=s7nGeAJAW4Q",
    embedId: "s7nGeAJAW4Q",
  },
];

export const CORE_VALUES = [
  {
    letter: "C",
    title: "Customer Centricity",
    titleDe: "Kundenorientierung",
    description: "Instead of focusing on our competition, we focus on serving our customers and engineering around their real workpieces.",
  },
  {
    letter: "I",
    title: "Drive for Innovation",
    titleDe: "Innovationskraft",
    description: "We ensure continuous engineering innovation to deliver measurable value, cycle-time gains and weld consistency.",
  },
  {
    letter: "Q",
    title: "Quality Without Compromise",
    titleDe: "Qualität ohne Kompromisse",
    description: "We do not stop at delivering the best. We validate, refine and build every system exclusively from CE-certified components.",
  },
  {
    letter: "S",
    title: "Sustainable Development",
    titleDe: "Nachhaltige Entwicklung",
    description: "We think long term—building durable machinery and supporting clean energy industries such as wind tower fabrication.",
  },
];

export const PROJECTS_SHOWCASE = [
  {
    id: "proj-lsaw",
    tag: "Pipe Welding · Offline SAW",
    title: "Offline Spiral & Longitudinal Pipe Welding Station",
    location: "[Editable Placeholder: Client Region / Country]",
    scope: "Dedicated offline submerged arc welding station with long-reach boom tooling, service lines and heavy support rollers.",
    image: "/images/lsaw-station.jpg",
    productSlug: "saw-offline-lsaw-pipe-welding-system",
    deliverables: ["Offline SAW boom station", "Pipe alignment tooling", "Operator controls & FAT"],
  },
  {
    id: "proj-robot",
    tag: "Robotic Welding · Multi-Axis",
    title: "Turnkey Six-Axis Robotic Welding Cell",
    location: "[Editable Placeholder: Client Region / Country]",
    scope: "Custom-fixtured robotic welding station engineered around heavy weldments with coordinated positioning and parameter control.",
    image: "/images/robot-station-two-tone.jpg",
    productSlug: "robotic-welding-systems",
    deliverables: ["Six-axis robot integration", "Purpose-built fixtures", "Commissioning & training"],
  },
  {
    id: "proj-handling",
    tag: "Material Handling · Heavy Duty",
    title: "Self-Aligning Shell Rotator & Positioner Line",
    location: "[Editable Placeholder: Client Region / Country]",
    scope: "Powered and idler roller beds supporting cylindrical steel shells during continuous circumferential seam welding.",
    image: "/images/rotator-shell-side.jpg",
    productSlug: "material-handling-automation",
    deliverables: ["Self-aligning roller beds", "Synchronized drive control", "Safety interlocks"],
  },
  {
    id: "proj-wind",
    tag: "Wind Energy · Fabrication",
    title: "Wind Turbine Tower Door Fabrication System",
    location: "[Editable Placeholder: Client Region / Country]",
    scope: "Automated welding and assembly concept tailored to onshore and offshore wind turbine access-door frames.",
    image: "/images/wind-tower-overview.jpg",
    productSlug: "wind-tower-door-fabrication-system",
    deliverables: ["Door frame fixture concept", "Integrated welding head", "Turnkey handover path"],
  },
  {
    id: "proj-cladding",
    tag: "Weld Overlay · Cladding",
    title: "Automated Roll Cladding & Rebuilding Station",
    location: "[Editable Placeholder: Client Region / Country]",
    scope: "Opposing chuck drive paired with precision carriage travel for continuous hardfacing and surface overlay cladding.",
    image: "/images/roll-cladding-station.jpg",
    productSlug: "saw-offline-lsaw-pipe-welding-system",
    deliverables: ["Headstock & tailstock chucks", "Wire feed & cladding head", "Process validation"],
  },
  {
    id: "proj-cutting",
    tag: "Thermal Cutting · CNC",
    title: "CNC Plasma & Heavy Plate Oxy-Fuel Cutting",
    location: "[Editable Placeholder: Client Region / Country]",
    scope: "CNC-controlled thermal cutting setup engineered for accurate plate profiles, pipe bevels and low heat distortion.",
    image: "/images/cnc-oxy-fuel.jpg",
    productSlug: "thermal-cutting-systems",
    deliverables: ["CNC gantry motion", "Nesting/CAM readiness", "Downdraft table option"],
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: "t1",
    quote: "[Editable Placeholder: Insert verified customer testimonial describing weld quality, delivery timeline and commissioning experience with Robomec Automation.]",
    author: "[Customer Name]",
    role: "[Job Title / Plant Manager]",
    company: "[Company Name — Region]",
  },
  {
    id: "t2",
    quote: "[Editable Placeholder: Insert verified customer testimonial covering robotic cell uptime, custom fixturing accuracy or after-sales support responsiveness.]",
    author: "[Customer Name]",
    role: "[Head of Production]",
    company: "[Company Name — Europe / Middle East]",
  },
  {
    id: "t3",
    quote: "[Editable Placeholder: Insert verified partner quote highlighting turnkey engineering, CE-certified components and operator training.]",
    author: "[Customer Name]",
    role: "[Engineering Director]",
    company: "[Company Name — South America / Asia]",
  },
];

export const PARTNER_PLACEHOLDERS = [
  "[Client / OEM Partner Logo 01]",
  "[Client / OEM Partner Logo 02]",
  "[Client / OEM Partner Logo 03]",
  "[Client / OEM Partner Logo 04]",
  "[Client / OEM Partner Logo 05]",
  "[Client / OEM Partner Logo 06]",
];

export const NEWS_UPDATES = [
  {
    id: "news-ce",
    date: "Verified Status",
    category: "Compliance",
    title: "CE Marking Progress Across Our Automation Portfolio",
    excerpt:
      "Several Robomec systems already carry Conformité Européenne (CE) marking, while the remaining portfolio follows a confirmed certification path built exclusively from CE-certified components.",
    image: "/images/robot-package-neutral.jpg",
    href: "/about",
    isEditable: false,
  },
  {
    id: "news-offices",
    date: "Global Presence",
    category: "Company",
    title: "Engineering Support Across India, Germany & Tbilisi",
    excerpt:
      "With our factory in Chakan, Pune, a European office in Germany and a regional office in Tbilisi, Georgia, we coordinate projects directly across four global markets.",
    image: "/images/lsaw-opposite.jpg",
    href: "/contact",
    isEditable: false,
  },
  {
    id: "news-template",
    date: "[Editable Date]",
    category: "Trade Show / Update",
    title: "[Editable Placeholder: Add Upcoming Exhibition, Product Launch or Press Release]",
    excerpt:
      "Replace this entry with Robomec Automation's latest trade fair announcement (e.g., SCHWEISSEN & SCHNEIDEN, Fabtech, or EuroBLECH), factory expansion or installation milestone.",
    image: "/images/wind-tower-detail.jpg",
    href: "/news",
    isEditable: true,
  },
];

export const CONTACT_FAQS = [
  {
    q: "Where does Robomec build its machines?",
    a: "At our own factory in Chakan, Pune, India. Our engineers design the machine, our team builds it, and we install and commission it at your site.",
  },
  {
    q: "Which regions does Robomec supply?",
    a: "Europe, the Middle East, South America and Asia. Robomec has offices in India, Germany and Georgia.",
  },
  {
    q: "Do Robomec machines carry CE marking?",
    a: "Several Robomec systems already carry Conformité Européenne (CE) marking; the remaining systems are not yet certified but the path is confirmed, and the full range is built exclusively from CE-certified components.",
  },
  {
    q: "What should I send to get a quote?",
    a: "Your part drawings, the materials and thicknesses, and the volumes you plan to run. Our engineers design every system around your workpieces, so the more we know about your parts, the better the proposal.",
  },
  {
    q: "How much does a machine cost?",
    a: "It depends on your parts, the welding or cutting process and the level of automation, so we quote for your job. Send us your drawings, materials and volumes and we will come back with a proposal.",
  },
  {
    q: "Do you install the machine and train our operators?",
    a: "Yes. Installation, commissioning, operator training and after-sales support are delivered by Robomec's own team, worldwide.",
  },
  {
    q: "What support do you offer after delivery?",
    a: "Commissioning, operator training, on-site support, remote support and spare parts.",
  },
  {
    q: "What if my job does not fit one of the ranges?",
    a: "Tell us the problem. Robomec is a turnkey supplier: bring us the task and we design a machine for it, including special-purpose machines.",
  },
];
