// All the text and links on the site live here, so editing the content
// never means touching the layout components.

export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const profile = {
  name: "Magdy Mohamed El-Dsoky",
  role: "Electrical & computer engineering student · Motor drives & control · Web developer",
  location: "Menoufia, Egypt",
  email: "youssifmohamed5590@gmail.com",
  phone: "+20 106 867 4393",
  phoneRaw: "+201068674393",
  github: "https://github.com/Magdyeldsoky",
  linkedin: "https://www.linkedin.com/in/magdy-mohamed-el-dsoky-302344304/",
  cv: "cv/Magdy-Mohamed-El-Dsoky-CV.pdf",
  availability: "Open to freelance work",
  hero: {
    eyebrow: "Menoufia, Egypt · Final year · Class of 2027",
    statement:
      "Final-year electrical and computer engineering student at Menoufia University. My main work is electrical: power electronics, motor drives, control, and building services drawings in AutoCAD. I also build websites and web apps with React.",
  },
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Electrical", href: "#electrical" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    title: "Electrical design and drives",
    body: "Power and lighting layouts, cable sizing and voltage drop, panel schedules and AutoCAD shop drawings, with low-current systems for data, telecom and fire alarm. On the electronics side, motor drive circuits and logic designs, from schematic to printed PCB.",
    points: ["AutoCAD and Dialux", "Cable sizing and voltage drop", "Low-current systems", "Power electronics and motor drives"],
  },
  {
    title: "Control and PLC",
    body: "Classic control circuits and PLC ladder logic: interlocks, start and stop control, sensor logic, wired and tested on the bench.",
    points: ["PLC ladder logic", "Interlock and control circuits", "Relay, contactor and sensor wiring"],
  },
  {
    title: "Websites and web apps",
    body: "Landing pages, dashboards and interactive interfaces built with React and Next.js. Responsive, quick on mobile data, and written so the code can be edited later.",
    points: ["React, Next.js, Tailwind CSS", "Responsive layouts and forms", "Sliders, charts and animation"],
  },
];

export const webProjects = [
  {
    title: "E-learning landing page",
    kind: "Live site",
    summary:
      "Course landing page with a benefits section, a testimonials slider and an animated marquee.",
    tech: ["React", "Vite"],
    href: "https://magdyeldsoky.github.io/e-learning-web/",
    action: "Open the site",
    image: "images/web-elearning-home.webp",
    imageAlt: "Skillpath home page: the headline over a warm gradient, with the intro video below it",
  },
  {
    title: "Brain Buddy learning platform",
    kind: "Live app, sign-in",
    summary:
      "A learning platform with a student view and an instructor view. See the case study below.",
    tech: ["React", "Vite", "Tailwind CSS", "Three.js", "Chart.js"],
    href: "https://magdyeldsoky.github.io/study-web/",
    action: "Open the site",
    image: "images/web-study-login.webp",
    imageAlt: "Brain Buddy sign-in screen: the Welcome Back card with identifier, account type and password fields",
  },
  {
    title: "JARVIS Goals",
    kind: "Desktop app",
    summary:
      "A weekly goals tracker that runs as a desktop application, with its data stored in SQLite.",
    tech: ["Electron", "React", "SQLite"],
    href: "https://github.com/Magdyeldsoky/JARVIS-GOALS",
    action: "Open the repository",
  },
  {
    title: "Wedding invitation website (sample)",
    kind: "Live site",
    summary:
      "An Arabic, right-to-left wedding invitation: animated envelope intro, countdown, story timeline, event details and an RSVP form. Template with placeholder content.",
    tech: ["HTML", "CSS", "JavaScript"],
    href: "https://magdyeldsoky.github.io/wedding-invitation-sample/",
    action: "Open the site",
    image: "images/web-wedding-open.webp",
    imageAlt: "The opened wedding invitation: gold Arabic lettering over a dark patterned page, with the countdown and the RSVP button",
  },
  {
    title: "Between Us: question cards for two",
    kind: "Live demo",
    summary:
      "A small couples app in Arabic: each person answers a card and the other answer stays hidden until both have answered. Flat paper style, mobile first, with a progress bar and a reveal step.",
    tech: ["HTML", "CSS", "JavaScript"],
    href: "https://magdyeldsoky.github.io/couples-cards-sample/",
    action: "Open the demo",
    image: "images/web-couples-card.webp",
    imageAlt: "A question card in the Between Us app: the question, the answer box and the send button under a progress bar",
  },
  {
    title: "Apology letter page (sample)",
    kind: "Live site",
    summary:
      "A one-page letter in Arabic that opens on a locked heart and types itself out, with memory cards and a \"not yet\" button that slides away. Template with placeholder text.",
    tech: ["HTML", "CSS", "JavaScript"],
    href: "https://magdyeldsoky.github.io/apology-letter-sample/",
    action: "Open the site",
    image: "images/web-apology-letter.webp",
    imageAlt: "The opened apology letter: the typed letter on a paper card with a heart above it",
  },
  {
    title: "Login page UI",
    kind: "Interface",
    summary: "A standalone login screen, built as a UI exercise.",
    tech: ["React", "Vite", "Tailwind CSS"],
    href: "https://magdyeldsoky.github.io/Login/",
    action: "Open the page",
    image: "images/web-loginpage.webp",
    imageAlt: "The login page: a split card with the purple sign-in panel on the left and the Create Account form on the right",
  },
  {
    title: "Creative Pharmacy storefront",
    kind: "Live site",
    summary:
      "A pharmacy storefront with a 29-product catalogue, search and category filters, a cart that adds delivery before you commit, and a dose calculator that takes its ranges from the medicine leaflet by weight and age. The hero is a 3D still life built in Three.js.",
    tech: ["React", "Vite", "Tailwind CSS", "Three.js"],
    href: "https://magdyeldsoky.github.io/pharmacy/",
    action: "Open the site",
    image: "images/pharmacy-home.webp",
    imageAlt: "Creative Pharmacy home page with the 3D still life of a bottle, a box, a blister strip and capsules",
  },
];

export const electricalProjects = [
  {
    title: "Nine-cell Tic-Tac-Toe on logic chips",
    kind: "Digital electronics · Tinkercad simulation",
    summary:
      "A nine-cell Tic-Tac-Toe board built from 74HC74 flip-flops and 74HC08 AND gates. Each cell is one 74HC74: one flip-flop stores whether the square is taken, the other stores X or O. An AND gate ignores a press on a square that is already taken, one shared turn bit alternates X and O on valid moves, and diodes join the cell outputs onto the shared indicator lines. Simulated and tested; no win or draw detector and no physical board yet.",
    tech: ["74HC74 flip-flops", "74HC08 AND gates", "Tinkercad Circuits"],
    image: "images/xo-circuit-overview.webp",
    imageAlt:
      "The nine-cell XO circuit in Tinkercad Circuits: nine pushbuttons, nine cell indicators, logic chips and diodes on the breadboard",
    imageCaption: "The circuit in Tinkercad Circuits: nine buttons, nine indicators, logic chips and diodes.",
    wide: true,
    gallery: [
      { title: "Schematic sheet 1", image: "images/xo-schematic-1.webp" },
      { title: "Schematic sheet 2", image: "images/xo-schematic-2.webp" },
      { title: "Schematic sheet 3", image: "images/xo-schematic-3.webp" },
      { title: "Schematic sheet 4", image: "images/xo-schematic-4.webp" },
      { title: "Schematic sheet 5", image: "images/xo-schematic-5.webp" },
      { title: "Schematic sheet 6", image: "images/xo-schematic-6.webp" },
      { title: "Schematic sheet 7", image: "images/xo-schematic-7.webp" },
    ],
    href: "https://github.com/Magdyeldsoky/xo-9-cells",
    action: "Open the repository",
  },
  {
    title: "Three-phase induction motor speed control",
    kind: "Graduation project · Excellent with honors",
    summary:
      "A power-electronics inverter drives a three-phase induction motor through a DC link. I designed the circuit and printed the PCB.",
    tech: ["Power electronics", "Motor drives", "PCB design"],
    href: "#graduation-project",
    action: "Read the case study",
  },
  {
    title: "PLC lab projects",
    kind: "Coursework",
    summary:
      "An interlock system, an open and close control circuit, and ladder-logic programs, wired and tested in lab sessions.",
    tech: ["PLC", "Ladder logic", "Classic control"],
    href: "#certificates",
    action: "See the training",
  },
  {
    title: "Electrical design sheets",
    kind: "Dar Al-Kahrbaa training",
    summary:
      "Lighting, power, HVAC wiring, data and telecom, and fire-alarm drawings for a building plan, drawn in AutoCAD.",
    tech: ["AutoCAD", "Shop drawings", "Low current"],
    href: "#design-samples",
    action: "See the drawings",
  },
];

export const graduationProject = {
  title: "Variable Speed Drive System for Electric Vehicle Application",
  meta: ["Graduation project", "Menoufia University", "Excellent grade with Honors"],
  paragraphs: [
    "A three-phase variable speed drive that runs an induction motor from a DC source. The inverter was modelled and verified in MATLAB/Simulink, then built as a real board and controlled by a microcontroller using constant V/f.",
    "I designed the drive circuit and printed the PCB. At the project discussion I presented the inverter topology and the control system behind it.",
    "The output frequency can be adjusted continuously in real time with a potentiometer. The waveform is a stepped, quasi-sinusoidal approximation, and the project report states this openly. Planned next steps are SVPWM and closed-loop field-oriented control.",
  ],
  steps: [
    "Power stage: two-level, six-switch inverter with six IRFZ44N MOSFETs on a DC bus of up to about 40 to 48 V.",
    "Gate drive: three IR2110 drivers with bootstrap, isolated from the controller by six 6N137 optocouplers.",
    "Control: ATmega328P generating SPWM from a 64-point sine lookup table, constant V/f, 8 to 16 kHz switching.",
    "Verification: Simulink model first, then a balanced resistive load, then a three-phase load, measured on an oscilloscope.",
  ],
  gallery: [
    {
      src: "images/ev-block.webp",
      alt: "System block diagram: DC bus, inverter bridge and motor on the power path; microcontroller, optocouplers and gate drivers on the control path",
      caption: "System block diagram: power path and isolated control path.",
      wide: true,
      ratio: "955 / 421",
    },
    {
      src: "images/ev-schem.webp",
      alt: "Schematic of the three-phase inverter with phase legs A, B and C",
      caption: "Schematic of the inverter board: three phase legs, control supply, inputs and terminals.",
      wide: true,
      ratio: "955 / 701",
    },
    {
      src: "images/defense-topology.webp",
      alt: "Magdy presenting the inverter topology slide at the graduation project discussion",
      caption: "Presenting the inverter topology at the project discussion.",
      wide: false,
    },
    {
      src: "images/oscilloscope.webp",
      alt: "Oscilloscope screen showing the three-phase PWM output waveform",
      caption: "Measured output on the oscilloscope (UNI-T UTD2025CL, 5 V/div, 10 ms/div).",
      wide: false,
    },
    {
      src: "images/board-project.webp",
      alt: "The inverter board in a clear case, with heatsinked MOSFETs, gate drivers and terminals",
      caption: "The finished inverter board in its case.",
      wide: true,
    },
  ],
};

export const certificates = [
  {
    title: "Classic Control",
    issuer: "HA Consulting Group",
    dates: "28 Jun – 19 Jul 2025",
    duration: "3 weeks",
    grade: "Overall grade Excellent",
    image: "images/cert-classic-control.webp",
  },
  {
    title: "PLC Basic Programming",
    issuer: "HA Consulting Group",
    dates: "19 Jul – 9 Aug 2025",
    duration: "3 weeks",
    grade: "Overall grade Excellent",
    image: "images/cert-plc-basic.webp",
  },
  {
    title: "Electric Motor & Drive Programming",
    issuer: "HA Consulting Group",
    dates: "9 Aug – 23 Aug 2025",
    duration: "2 weeks",
    grade: "Overall grade Excellent",
    image: "images/cert-motor-drive.webp",
  },
  {
    title: "Training Diploma, first phase (Round 23)",
    issuer: "Dar Al-Kahrbaa · Engineers Syndicate Alexandria",
    dates: "22 Jun – 27 Sep 2026",
    duration: "Certificate of appreciation",
    grade: "ID T23N34",
    image: "images/cert-dar-alkahrbaa.webp",
  },
];

export const labNote =
  "Bench work from my PLC and classic control training: drives wired to motors and set from a potentiometer, contactor and relay panels, and ladder logic running on a real CPU next to a Factory I/O simulation.";

export const labWork = [
  {
    image: "images/lab-atv-drive.webp",
    title: "Schneider Altivar drive on a three-phase motor",
    caption:
      "Altivar drive fed to a three-phase motor, with the speed reference taken from a potentiometer wired to +10 V, AI and GND.",
    span: true,
  },
  {
    image: "images/lab-veichi-drive.webp",
    title: "VEICHI inverter wiring",
    caption: "Power and control terminals of a VEICHI inverter wired to the motor on the training board.",
  },
  {
    image: "images/lab-plc-bench.webp",
    title: "PLC with contactors and overloads",
    caption: "A PLC output driving contactors and thermal overloads on the bench, wired and tested point by point.",
  },
  {
    image: "images/lab-tia-ladder.webp",
    title: "Ladder logic online in TIA Portal",
    caption: "Ladder program monitored online in TIA Portal while the CPU runs the sequence.",
  },
  {
    image: "images/lab-cc-panel-1.webp",
    title: "Classic control panel: timers, contactors, relays",
    caption: "On-delay and off-delay timers, contactors, relays and pushbuttons wired as a classic control circuit.",
  },
  {
    image: "images/lab-cc-panel-2.webp",
    title: "Classic control panel with the circuit drawn by hand",
    caption: "The same kind of panel, with the control circuit drawn out beside the four pushbuttons before wiring.",
  },
  {
    image: "images/lab-cc-panel-3.webp",
    title: "Timer circuit on a classic control panel",
    caption: "Star-delta style timing circuit built around a timer, contactors and indicator lamps.",
  },
  {
    image: "images/lab-factoryio-color.webp",
    title: "Factory I/O conveyor sorting with PLCSIM",
    caption: "A conveyor line sorting boxes by colour in Factory I/O, driven by the simulated PLC.",
  },
  {
    image: "images/lab-factoryio-sorting.webp",
    title: "Factory I/O sorting line with robot and ramp",
    caption: "The sorting line extended with a ramp and a robot arm, tested against the same ladder program.",
  },
];

export const designSamples = [
  { title: "Lighting layout", image: "images/acad-lighting.webp" },
  { title: "Power layout", image: "images/acad-power.webp" },
  { title: "HVAC wiring", image: "images/acad-hvac.webp" },
  { title: "Data and telecom", image: "images/acad-data-telecom.webp" },
  { title: "Fire alarm", image: "images/acad-fire-alarm.webp" },
];

export const designTools = [
  "AutoCAD",
  "Dialux",
  "Cable sizing",
  "Voltage drop",
  "Panel scheduling",
  "Low-current systems",
];

export const designNote =
  "Drawn during the Dar Al-Kahrbaa training diploma with the Engineers Syndicate Alexandria committee: ELEC and LC design, shop drawings, method of statement and tendering for different electrical works.";

export const skillGroups = [
  {
    group: "Electrical design",
    items: [
      "AutoCAD",
      "Dialux",
      "Lighting design",
      "Power distribution",
      "HVAC wiring",
      "Low-current systems",
      "Data and telecom",
      "Fire alarm",
      "Cable sizing",
      "Voltage drop",
      "Panel scheduling",
    ],
  },
  {
    group: "Power electronics and control",
    items: [
      "Three-phase inverters",
      "Constant V/f control",
      "SPWM",
      "ATmega328P",
      "Gate drivers",
      "Electronics and logic design",
      "PCB design and printing",
      "MATLAB / Simulink",
      "Classic control",
      "PLC ladder logic",
    ],
  },
  {
    group: "Web",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Three.js",
      "Vite",
      "Node.js",
      "Git & GitHub",
    ],
  },
  {
    group: "Around the work",
    items: ["Linux", "Excel", "Word", "PowerPoint", "Presenting technical work"],
  },
];


export const about = {
  paragraphs: [
    "I am Magdy, a final-year electrical and computer engineering student at Menoufia University, Faculty of Engineering in Shebin El-Kom. My work sits in two places: electrical engineering and front-end development.",
    "On the electrical side I trained in classic control, PLC programming and electric motor drives, and I design lighting, power and low-current systems in AutoCAD with cable sizing and voltage drop. On the web side I build interfaces with React, Next.js and Tailwind CSS.",
    "My graduation project is a variable speed drive for an electric vehicle application, built around a three-phase inverter whose circuit I designed and turned into a printed circuit board. I also enjoy presenting technical work to an audience, and I did that at the project discussion.",
  ],
  facts: [
    { label: "University", value: "Menoufia University, Faculty of Engineering, Shebin El-Kom" },
    { label: "Year", value: "Final year · graduating 2027" },
    { label: "Based in", value: "Menoufia, Egypt" },
    { label: "Languages", value: "Arabic (native), English (B1)" },
    { label: "Working on", value: "Power electronics and drives, electronics and logic design, electrical design and low-current systems, web apps" },
  ],
};

export const contact = {
  lead: "Freelance electrical design and web development. Email is the fastest way to reach me.",
  links: [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phoneRaw}`, icon: "phone" },
    {
      label: "WhatsApp",
      value: profile.phone,
      href: `https://wa.me/${profile.phoneRaw.replace("+", "")}`,
      icon: "whatsapp",
    },
    { label: "LinkedIn", value: "in/magdy-mohamed-el-dsoky", href: profile.linkedin, icon: "linkedin" },
    { label: "GitHub", value: "Magdyeldsoky", href: profile.github, icon: "github" },
  ],
};

export const studyCase = {
  title: "Brain Buddy learning platform",
  intro:
    "A web app for online courses with two sides: a student view for finding and taking courses, and an instructor view for managing content. It needs a sign-in, so this page shows it through a short screen recording and screenshots of both views.",
  video: "media/study-student-tour.mp4",
  poster: "images/study-poster.jpg",
  href: "https://magdyeldsoky.github.io/study-web/",
  student: {
    label: "Student view",
    points: [
      "Home screen with a course search by name or code.",
      "Available modules shown as cards with a category tag, unit and lesson counts and the instructor.",
      "Course page with a lesson player, a course content list and a PDF resources button.",
      "Study Matrix: a weekly activity chart and a badges panel.",
    ],
    shots: [
      { src: "images/study-student-home.webp", alt: "Student home screen with the headline Ready for Impact and a course search bar", caption: "Student home and course search." },
      { src: "images/study-student-modules.webp", alt: "Available modules as cards: Quantum Mechanics UI, React for Architects, Neural Networks 101", caption: "Available modules." },
      { src: "images/study-student-course.webp", alt: "Course page with a video player and the course content list on the right", caption: "Course page with lesson player and content list." },
    ],
  },
  instructor: {
    label: "Instructor view",
    points: [
      "Control Center home with quick access to recently modified modules.",
      "Content Lab for managing course content.",
    ],
    shots: [
      { src: "images/study-instructor-home.webp", alt: "Instructor control center with the headline Teaching Matrix", caption: "Instructor control center." },
      { src: "images/study-instructor-modules.webp", alt: "Instructor quick access cards for AI and ML, Physics and Security modules", caption: "Quick access to recent modules." },
    ],
  },
  tech: ["React", "Vite", "Tailwind CSS", "Three.js", "Chart.js"],
};
