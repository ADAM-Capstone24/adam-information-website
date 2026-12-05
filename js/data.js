/* ==========================================================
   ADAM site content. Edit this file to change text, links,
   sponsors, team members and design-log entries.
   Colors refer to CSS variables defined in css/style.css.
   ========================================================== */

const SITE = {
  name: "ADAM",
  email: "contact.capstone24@gmail.com",          // shown on the Contact page
  footer: "© 2026 ADAM. Double Sided Incremental Forming Capstone Project."
};

// Menu links (the logo always links to index.html)
const NAV = [
  { label: "Mission",    href: "mission.html",    color: "--fix" },
//  { label: "Design Log", href: "https://app.notion.com/p/MTE-481-Design-Log-Group-24-3e61a1e5f2b480b8877bc90ac2e253eb?source=copy_link", color: "--y" },
  { label: "Construction",    href: "project.html",    color: "--z" },
  { label: "Formed Parts",       href: "design-log.html", color: "--y" },
  { label: "About Us",   href: "about.html",      color: "--x" },
  { label: "Contact",    href: "contact.html",    color: "--fix" }
];

// Sponsor banner. Add a logo by putting an image in /images and
// setting logo: "images/yourlogo.png". Without a logo, the name is shown.
const SPONSORS = [
  { name: "Formlabs",   url: "https://formlabs.com/", logo: "images/formlabs.png" },
  { name: "Northwestern University",   url: "https://www.cao.mech.northwestern.edu/", logo: "images/NW.jpg" },
  { name: "Oelheld", url: "https://www.oelheld.com/en/", logo: "images/oelheld.png" },
  { name: "Duet",   url: "https://www.duet3d.com/", logo: "images/duet.png" },
  { name: "ABB",   url: "#", logo: "images/ABB.png" },
  { name: "Linamar", url: "#", logo: "images/Linamar.png" },
  { name: "ETBO Tool & Die", url: "https://etbo.ca/", logo: "images/etbo.png" },
  //{ name: "Igus", url: "https://www.igus.ca/", logo: "images/igus.png" },
  //{ name: "Stepper Online",  url: "https://www.stepperonline.ca/", logo: "images/StepO.jpg" }
];
const SPONSOR_SPEED = 60; // pixels per second; lower is slower

/* ----------------------------------------------------------
   HOW "blocks" WORK (used by parts and log entries)
   A { heading } block starts a collapsible section. Every block after it
   (text, list, image) goes inside that section until the next heading.
   All sections start collapsed; add open: true to a heading to have it
   start open.
     { heading: "Title" }                      starts a collapsible section
     { text: "A paragraph." }                  paragraph
     { list: ["one", "two"] }                  bullet list
     { image: "images/x.png", caption: "..." } image with optional caption
     { video: "videos/x.mp4", caption: "..." } video player (optional poster: "images/x.jpg")
   ---------------------------------------------------------- */

// Project page: clickable parts list
const PARTS = [
  { name: "Mechanical", color: "--base", image: "images/mech.jpg",
    text: "ADAM is built as two mirrored gantries in one aluminium extrusion frame, so a top tool and a bottom tool can work on opposite sides of a clamped sheet at the same time. Each gantry has its own X, Y and Z axes driven by stepper motors on linear stages.",
    blocks: [
      { heading: "Overview" },
      { text: "Double-sided incremental forming needs two tools working on opposite sides of the same sheet at once. ADAM is built as two mirrored gantries inside one aluminium extrusion frame: the top gantry carries a tool pointing down, the bottom gantry carries a tool pointing up, and the sheet is clamped still in a fixture between them." },
      { image: "images/machine.png", caption: "ADAM CAD model: top and bottom gantries with the sheet fixture between them" },

      { heading: "Axis definition" },
      { text: "Each gantry has three axes, six in total. The top tool runs on X, Y and Z, and the bottom tool on U, V and W." },
      { list: [
        "Z: normal to the workpiece, moving the tool into the sheet",
        "X: parallel to the workpiece (single actuator per gantry)",
        "Y: parallel to the workpiece (two actuators per gantry, one on each side)"
      ] },

      { heading: "Frame" },
      { text: "The frame is a box of aluminium extrusion joined with corner brackets, with the electronics enclosure mounted at the back." },
      { list: [
    
      ] },

      { heading: "Actuators and stages" },
      { text: "Each gantry uses four stepper-driven linear stages: two in Y, one in X and one in Z." },
      { list: [
        "8x NEMA 24 stepper motors in total, four per gantry",
        "X and Z: 120 mm linear stages",
        "Y: 82 mm linear stages",
        "Stroke: 400 mm in X and Y, 150 mm in Z"
      ] },

      { heading: "Toolhead" },
      { text: "The tools are custom machined from hardened steel so they resist wear and deformation under forming loads." },
      { list: [
        "The steek tool is hemispherical, and the bottom tool is flat with a small radius on the edge to reduce tearing",
        "The tool tip will be secured using a chuck, so that it will be held securly and will be interchangable with other tool tips for different forming applications",
        "Lubrication system to be interfaced with the toolhead"
      ] },
      { pdf: "pdfs/ToolTip.pdf", title: "Tool tip drawing" },

      { heading: "Workpiece fixture" },
      { text: "The sheet is held in a flat clamping frame at mid-height between the two gantries. Toggle clamps lock the sheet in place, and a pattern of holes around the frame lets the clamps and fasteners be repositioned for different blank sizes." },
      { image: "images/clamp.png", caption: "Sheet clamping frame with toggle clamps" },
      { list: [
        "Toggle clamps will be installed on opposite sides in a linear formation with space for 8 on each side. The toggle clamps will each provide force of 68kg per clamp. The other two directions will use two thin steel plates that will fasten the other two opposing edges.",
      ] },
      { text: "A finite element model in Abaqus checked the forces the clamps must hold. With a 1 kN forming load applied, the reaction forces normal to the sheet are highest at the middle of each clamped edge, peaking at about 143 N." },
      { image: "images/ClampForce.png", caption: "Abaqus: reaction forces at the clamped edges under a 1 kN forming load" },
    ] },

  { name: "Electrical", color: "--x", image: "images/elec.jpg",
    text: "The electrical design of ADAM is going to be built using the schematic below. The design will be based on a 6XD motherboard, which will be used to control the motors and other components of the machine.",
    blocks: [
      { heading: "Power Distribution" },
      { text: "ADAM runs from a single 115 VAC mains connection (15 A) that feeds two DC supplies, about 600 W in total. Splitting the supplies keeps the high-current motor power separate from the electronics and sensors." },
      { list: [
        "SCP-800-36 (36 V, 400 W): powers the stepper motor drivers",
        "EDR-120-24 (24 V, 200 W): powers the Duet boards, ADC daughterboards, sensors and calibration PCB",
        "Lower voltages (12 V, 5 V, 3.3 V) are generated on the boards that need them",
        "Housed in an enclosure recovered from a previous capstone (SPIFY)"
      ] },

      { heading: "Control Architecture" },
      { text: "Motion is controlled by Duet 3 boards, sourced by working with Duet3D. A single mainboard coordinates all eight motors: it drives six directly through external drivers and the remaining two through expansion boards on a CAN bus." },
      { list: [
        "Duet 3 Mainboard 6XD: the central controller that runs the toolpath",
        "6x DM-542TE stepper drivers for the X and Y axes of the top and bottom gantries (M0–M5)",
        "2x Duet 3 Expansion 1XD boards on CAN, each driving one Z axis through its own DM-542TE (M6, M7)",
        "8x NEMA 24 stepper motors in total",
        "8x homing limit switches (H0–H7), one per axis motor, wired to the Duet IO ports"
      ] },

      { heading: "Sensing" },
      { text: "Seven sensors give ADAM feedback on tool force, sheet position and axis alignment. They are split across three boards so each sensor type is read by hardware suited to it." },
      { list: [
        "Strain gauges (S0, S1): measure force on the top and bottom toolheads",
        "Panasonic HG-C1030 laser distance sensors (S2, S3): detect the workpiece from the top and bottom",
        "Contrinex DW-AS-509-M12 inductive proximity sensors (S4, S5): X and Y axis calibration",
        "Phidgets FRC4115 load cell (S6): Z axis calibration"
      ] },
      { list: [
        "S0–S3 connect through 2x Duet 3 ADC daughterboards over SPI to the mainboard",
        "S4–S6 connect to the custom ADAM Calibration PCB (see Calibration below)"
      ] },

      { heading: "Calibration" },
      { text: "Before ADAM can form a part, it needs to know where the tool is relative to the sheet and how much force it is applying. The motion boards only drive motors, so we designed a custom calibration board to read the machine's sensors and report back to the controller." },

      { text: "The goal: one board that reads a strain-gauge bridge with high resolution, takes two industrial 24 V sensors, and survives being wired up on a shop floor. It is built around an STM32G474 microcontroller with three main parts:" },
      { list: [
        "Strain gauge: an ADS1220 24-bit ADC with a built-in amplifier reads the load cell bridge directly, powered from a filtered 5 V supply",
        "Sensor channels: two 24 V inputs for distance and proximity sensors, each with a fuse, surge (TVS) protection and scaling into the STM32's own ADC",
        "Link to the controller: a UART connection plus a dedicated Z-contact signal so the motion controller knows the moment the tool touches the sheet"
      ] },

      { text: "Power comes in at 24 V through a fuse, reverse-polarity MOSFET and TVS diode, so a wiring mistake won't destroy the board. A buck converter steps it down to 5 V and an LDO gives a clean 3.3 V for the logic. Status LEDs and an SWD header make bring-up and debugging easier." },
      { image: "images/PCB.png", caption: "ADAM Calibration Board, Rev 1 (Mathew Hanson, 11/11/2026)" },
      { pdf: "pdfs/CAL.pdf", title: "Calibration board schematic" },

      { text: "Once the boards arrived, the first test was the strain-gauge channel. Pressing on the load cell and releasing it gives a clean step in the bridge output at about 21 samples per second, with the signal returning to the same baseline afterwards." },
      { image: "images/log.png", caption: "Strain gauge bring-up: bridge output as load is applied and removed" },

      { text: "Next, the proximity sensor was swept back and forth past a target with a stepper motor, and both the ADS1220 and the STM32's built-in ADC recorded it. Fitting a curve to the bottom of each dip locates the target. Both ADCs agree to within a fraction of a step, and the ADS1220 signal is much cleaner. The first four sweeps land within about one step of each other. The last two shift by roughly five steps, which needs follow-up before relying on it for calibration." },
      { image: "images/prox.png", caption: "Proximity sensor sweeps: ADS1220 vs STM32 ADC and repeatability per sweep" },

      { heading: "Schematic" },
      { pdf: "pdfs/ES.pdf", title: "Electrical schematic" },

      { heading: "Safety" },
      { text: "All stage limit switches will be wired in series to provide E-stop functionality in the event of over-travel or loose cable." }
    ] },

  { name: "Software", color: "--y", image: "images/software.jpg",
    text: "ADAM's software takes a part from CAD to formed sheet. A Python toolpath pipeline, adapted from Northwestern University's AMPL Toolpaths, turns the CAD surface into paired top and bottom tool paths and G-code. The Duet controller runs the job, and a Raspberry Pi touchscreen shows live progress beside the machine.",
    blocks: [
      { heading: "Network Architecture" },
      { text: "Three devices share a local network through a router. A laptop turns the CAD part into G-code, the Duet 3 mainboard runs the job, and a Raspberry Pi beside the machine shows live progress on a touchscreen." },
      { image: "images/NET.png", caption: "Network Architecture" },
      { list: [
        "Upload: the laptop sends the G-code to the Duet over HTTP, where it is stored on the SD card",
        "Start: the operator starts the job from the Duet controls on the touchscreen",
        "Monitor: the Pi polls the Duet's status four times a second and updates the progress screen"
      ] },

      { heading: "Slicing Software" },
      { text: "To create a toolpath from CAD files, software from Northwestern University's research on incremental forming (AMPL Toolpaths) was repurposed. Its double-sided forming algorithms were ported from C++ into a Python API that runs without the original GUI, keeps only the options ADAM needs, and goes straight from a CAD file to G-code." },
      { list: [
        "Load the part: STEP, IGES or STL, read with CadQuery (OpenCASCADE)",
        "Slice: cut the surface at each Z level, from the start depth to the final depth",
        "Order each contour: evenly spaced points, set direction (CW/CCW) and start angle",
        "Find contact points: the top tool touches the CAD surface; the bottom contact is offset through the sheet using the sine law (thickness = t₀ · squeeze factor · cos α, where α is the wall angle)",
        "Compute tool tips: offset each contact by the tool radius for hemispherical or flat-top tools",
        "Check the gap: confirm the space between the two tools matches the local sheet thickness",
        "Export: CSVs in AMPL's format and a G-code file"
      ] },
      { image: "images/slicing.png", caption: "Toolpath API flow, from part file to tool-tip export" },
      { image: "images/toolpath.webp", caption: "Generated toolpath" },
      { text: "An interactive 3D viewer steps through the toolpath one contour at a time. It can show the top and bottom paths, contact points, surface normals and the part, and colour the path by tool gap so thin spots stand out before anything is formed." },

      { heading: "G-code and Job Files" },
      { text: "The top tool runs on axes X, Y and Z and the bottom tool on U, V and W. Each pair of top and bottom points becomes one G-code line that moves all six axes together, so both tools stay paired on either side of the sheet." },
      { list: [
        "Program structure: rapid to safe height → move above the first point → plunge at approach feed → form the toolpath → retract both tools",
        "A companion job file records where each point starts in the G-code, plus the planned tool tips, contours, Z levels and gaps",
        "A send script uploads the G-code to the Duet and the job file to the Pi in one command"
      ] },

      { heading: "HMI" },
      { text: "The Raspberry Pi 4 drives a 7\" touchscreen next to the machine. It boots straight into a full-screen progress display and can also be opened from any laptop on the network." },
      { video: "videos/HMI.mp4", caption: "HMI demonstration" },
      { list: [
        "Toolpath from above: formed sections in orange, the current contour in bold, dots for the top and bottom tools",
        "Live tiles: contour number, Z level, planned gap, wall angle, elapsed time, time left and distance off the planned path",
        "Progress shown as two hands reaching toward each other; they touch when the part is finished",
        "Status line turns amber if the tools drift more than 1 mm off the planned path, and red if the Duet stops answering",
        "Tabs for Duet controls, a live camera feed and useful websites",
        "Every job writes a position log (about 4 rows per second) for comparing planned and actual tool positions afterwards"
      ] },
      { text: "The progress screen only reads from the Duet and never sends commands to it. The hardwired E-stop remains the emergency stop." },

      { heading: "Testing" },
      { list: [
        "Automated tests cover slicing, contact points, tool tips, G-code, job files and upload on the toolpath side, and the Duet client, progress tracking and server on the HMI side",
        "A simulated Duet replays a real G-code file, so the HMI can be developed and demonstrated without the machine",
        "Exported tool-tip CSVs match AMPL's format exactly, and the Python G-code writer produces byte-identical output to the team's earlier conversion script"
      ] }
    ] },

  { name: "Simulation", color: "--z", image: "images/sim.jpg",
    text: "Validation Simulation will be inserted here when they are performed for analysis purposes.",
    blocks: [
      { heading: "Deformation" },
      { text: "Simulations of the material deformation during the incremental forming process was simulated to find where fracture would occur." },
      { image: "images/Deformation.png", caption: "Deformation" },

      { heading: "Goals" },
      { text: "Finding material response to incremental forming metrics." },

      { heading: "Setup" },
      { list: ["Software used", "Material model", "Boundary conditions"] },

      { heading: "Results" },
      { text: "[Results will be inserted here]" }
    ] },

  { name: "Deliverables", color: "--tool", image: "images/Del.jpg",
    text: "Click to see the deliverables for this project.",
    blocks: [
      { heading: "Preliminary Design Presentation" },
      { text: "Initial plan and requirements." },
      { pdf: "pdfs/PDP.pdf", title: "Preliminary Design Presentation" },

      { heading: "Final Design Presentation" },
      { text: "Detailed design and implementation plan." },
      { pdf: "pdfs/FDP.pdf", title: "Final Design Presentation" },

      // { heading: "Design review" },
      // { pdf: "pdfs/design-review.pdf", title: "Design review slides" },
      // { pdf: "pdfs/test-results.pdf", title: "Test results" }
    ] },

  // { name: "Toolhead", color: "--tool", image: "images/mathew.png",
  // blocks: [ { heading: "..." }, { text: "..." } ] },
];

// Mission page. "statement" is the quote at the top. Each section can have:
//   text: ["paragraph", ...]       image: "images/x.png", caption: "..."
//   cards: [{ title, text } or { title, list: [...] }]
//   list: ["...", ...]             link: { label, href }
const MISSION = {
  statement: "Fabricators require a user-friendly machine for sheet metal forming that is standardized, cost-effective, and versatile to improve design efficiency for prototype and low-volume parts with complex geometries.",
  sections: [
    { title: "What is incremental forming?",
      text: [
        "Incremental sheet forming shapes a metal sheet with a small, rounded tool that follows a CNC toolpath, pressing the sheet a little deeper on each pass until the part takes shape. The shape comes from the toolpath, not from a matched die, so a new part only needs a new CAD file.",
        "In double-sided incremental forming (DSIF), a second tool on the other side of the sheet moves with the first and supports the sheet right where it is being formed. This gives more control over the shape than forming from one side alone, allowing sharper features and better accuracy."
      ],
      image: "images/dsif-diagram.svg", caption: "Double-sided incremental forming: two tools work the sheet from opposite sides" },

    { title: "Why it matters",
      cards: [
        { title: "No dedicated tooling", text: "Stamping and deep drawing need matched dies that are expensive and slow to make. That cost only pays off at high volumes." },
        { title: "Faster design iteration", text: "Changing a part means changing the CAD file and regenerating the toolpath, not remaking tooling." },
        { title: "Prototypes and low volumes", text: "Engineers can test real sheet metal parts early, and small batches of complex parts become practical to make." }
      ] },

    { title: "Design goals",
      cards: [
        { title: "Forming area", text: "300 × 300 mm blank" },
        { title: "Materials", text: "Aluminium from 1 to 3 mm thick" },
        { title: "Accuracy", text: "Tolerance of ±0.1" },
        { title: "Forming force", text: "Maximum 1kN force" },
        { title: "Cost", text: "Less than $10000 build cost" }
      ] },

    { title: "Our solution",
      text: [
        "ADAM is a double-sided incremental forming machine built as two mirrored gantries in one frame. Each tool has its own X, Y and Z axes, and all six axes move together under a Duet 3 controller. A custom calibration board reads force and position sensors. A Python pipeline turns a CAD part into paired top and bottom toolpaths, and a touchscreen beside the machine shows each job's progress live."
      ],
      image: "images/FormLabsPart.png", caption: "A real industry part from Formlabs, one of the parts ADAM aims to form",
      link: { label: "See how it's built", href: "project.html" } },

    { title: "Where we are",
      list: [
        "Mechanical design: Design complete, parts ordered",
        "Electrical: Power supply acquired and distribution schematic completed, calibration board designed and on order",
        "Software: toolpath pipeline and live-progress HMI running, tested against a simulated Duet",
        "Assembly: Assembly scheduled for January 2027",
        "First formed parts: First formed parts expected by February 1st 2027"
      ],
      link: { label: "See formed parts", href: "design-log.html" } }
  ]
};

// Formed Parts / Design Log page: newest last.
// Each entry is a collapsible container. Inside it you can use "text" for a
// short paragraph and/or "blocks" (same format as the parts above).
const LOG = [
  { title: "FormLabs Part",
    blocks: [
      { heading: "Summary" },
      { text: "Attempt at achieving the fabrication of real part in industry", image: "images/FormLabsPart.png", caption: "Formlabs part" },
      { heading: "Experiments" },
      { list: ["First Iteration", "Second Iteration"] }
    ] },
      {title: "Oeheld Lubrication Test",
    blocks: [
      { heading: "Summary" },
      { text: "Describe the user cases you identified." },
      { heading: "Outcome" },
      { list: ["Lube 1", "Lube 2"] }
    ] }
];

// About Us page. Add photo: "images/name.jpg" to show a picture instead of the initial.
const TEAM = [
  { name: "Yifei Yang",   role: "Role: Build Lead & Mechanical Design", color: "--z",   photo: "images/yifei1.png" },
  { name: "Magnus Scott",   role: "Role: Mechanical Design & FEM Testing",       color: "--y",   photo: "images/magnus1.png" },
  { name: "Luke Taylor", role: "Role: Power System Design & Motor Drive",          color: "--fix", photo: "images/luke1.jpg" },
  { name: "Mathew Hanson",  role: "Role: Electrical Design & PCB Integration",           color: "--x",   photo: "images/mathew1.png" },
  { name: "Hayden Kebbel",  role: "Role: Software Integration",           color: "--base",   photo: "images/hayden1.png" }
];