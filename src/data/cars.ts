import { LuxuryCar } from "../types/car";

export const LUXURY_CARS: LuxuryCar[] = [
  {
    id: "aeterna-hyperion",
    name: "AETERNA Hyperion V12",
    tagline: "The Pinnacle of Atmospheric V12 Engineering & Sculpted Aerodynamics",
    category: "Hyper GT",
    price: "$3,450,000",
    topSpeed: "385 km/h (239 mph)",
    acceleration: "0-100 km/h in 2.3s",
    horsepower: "1,050 HP @ 9,200 RPM",
    torque: "980 Nm",
    weight: "1,380 kg (Carbon Monocoque)",
    rangeOrFuel: "680 km Quad-Turbo GT",
    description: "Built for those who demand uncompromising mechanical soul. The Hyperion V12 merges hand-crafted atmospheric engineering with active aero dynamics and titanium suspension matrix.",
    primaryColor: "#1c1917",
    availableColors: [
      { id: "obsidian", name: "Obsidian Black", hex: "#18181b", finish: "metallic", accentHex: "#f59e0b" },
      { id: "titanium", name: "Liquid Titanium", hex: "#71717a", finish: "satin", accentHex: "#06b6d4" },
      { id: "crimson", name: "Rosso Aeterna", hex: "#991b1b", finish: "gloss", accentHex: "#fbbf24" },
      { id: "emerald", name: "Emerald Royale", hex: "#064e3b", finish: "metallic", accentHex: "#fef08a" },
      { id: "gold", name: "Sunset Gold", hex: "#b45309", finish: "gloss", accentHex: "#18181b" }
    ],
    components: [
      {
        id: "step-0",
        title: "01. Disassembled Blueprint",
        subTitle: "Exploded 3D Space",
        assemblyPercentage: 0,
        description: "Over 4,200 precision components floating in suspended precision. Observe the structural separation before mechanical synergy.",
        highlights: [
          "Pre-preg Autoclave Carbon Tub",
          "Quad-Turbo V12 Block & Inconsol Exhaust",
          "Double-Wishbone Pushrod Suspension",
          "Hand-stitched Aniline Leather Trim"
        ],
        specs: [
          { label: "Total Parts", value: "4,280 Elements" },
          { label: "Dry Chassis Weight", value: "198 kg" },
          { label: "Torsional Rigidity", value: "65,000 Nm/deg" }
        ],
        cameraPosition: [6, 4, 7],
        cameraTarget: [0, 0, 0],
        explodedPartOffset: {
          chassis: [0, -1.2, 0],
          powertrain: [0, 0.8, -0.5],
          suspension: [1.8, -0.4, 0],
          wheels: [2.8, -0.8, 0],
          interior: [0, 1.8, 0],
          bodywork: [0, 3.2, 0],
          doors: [2.5, 2.5, 0],
          lights: [0, 3.8, 2.5]
        }
      },
      {
        id: "step-1",
        title: "02. Monocoque & Quad-Turbo V12",
        subTitle: "Heart of Power & Structural Rigidity",
        assemblyPercentage: 20,
        description: "The ultra-light T1100 carbon fiber tub locks with the mid-mounted 6.5L V12 engine block, forging an unbreakable central spine.",
        highlights: [
          "6.5 Litre Naturally Aspirated / Hybrid V12",
          "Dry Sump Lubrication System",
          "Titanium Connecting Rods",
          "Structural Carbon Gearbox Housing"
        ],
        specs: [
          { label: "Max Engine RPM", value: "9,800 RPM" },
          { label: "Specific Output", value: "161 HP / Litre" },
          { label: "Transmission", value: "8-Speed Sequential Dual-Clutch" }
        ],
        cameraPosition: [3.5, 2.2, 4.5],
        cameraTarget: [0, 0.2, -0.5],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [1.5, 0.5, 0],
          wheels: [2.4, 0.2, 0],
          interior: [0, 1.6, 0],
          bodywork: [0, 2.8, 0],
          doors: [2.2, 2.2, 0],
          lights: [0, 3.2, 2.0]
        }
      },
      {
        id: "step-2",
        title: "03. Pushrod Suspension & Carbon Brakes",
        subTitle: "Active Chassis & Braking Kinematics",
        assemblyPercentage: 40,
        description: "Formula 1 inspired pushrod suspension with magnetorheological dampers couples with 420mm carbon-ceramic ventilated rotors.",
        highlights: [
          "Inboard Horizontal Damper Matrix",
          "3D Printed Titanium Steering Knuckles",
          "10-Piston Monobloc Front Calipers",
          "Active Ride Height Control (-25mm in Track Mode)"
        ],
        specs: [
          { label: "Brake 100-0 km/h", value: "28.5 meters" },
          { label: "Suspension Material", value: "Titanium & Carbon Fiber" },
          { label: "Max Lateral G-Force", value: "2.1 G" }
        ],
        cameraPosition: [-3.2, 1.8, 3.2],
        cameraTarget: [-1.2, -0.2, 1.2],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [1.2, 0, 0],
          interior: [0, 1.2, 0],
          bodywork: [0, 2.2, 0],
          doors: [1.8, 1.8, 0],
          lights: [0, 2.6, 1.8]
        }
      },
      {
        id: "step-3",
        title: "04. Handcrafted Cockpit & Telemetry",
        subTitle: "Tactile Luxury & Digital Intuition",
        assemblyPercentage: 60,
        description: "Minimalist Italian Nappa leather, milled aluminum toggles, and dual OLED telemetry displays drop down seamlessly into the central cabin.",
        highlights: [
          "Full-Grain Semi-Aniline Leather Seats",
          "Carbon Steering Wheel with Integrated Shift Lights",
          "Physical Machined Aluminum Rotary Knobs",
          "Acoustic Glass Sound Isolation"
        ],
        specs: [
          { label: "Seating Position", value: "Fixed Bucket with Adjustable Pedal Box" },
          { label: "Audio System", value: "12-Channel Bespoke B&O Sound" },
          { label: "Telemetry Log", value: "Biometric Driver Monitoring" }
        ],
        cameraPosition: [0, 1.8, 2.2],
        cameraTarget: [0, 0.4, 0.2],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0.6, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 1.6, 0],
          doors: [1.5, 1.2, 0],
          lights: [0, 2.0, 1.5]
        }
      },
      {
        id: "step-4",
        title: "05. Sculpted Aerodynamic Body Panels",
        subTitle: "Venturi Channels & Dihedral Gullwing Doors",
        assemblyPercentage: 80,
        description: "Wind-tunnel honed carbon shell lowers over the chassis, creating active downforce channels and iconic opening gullwing doors.",
        highlights: [
          "Active Rear Wing with Airbrake Mode",
          "Underbody Venturi Downforce Tunnels",
          "Synchronized Dihedral Gullwing Hinge Mechanism",
          "Hydrophobic Ceramic Clearcoat"
        ],
        specs: [
          { label: "Downforce @ 250km/h", value: "620 kg" },
          { label: "Drag Coefficient", value: "0.29 Cd" },
          { label: "Body Weave Matching", value: "100% Symmetry Align" }
        ],
        cameraPosition: [4.2, 2.5, 3.8],
        cameraTarget: [0, 0.3, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0.2, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 0, 0],
          doors: [0.6, 0.6, 0],
          lights: [0, 0.8, 0.8]
        }
      },
      {
        id: "step-5",
        title: "06. Forged Wheels & Laser Matrix Optics",
        subTitle: "Final Masterpiece Fully Assembled",
        assemblyPercentage: 100,
        description: "Forged magnesium wheels lock onto central nuts while 500m laser matrix headlights illuminate the road. The vehicle is fully assembled and ready for ignition.",
        highlights: [
          "Center-Lock Forged Magnesium Wheels",
          "Bespoke Pirelli P-Zero Trofeo R Tires",
          "Adaptive Laser Projection Headlamps",
          "Continuous OLED Rear Lightbar"
        ],
        specs: [
          { label: "Front Wheel Size", value: "20\" x 9.5J" },
          { label: "Rear Wheel Size", value: "21\" x 12.5J" },
          { label: "Assembly Status", value: "100% Seamless Integration" }
        ],
        cameraPosition: [4.8, 1.6, 4.2],
        cameraTarget: [0, 0.1, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 0, 0],
          doors: [0, 0, 0],
          lights: [0, 0, 0]
        }
      }
    ]
  },
  {
    id: "aeterna-spectre",
    name: "AETERNA Spectre E-GT",
    tagline: "Instant Torque, 800V Silicon Carbide Architecture & Holographic Lighting",
    category: "Pure Electric",
    price: "$2,890,000",
    topSpeed: "350 km/h (217 mph)",
    acceleration: "0-100 km/h in 1.85s",
    horsepower: "1,400 HP Quad Motor",
    torque: "1,650 Nm Instant",
    weight: "1,820 kg (Solid State Structural Pack)",
    rangeOrFuel: "720 km WLTP Range",
    description: "An electric tour de force equipped with quad axial-flux motors, solid-state floor battery casing, vectoring differential, and ethereal futuristic design language.",
    primaryColor: "#09090b",
    availableColors: [
      { id: "titanium", name: "Titanium Silver", hex: "#a1a1aa", finish: "satin", accentHex: "#06b6d4" },
      { id: "cobalt", name: "Electric Cobalt", hex: "#1e3a8a", finish: "metallic", accentHex: "#38bdf8" },
      { id: "violet", name: "Nebula Violet", hex: "#4c1d95", finish: "gloss", accentHex: "#f43f5e" },
      { id: "emerald", name: "Verde Flash", hex: "#047857", finish: "metallic", accentHex: "#a7f3d0" },
      { id: "stealth", name: "Stealth Satin Black", hex: "#09090b", finish: "matte", accentHex: "#22c55e" }
    ],
    components: [
      {
        id: "step-0",
        title: "01. Disassembled Blueprint",
        subTitle: "EV Module Explosion",
        assemblyPercentage: 0,
        description: "Quad electric motors, liquid-cooled battery spine, and aerocover modules suspended in precision formation.",
        highlights: [
          "Axial Flux Quad Motor Matrix",
          "Structural Cell-to-Chassis Pack",
          "Wireless 350kW Induction Pad",
          "Regenerative Braking Coils"
        ],
        specs: [
          { label: "Voltage Architecture", value: "800V Silicon Carbide" },
          { label: "Battery Capacity", value: "115 kWh Solid-State" },
          { label: "Peak Charging Speed", value: "10-80% in 11 Mins" }
        ],
        cameraPosition: [6, 4, 7],
        cameraTarget: [0, 0, 0],
        explodedPartOffset: {
          chassis: [0, -1.2, 0],
          powertrain: [0, 0.9, 0],
          suspension: [1.8, -0.4, 0],
          wheels: [2.8, -0.8, 0],
          interior: [0, 1.8, 0],
          bodywork: [0, 3.2, 0],
          doors: [2.5, 2.5, 0],
          lights: [0, 3.8, 2.5]
        }
      },
      {
        id: "step-1",
        title: "02. Solid-State Battery Casing & Quad Motors",
        subTitle: "Structural Energy Core",
        assemblyPercentage: 20,
        description: "The structural battery casing doubles as the floor pan, drastically lowering the center of gravity while powering four independent wheel motors.",
        highlights: [
          "Direct Liquid Submersion Cooling",
          "Torque Vectoring 10,000 Micro-adjustments/sec",
          "Integrated Silicon Carbide Inverters",
          "Reinforced Titanium Bottom Shield"
        ],
        specs: [
          { label: "Center of Gravity", value: "340 mm from Ground" },
          { label: "Motor Efficiency", value: "97.4%" },
          { label: "Max Motor RPM", value: "22,000 RPM" }
        ],
        cameraPosition: [3.5, 2.2, 4.5],
        cameraTarget: [0, 0.2, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [1.5, 0.5, 0],
          wheels: [2.4, 0.2, 0],
          interior: [0, 1.6, 0],
          bodywork: [0, 2.8, 0],
          doors: [2.2, 2.2, 0],
          lights: [0, 3.2, 2.0]
        }
      },
      {
        id: "step-2",
        title: "03. Electromagnetic Suspension & Braking",
        subTitle: "Active Pitch & Roll Neutralization",
        assemblyPercentage: 40,
        description: "Electromagnetic actuators cancel body roll in milliseconds, while regenerative brake rotors reclaim up to 300kW under deceleration.",
        highlights: [
          "Zero-Roll Active Dampers",
          "3D Carbon Composite Brake Discs",
          "Predictive Road-Scanning Radar",
          "Brake-by-Wire Linear Feel"
        ],
        specs: [
          { label: "Regen Power", value: "300 kW Peak" },
          { label: "Response Time", value: "2 Milliseconds" },
          { label: "Suspension Travel", value: "90 mm Dynamic" }
        ],
        cameraPosition: [-3.2, 1.8, 3.2],
        cameraTarget: [-1.2, -0.2, 1.2],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [1.2, 0, 0],
          interior: [0, 1.2, 0],
          bodywork: [0, 2.2, 0],
          doors: [1.8, 1.8, 0],
          lights: [0, 2.6, 1.8]
        }
      },
      {
        id: "step-3",
        title: "04. Digital Cockpit & Augmented HUD",
        subTitle: "Futuristic Command Hub",
        assemblyPercentage: 60,
        description: "A curved 32-inch OLED panel spans the dashboard with holographic projection windscreen HUD and capacitive haptic steering yoke.",
        highlights: [
          "Augmented Reality Windshield HUD",
          "Haptic Feedback Capacitive Touch Control",
          "Vegan Microfiber & Recycled Alcantara",
          "Bespoke Spatial Audio Array"
        ],
        specs: [
          { label: "Display Resolution", value: "6K Ultra Curved OLED" },
          { label: "AI Assistant", value: "Neural Voice Telemetry" },
          { label: "Cabin Air Filter", value: "HEPA Medical Grade" }
        ],
        cameraPosition: [0, 1.8, 2.2],
        cameraTarget: [0, 0.4, 0.2],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0.6, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 1.6, 0],
          doors: [1.5, 1.2, 0],
          lights: [0, 2.0, 1.5]
        }
      },
      {
        id: "step-4",
        title: "05. Aero Blades & Butterfly Doors",
        subTitle: "Smooth Wind Flow & Scissoring Canopy",
        assemblyPercentage: 80,
        description: "Seamless aerodynamic bodywork snaps into place, eliminating door handles for drag reduction while butterfly doors lift gracefully.",
        highlights: [
          "Camera Side Mirrors with OLED Monitors",
          "Flush Automatic Door Actuation",
          "Active Rear Diffuser Flaps",
          "Polycarbonate Panoramic Glass Roof"
        ],
        specs: [
          { label: "Drag Coefficient", value: "0.20 Cd" },
          { label: "Door Actuation", value: "Electro-Hydraulic Servo" },
          { label: "Roof Material", value: "Electrochromic Tinting Glass" }
        ],
        cameraPosition: [4.2, 2.5, 3.8],
        cameraTarget: [0, 0.3, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0.2, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 0, 0],
          doors: [0.6, 0.6, 0],
          lights: [0, 0.8, 0.8]
        }
      },
      {
        id: "step-5",
        title: "06. Aero Turbine Wheels & Holographic Light Bar",
        subTitle: "100% Assembled Electric Hypercar",
        assemblyPercentage: 100,
        description: "Aerodynamic carbon turbine wheels install, bringing the Spectre E-GT to life with glowing neon light signatures and silent power.",
        highlights: [
          "Active Carbon Aerodynamic Wheel Covers",
          "Holographic LED Front & Rear Light Strip",
          "Underbody Ground-Effect Illumination",
          "Acoustic Electric Motor Sound Generator"
        ],
        specs: [
          { label: "Total Power", value: "1,400 HP Electric" },
          { label: "Range Estimate", value: "720 km" },
          { label: "Status", value: "Assembled & Fully Operational" }
        ],
        cameraPosition: [4.8, 1.6, 4.2],
        cameraTarget: [0, 0.1, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 0, 0],
          doors: [0, 0, 0],
          lights: [0, 0, 0]
        }
      }
    ]
  },
  {
    id: "aeterna-vision-roadster",
    name: "AETERNA Vision Roadster",
    tagline: "Pure Open-Top Freedom, Twin-Turbo V8 Hybrid & Crafted Luxury",
    category: "Open Roadster",
    price: "$3,120,000",
    topSpeed: "360 km/h (223 mph)",
    acceleration: "0-100 km/h in 2.1s",
    horsepower: "1,150 HP V8 Hybrid",
    torque: "1,100 Nm",
    weight: "1,420 kg",
    rangeOrFuel: "610 km Hybrid Range",
    description: "An open-air masterpiece celebrating pure driving emotion. Features a flat-plane V8 twin-turbo paired with dual front electric axle torque vectoring.",
    primaryColor: "#f8fafc",
    availableColors: [
      { id: "pearl", name: "Frosted Pearl White", hex: "#f8fafc", finish: "matte", accentHex: "#dc2626" },
      { id: "bronze", name: "Rose Gold Bronze", hex: "#78350f", finish: "metallic", accentHex: "#fde047" },
      { id: "azure", name: "Monaco Azure", hex: "#0284c7", finish: "gloss", accentHex: "#38bdf8" },
      { id: "onyx", name: "Onyx Midnight", hex: "#111827", finish: "gloss", accentHex: "#e11d48" }
    ],
    components: [
      {
        id: "step-0",
        title: "01. Disassembled Roadster Frame",
        subTitle: "Open-Air Blueprint",
        assemblyPercentage: 0,
        description: "Carbon tub, twin-turbo V8 powertrain, double speed dome fairings, and open cockpit elements ready for assembly.",
        highlights: [
          "T-Bar Carbon Structural Frame",
          "4.0L Twin-Turbo Flat-Plane V8",
          "Dual Front E-Motors",
          "Integrated Speedster Fairings"
        ],
        specs: [
          { label: "Tub Weight", value: "112 kg" },
          { label: "Roof Style", value: "Speedster Open Concept" },
          { label: "Hybrid Boost", value: "220 HP Front Axle" }
        ],
        cameraPosition: [6, 4, 7],
        cameraTarget: [0, 0, 0],
        explodedPartOffset: {
          chassis: [0, -1.2, 0],
          powertrain: [0, 0.8, -0.5],
          suspension: [1.8, -0.4, 0],
          wheels: [2.8, -0.8, 0],
          interior: [0, 1.8, 0],
          bodywork: [0, 3.2, 0],
          doors: [2.5, 2.5, 0],
          lights: [0, 3.8, 2.5]
        }
      },
      {
        id: "step-1",
        title: "02. Twin-Turbo V8 Engine & Hybrid Axle",
        subTitle: "Sub-Screaming Revs & E-Boost",
        assemblyPercentage: 20,
        description: "The 4.0L twin-turbo flat-plane V8 pairs with dual electric motors to deliver instant throttle pickup and high-RPM crescendo.",
        highlights: [
          "Hot-V Turbocharger Placement",
          "Titanium Top-Exit Exhaust Pipes",
          "Dual Clutch 7-Speed Transmission",
          "Direct Injection 350 Bar"
        ],
        specs: [
          { label: "Engine Rev Limit", value: "9,000 RPM" },
          { label: "Exhaust Sound", value: "High Pitch V8 Screamer" },
          { label: "Combined Output", value: "1,150 HP" }
        ],
        cameraPosition: [3.5, 2.2, 4.5],
        cameraTarget: [0, 0.2, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [1.5, 0.5, 0],
          wheels: [2.4, 0.2, 0],
          interior: [0, 1.6, 0],
          bodywork: [0, 2.8, 0],
          doors: [2.2, 2.2, 0],
          lights: [0, 3.2, 2.0]
        }
      },
      {
        id: "step-2",
        title: "03. Active Wishbone & Carbon Ceramics",
        subTitle: "Precision Handling Matrix",
        assemblyPercentage: 40,
        description: "Forged aluminum suspension arms lock onto active pushrod dampers, delivering road-car comfort with race-car apex velocity.",
        highlights: [
          "Active Roll Compensation",
          "Floating Brake Calipers with Ceramic Rotor",
          "Center-Lock Titanium Hubs",
          "Electronic Differential Vectoring"
        ],
        specs: [
          { label: "Front Track Width", value: "1,720 mm" },
          { label: "Brake Material", value: "Carbon-Silicon Carbide" },
          { label: "Lateral Grip", value: "1.95 G" }
        ],
        cameraPosition: [-3.2, 1.8, 3.2],
        cameraTarget: [-1.2, -0.2, 1.2],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [1.2, 0, 0],
          interior: [0, 1.2, 0],
          bodywork: [0, 2.2, 0],
          doors: [1.8, 1.8, 0],
          lights: [0, 2.6, 1.8]
        }
      },
      {
        id: "step-3",
        title: "04. Open-Air Tuscan Leather Cabin",
        subTitle: "Unfiltered Open-Air Sensory Experience",
        assemblyPercentage: 60,
        description: "Hand-stitched Crimson Tuscan leather and raw milled aluminum steering gear install into the open cockpit.",
        highlights: [
          "Weather-Resistant Treated Nappa Leather",
          "Tactile Mechanical Watch Dial Gauge Cluster",
          "Custom Wind Deflector Fairings",
          "Heated & Ventilated Headrest Air Scarf"
        ],
        specs: [
          { label: "Cabin Weather Rating", value: "IP65 Weather Seal" },
          { label: "Gauges", value: "Swiss Horology Machined Analog" },
          { label: "Cockpit Noise Control", value: "Aero Wind Guide Stream" }
        ],
        cameraPosition: [0, 1.8, 2.2],
        cameraTarget: [0, 0.4, 0.2],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0.6, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 1.6, 0],
          doors: [1.5, 1.2, 0],
          lights: [0, 2.0, 1.5]
        }
      },
      {
        id: "step-4",
        title: "05. Speedster Fairings & Sculpted Shell",
        subTitle: "Dual Buttress Aero & Low-Slung Silhouette",
        assemblyPercentage: 80,
        description: "Dual aerodynamic buttresses lower behind the driver headrests, channeling high-velocity airflow away from the occupants.",
        highlights: [
          "Integrated Rollover Protection Structure",
          "Low Windscreen Visor Glass",
          "Carbon Aero Side Skirts",
          "Dual Exit Top Engine Heat Extractor"
        ],
        specs: [
          { label: "Air Turbulence Reduction", value: "78% Cabin Stability" },
          { label: "Body Panels", value: "Autoclaved Dry Carbon" },
          { label: "Visual Profile", value: "Ultra Low Speedster Silhouette" }
        ],
        cameraPosition: [4.2, 2.5, 3.8],
        cameraTarget: [0, 0.3, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0.2, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 0, 0],
          doors: [0.6, 0.6, 0],
          lights: [0, 0.8, 0.8]
        }
      },
      {
        id: "step-5",
        title: "06. Diamond-Cut Alloys & Quad Laser Blades",
        subTitle: "Complete Assembled Roadster",
        assemblyPercentage: 100,
        description: "Diamond-cut multi-spoke wheels lock into place as quad laser blade lights illuminate, completing the Vision Roadster.",
        highlights: [
          "21/22-inch Staggered Forged Alloy Wheels",
          "Vertical Matrix Laser Headlight Blades",
          "Active Rear Air Diffuser",
          "Exposed Engine Glass Window Bay"
        ],
        specs: [
          { label: "Total Output", value: "1,150 HP" },
          { label: "Status", value: "Ready for Open Road Ignition" },
          { label: "Top Speed", value: "360 km/h" }
        ],
        cameraPosition: [4.8, 1.6, 4.2],
        cameraTarget: [0, 0.1, 0],
        explodedPartOffset: {
          chassis: [0, 0, 0],
          powertrain: [0, 0, 0],
          suspension: [0, 0, 0],
          wheels: [0, 0, 0],
          interior: [0, 0, 0],
          bodywork: [0, 0, 0],
          doors: [0, 0, 0],
          lights: [0, 0, 0]
        }
      }
    ]
  }
];
