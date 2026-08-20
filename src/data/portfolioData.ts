import { Project, SkillCategory, WorkExperience, CADProfileData } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: "Mechanical Design Engineer",
  title: "Mechanical Design Engineer",
  subtitle: "Specialist in Creo, AutoCAD, SolidWorks, Mechanical Product Design, 3D CAD Modelling, Manufacturing Drawings, Sheet Metal Design, Mechanical Assemblies & DFM",
  tagline: "Mechanical Design Engineer with an M.Tech in Mechanical Engineering, specializing in mechanical product design, 3D CAD modelling, 2D manufacturing drawings, sheet metal design, mechanical assemblies, and design for manufacturing (DFM).",
  location: "Hyderabad, Telangana, India",
  education: [
    {
      degree: "M.Tech in Mechanical Engineering",
      location: "Hyderabad, Telangana, India",
      focus: "Mechanical Engineering & Design"
    }
  ],
  softwareList: [
    "Creo",
    "AutoCAD",
    "SolidWorks"
  ],
  expertiseList: [
    "Mechanical product design",
    "3D CAD modelling",
    "2D manufacturing drawings",
    "Sheet metal design",
    "Mechanical assemblies",
    "Design for manufacturing (DFM)"
  ],
  skillsList: [
    "Creo",
    "AutoCAD",
    "SolidWorks",
    "Mechanical product design",
    "3D CAD modelling",
    "2D manufacturing drawings",
    "Sheet metal design",
    "Mechanical assemblies",
    "Design for manufacturing (DFM)"
  ]
};

export const CORE_TECHNICAL_SKILLS = [
  {
    name: "Creo",
    fullName: "PTC Creo",
    category: "3D CAD Software",
    description: "Parametric 3D CAD modelling, complex mechanical assemblies, sheet metal design, and associative 2D drawing generation.",
    tags: ["Parametric Modeling", "3D Assemblies", "Sheet Metal", "Drafting"]
  },
  {
    name: "AutoCAD",
    fullName: "Autodesk AutoCAD",
    category: "2D CAD Software",
    description: "Detailed 2D manufacturing drawings, fabrication drafting, orthographic projections, and engineering documentation.",
    tags: ["2D Manufacturing Drawings", "Fabrication Layouts", "Orthographic Views", "Engineering Detailing"]
  },
  {
    name: "SolidWorks",
    fullName: "Dassault Systèmes SolidWorks",
    category: "3D CAD Software",
    description: "3D solid part modelling, mechanical assembly design, sheet metal enclosures, and manufacturing drawing creation.",
    tags: ["3D CAD Modelling", "Mechanical Assemblies", "Sheet Metal Design", "Drawing Detailing"]
  },
  {
    name: "Mechanical Product Design",
    fullName: "Mechanical Product Design",
    category: "Core Discipline",
    description: "End-to-end mechanical design and development of products, enclosures, mechanisms, and structural components.",
    tags: ["Product Design", "Enclosures", "Functional Design", "Mechanism Packaging"]
  },
  {
    name: "3D CAD Modelling",
    fullName: "3D CAD Modelling",
    category: "Core Discipline",
    description: "Developing robust parametric 3D CAD models, solid geometries, and modular component architectures.",
    tags: ["Parametric 3D", "Solid Geometry", "Part Design", "Model Architecture"]
  },
  {
    name: "2D Manufacturing Drawings",
    fullName: "2D Manufacturing Drawings",
    category: "Core Discipline",
    description: "Preparing comprehensive 2D manufacturing drawings with dimensions, tolerances, section cuts, and drafting annotations.",
    tags: ["Manufacturing Prints", "Tolerancing", "Section Views", "Detail Views"]
  },
  {
    name: "Sheet Metal Design",
    fullName: "Sheet Metal Design",
    category: "Core Discipline",
    description: "Designing sheet metal parts and enclosures with precise bend deductions, bend reliefs, forming limits, and flat patterns.",
    tags: ["Sheet Metal", "Bend Allowances", "Flat Patterns", "Enclosures"]
  },
  {
    name: "Mechanical Assemblies",
    fullName: "Mechanical Assemblies",
    category: "Core Discipline",
    description: "Constructing multi-part mechanical assemblies with mating constraints, interface alignment, and fit evaluations.",
    tags: ["Assembly Design", "Component Fit", "Sub-assemblies", "Interface Mgt"]
  },
  {
    name: "Design for Manufacturing",
    fullName: "Design for Manufacturing (DFM)",
    category: "Core Discipline",
    description: "Applying DFM principles to optimize mechanical components for fabrication, machining, forming, and assembly feasibility.",
    tags: ["DFM", "Production Feasibility", "Fabrication Guidelines", "Machining Design"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "CAD Software",
    icon: "Layers",
    description: "Proficiency in industry-standard CAD software for 3D modelling and 2D drafting.",
    skills: [
      {
        name: "Creo",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Core Software",
        description: "Parametric 3D CAD modelling, multi-body mechanical assemblies, sheet metal design, and drawing generation.",
        tags: ["3D Modelling", "Assemblies", "Sheet Metal", "Drawings"],
        isHighlighted: true
      },
      {
        name: "AutoCAD",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Core Software",
        description: "Production-ready 2D manufacturing drawings, fabrication drafting, and engineering layouts.",
        tags: ["2D Drawings", "Manufacturing Prints", "Layouts"],
        isHighlighted: true
      },
      {
        name: "SolidWorks",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Core Software",
        description: "3D solid part design, mechanical assemblies, sheet metal enclosures, and drawing detailing.",
        tags: ["3D CAD", "Assemblies", "Sheet Metal", "Detailing"],
        isHighlighted: true
      }
    ]
  },
  {
    title: "Areas of Expertise",
    icon: "Hammer",
    description: "Core technical domains in mechanical design and engineering.",
    skills: [
      {
        name: "Mechanical Product Design",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Expertise",
        description: "Mechanical design and development of functional components, product housings, and mechanisms.",
        tags: ["Product Design", "Enclosures", "Packaging"],
        isHighlighted: true
      },
      {
        name: "3D CAD Modelling",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Expertise",
        description: "Developing accurate parametric 3D CAD parts, solid geometry, and multi-component architectures.",
        tags: ["Parametric Modelling", "Solid Parts", "CAD Geometry"],
        isHighlighted: true
      },
      {
        name: "2D Manufacturing Drawings",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Expertise",
        description: "Preparation of detailed 2D manufacturing drawings with orthographic views, dimensions, and tolerances.",
        tags: ["Manufacturing Drawings", "Tolerancing", "Detail Views"],
        isHighlighted: true
      },
      {
        name: "Sheet Metal Design",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Expertise",
        description: "Design of sheet metal parts and enclosures with bend allowances, reliefs, and flat pattern generation.",
        tags: ["Sheet Metal", "Flat Patterns", "Forming"],
        isHighlighted: true
      },
      {
        name: "Mechanical Assemblies",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Expertise",
        description: "Structuring complex mechanical assemblies, mating constraint management, and component fit checks.",
        tags: ["Assemblies", "Mating Constraints", "Sub-assemblies"],
        isHighlighted: true
      },
      {
        name: "Design for Manufacturing",
        proficiency: 95,
        level: "Expert",
        experienceYears: "Expertise",
        description: "Implementing DFM guidelines to ensure cost-effective manufacturing and assembly feasibility.",
        tags: ["DFM", "Manufacturing Feasibility", "Fabrication"],
        isHighlighted: true
      }
    ]
  }
];

export const WORK_EXPERIENCES: WorkExperience[] = [
  {
    id: "exp-1",
    role: "Mechanical Design Engineer",
    company: "Mechanical Design Engineering",
    location: "Hyderabad, Telangana, India",
    period: "Professional Background",
    employmentType: "Mechanical Engineering",
    description: "Specialized in mechanical product design, 3D CAD modelling, 2D manufacturing drawings, sheet metal design, mechanical assemblies, and design for manufacturing (DFM) using Creo, AutoCAD, and SolidWorks.",
    keyResponsibilities: [
      "Develop parametric 3D CAD models and mechanical assemblies in Creo and SolidWorks.",
      "Design sheet metal components and enclosures with proper bend calculations and flat patterns.",
      "Prepare detailed 2D manufacturing drawings with orthographic projections, section views, and tolerances.",
      "Create 2D fabrication layouts and mechanical drawings in AutoCAD.",
      "Apply Design for Manufacturing (DFM) principles to optimize parts for production."
    ],
    keyAchievements: [
      "Engineered robust 3D CAD models and mechanical assemblies adhering to DFM standards.",
      "Developed comprehensive 2D manufacturing drawing sets for production fabrication.",
      "Delivered sheet metal designs and flat patterns optimized for press brake forming."
    ],
    toolsUsed: [
      "Creo",
      "AutoCAD",
      "SolidWorks",
      "Mechanical product design",
      "3D CAD modelling",
      "2D manufacturing drawings",
      "Sheet metal design",
      "Mechanical assemblies",
      "Design for manufacturing (DFM)"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Ceiling Fan Motor & Assembly Concept",
    description: "A self-directed mechanical CAD study focusing on parametric 3D solid modelling, rotating assembly constraints, bearing seating architecture, suspension hardware, and 2D manufacturing drawings in Creo and AutoCAD.",
    software: ["Creo", "AutoCAD"],
    placeholderType: "ceiling-fan",
    model3dType: "gearbox",
    highlights: [
      "Parametric 3D CAD modelling of motor housing shells, stationary shaft, stator/rotor interfaces, downrod, and blade shanks in Creo",
      "Multi-part rotating mechanical assembly structuring with internal wiring conduit and dual ball bearing seating arrangements",
      "Detailed 2D engineering drawings with cross-sections, radial dimensioning, centerline axes, and BOM callouts in AutoCAD",
      "Application of Design for Manufacturing (DFM) and Assembly (DFA) guidelines for casting, stamping, and shop-floor assembly"
    ],
    details: {
      projectTypeBadge: "Self-Directed Portfolio Design Concept (Non-Commercial / Generic Academic Study)",
      projectOverview: "This project is an independent, self-directed mechanical engineering design concept developed to demonstrate proficiency in parametric 3D CAD modelling, mechanical assembly architecture, and engineering drafting. The study explores the mechanical packaging of a ceiling fan motor unit—incorporating a central stationary shaft, internal stator stack envelope, outer rotating housing, dual deep-groove ball bearings, suspension shackle with safety locking, and modular blade shank attachments using Creo Parametric and Autodesk AutoCAD.",
      designObjectives: [
        "Create a fully parametric 3D solid model of a ceiling fan motor enclosure and internal core components in Creo.",
        "Establish a hierarchical assembly structure with proper coaxial, coincident, and cylindrical mating constraints.",
        "Design a dual deep-groove ball bearing support arrangement to support combined radial and axial thrust loads.",
        "Incorporate a secure suspension geometry featuring a tubular downrod, dual canopies, and cross-bolted shackle with a safety split-pin.",
        "Model standardized aerofoil blade shank mounting interfaces with repeatable angular orientation (12° nominal pitch).",
        "Generate comprehensive 2D manufacturing prints and orthographic section views adhering to standard engineering drafting practices in AutoCAD."
      ],
      mainComponents: [
        {
          name: "Central Stationary Shaft & Stator Core",
          description: "Fixed central shaft featuring an internal axial hollow channel for electrical wiring, retaining ring grooves, and stepped bearing shoulders.",
          materialOrSpec: "Generic medium-carbon steel shaft (turned) / Silicon steel lamination stack (stamped)"
        },
        {
          name: "Outer Rotating Housing Shells",
          description: "Upper and lower enclosure shells designed with internal registers for permanent magnet/rotor retention, perimeter cooling slots, and blade mounting bosses.",
          materialOrSpec: "Die-cast Aluminum alloy (housing) / Formed sheet stampings"
        },
        {
          name: "Dual Deep-Groove Ball Bearing System",
          description: "Standard metric deep-groove ball bearings (typical 6202 upper / 6201 lower series) positioned on stepped shaft shoulders for smooth rotation and axial load support.",
          materialOrSpec: "Standard metric commercial ball bearings with dual contact/metal shields"
        },
        {
          name: "Downrod & Suspension Shackle Assembly",
          description: "Tubular suspension downrod with threaded and cross-drilled ends, dual decorative canopies, and formed ceiling shackle with locking bolt and safety cotter pin.",
          materialOrSpec: "Nominal Ø19 mm heavy-wall steel conduit / Formed structural steel shackle"
        },
        {
          name: "Aerofoil Blade Mounting Shanks",
          description: "Cantilevered mounting shank brackets designed to support ceiling fan blades at a fixed 12° nominal pitch angle with a 3-point fastener pattern.",
          materialOrSpec: "Die-cast zinc/aluminum alloy or formed high-strength sheet steel"
        }
      ],
      designMethodology: [
        "1. Packaging Envelope & Interface Definition: Outlined key mechanical packaging envelopes including overall motor diameter, suspension height, shaft bore clearances, and electrical wireways.",
        "2. Parametric 3D Solid Modelling (Creo): Built feature-based parametric components utilizing fully defined sketches, standard hole features, fillets, and parent-child design intent.",
        "3. Multi-Body Assembly Structuring: Organized top-level assembly into stationary sub-assembly (shaft, stator, shackle) and rotating sub-assembly (outer housing, rotor, blade shanks).",
        "4. Virtual Fit & Clearance Verification: Performed 3D CAD clearance and interference evaluations to verify zero unwanted physical collisions between stationary core and rotating shells.",
        "5. 2D Production Drawing Generation (AutoCAD): Drafted orthographic views, full cross-sections with material hatching, linear tolerances, centerline datums, and numbered BOM callouts."
      ],
      dfmConsiderations: [
        "Die-Casting Feasibility: Integrated nominal 1.5° to 2.0° draft angles and uniform wall sections (2.5 - 3.5 mm) on cast motor shells to facilitate clean mold release.",
        "Standard Machining & Fits: Recommended standard ISO fit classifications (H7 housing bores / k5 shaft seats) for predictable bearing press-fit assembly without excessive pre-load.",
        "Fastener Standardization: Standardized on metric thread sizes (M4, M5, M8) across the assembly to minimize assembly tooling and fastener variety.",
        "Poka-Yoke Assembly Indexing: Applied an asymmetric bolt pattern on blade shanks to prevent reverse or upside-down blade installation on the shop floor.",
        "Convective Ventilation: Designed downward-angled peripheral cooling slots to promote passive convective airflow while reducing particulate settling."
      ],
      engineeringOutcomes: [
        "Proficiency in parametric top-down and bottom-up multi-part assembly workflows in Creo Parametric.",
        "Practical understanding of rotary mechanical drive packaging, shaft stepped shoulders, and bearing retention methods.",
        "Fluency in converting 3D CAD models into clear, unambiguous 2D manufacturing drawings in AutoCAD using ISO/ASME drafting conventions.",
        "Application of Design for Manufacturing (DFM) and Design for Assembly (DFA) principles to consumer electro-mechanical products."
      ]
    }
  },
  {
    id: "project-2",
    title: "Sheet Metal Electrical Enclosure",
    description: "Sheet metal electrical enclosure design with DFM considerations, precision bend allowances (K=0.42), corner reliefs, PEM self-clinching studs, DIN-rail channels, IP54 ventilation louvers, and flat pattern generation in Creo and AutoCAD.",
    software: ["Creo", "AutoCAD"],
    placeholderType: "sheet-metal",
    model3dType: "bracket",
    highlights: [
      "Parametric 3D CAD sheet metal modelling in Creo with 90° air bends and standardized R1.5 bend radii",
      "Design for Manufacturing (DFM) with corner notch reliefs and press brake forming tooling clearances",
      "PEM self-clinching fastener layout, conduit cable gland knockouts (Ø20/Ø25), and DIN-rail mounting",
      "Flat pattern blank calculation and detailed 2D fabrication drawing development in AutoCAD"
    ]
  },
  {
    id: "project-3",
    title: "Mechanical Bracket Assembly",
    description: "3D CAD modelling and multi-component mechanical bracket assembly development, incorporating structural stiffener gussets, sintered bronze pivot sleeve bushings, precision fasteners, and GD&T datum alignment in Creo and SolidWorks.",
    software: ["Creo", "SolidWorks"],
    placeholderType: "assembly",
    model3dType: "gripper",
    highlights: [
      "Parametric 3D solid modelling and mechanical assembly architecture in Creo and SolidWorks",
      "Integration of heavy-gauge bracket chassis, triangular reinforcing gussets, and H7 pivot bore fits",
      "Exploded assembly alignment, fastener hardware stack-up (Grade 8.8 shoulder bolt, washers, Nyloc nut)",
      "Positional tolerancing (GD&T) and mating constraint verification for structural reliability"
    ]
  },
  {
    id: "project-4",
    title: "Manufacturing Drawing / DFM Project",
    description: "Preparation of detailed 2D manufacturing drawings from 3D CAD models adhering to ASME Y14.5 and ISO standards, complete with orthographic projections, full cross-sections with 45° hatching, linear tolerances, GD&T feature control frames, and CNC machining DFM guidelines.",
    software: ["Creo", "AutoCAD"],
    placeholderType: "drawing",
    model3dType: "manifold",
    highlights: [
      "Generation of production-ready 2D manufacturing drawings with orthographic and section views in AutoCAD",
      "Specification of linear tolerances (±0.05 mm), PCD bolt circles, and surface roughness callouts (Ra 1.6)",
      "GD&T feature control frames for flatness (0.02) and perpendicularity (0.03 | A)",
      "DFM notes specifying standard CNC end-mill corner radii (R3.0 min) and chamfered edge breaks"
    ]
  }
];

export const CAD_PROFILE_DATA: CADProfileData = {
  primarySoftware: [
    {
      name: "Creo",
      experience: "Core Software",
      proficiency: 95,
      specialties: [
        "Parametric 3D CAD Modelling",
        "Mechanical Assemblies",
        "Sheet Metal Design",
        "2D Manufacturing Drawings"
      ],
      certifications: []
    },
    {
      name: "AutoCAD",
      experience: "Core Software",
      proficiency: 95,
      specialties: [
        "2D Manufacturing Drawings",
        "Fabrication Layouts",
        "Orthographic & Section Views",
        "Drawing Detailing & Dimensioning"
      ],
      certifications: []
    },
    {
      name: "SolidWorks",
      experience: "Core Software",
      proficiency: 95,
      specialties: [
        "3D CAD Part & Assembly Modelling",
        "Sheet Metal Design & Flat Patterns",
        "Mechanical Product Design",
        "2D Production Drawing Generation"
      ],
      certifications: []
    }
  ],
  draftingStandards: [
    {
      standard: "2D Manufacturing Drawings",
      organization: "Standard Engineering Practices",
      description: "Creation of clear, comprehensive 2D manufacturing drawings with orthographic views, section cuts, dimensions, and tolerances."
    },
    {
      standard: "Design for Manufacturing (DFM)",
      organization: "Engineering Methodology",
      description: "Applying DFM guidelines across sheet metal, machining, and assembly design to ensure manufacturing feasibility."
    },
    {
      standard: "Mechanical Assemblies",
      organization: "Assembly Architecture",
      description: "Hierarchical structuring of multi-component mechanical assemblies, mating relationships, and fit evaluations."
    }
  ],
  sheetMetalExpertise: [
    {
      title: "Sheet Metal Design & Bending",
      detail: "Application of bend allowances, bend deductions, and flat pattern generation for sheet metal fabrication.",
      icon: "Cpu"
    },
    {
      title: "Hardware & Fastener Integration",
      detail: "Designing clearances, mounting hole patterns, and hardware fits for sheet metal enclosures.",
      icon: "Wrench"
    },
    {
      title: "Corner Reliefs & Forming",
      detail: "Incorporating proper corner reliefs, bend radii, and stiffening features to support sheet metal forming.",
      icon: "ShieldAlert"
    },
    {
      title: "Design for Manufacturing (DFM)",
      detail: "Ensuring sheet metal components comply with standard tooling, press brake access, and fabrication constraints.",
      icon: "Sparkles"
    }
  ]
};
