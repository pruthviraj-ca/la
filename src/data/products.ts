export type Product = {
  name: string;
  badge?: string;
  description: string;
  thickness: string[];
  applications: string[];
  highlights: string[];
};

export type ProductCatalog = Record<
  string,
  {
    label: string;
    items: Product[];
  }
>;

export const productCatalog: ProductCatalog = {
  plywood: {
    label: "Plywood",
    items: [
      {
        name: "MR Eco & Gold Grade",
        badge: "Moisture Resistant",
        description:
          "Premium-grade plywood crafted from eco-friendly timber and fortified with Power Seal adhesive plus ATBS termite shield. Built to endure six boiling/drying cycles without swelling.",
        thickness: ["4mm", "6mm", "9mm", "12mm", "16mm", "19mm", "25mm"],
        applications: ["Partitions & paneling", "Furniture carcasses", "False ceilings", "Interior décor", "Musical instruments"],
        highlights: [
          "Vacuum-impregnated anti-termite + borer protection",
          "Hydro Shield technology stabilizes cores in humid climates",
          "Calibrated veneers eliminate warping, blisters, and gaps",
        ],
      },
      {
        name: "MR Value – Accurate 16mm",
        badge: "Calibrated Core",
        description:
          "True 16mm plywood with ±0.2mm tolerance. BWP-type resin and GLT preservation deliver marine-grade bonding and fungal resistance.",
        thickness: ["16mm"],
        applications: ["Modular kitchens", "Vehicle flooring", "Cabinet carcasses", "Laminate pressing lines", "Ship building"],
        highlights: [
          "Tenderized veneers route cleanly for CNC grooves",
          "BWP resin locks layers for high screw-holding strength",
          "Power Seal adhesive integrated through the core",
        ],
      },
      {
        name: "BWP Elite & Prime 710",
        badge: "IS 710:2010",
        description:
          "Boiling Water Proof plywood engineered from selected hardwood species. Outperforms IS 710 norms across MOR, MOE, tensile and glue-shear metrics.",
        thickness: ["4mm", "6mm", "9mm", "12mm", "16mm", "19mm", "25mm"],
        applications: ["Outdoor furniture", "Kitchen cabinets", "Marine fit-outs", "Wet area cladding"],
        highlights: [
          "Fireguard Tech delays flame spread by 45+ minutes",
          "Low smoke + CO output for safer evacuations",
          "360° safety principle prevents delamination during humidity cycles",
        ],
      },
      {
        name: "Fireguard FR Ply",
        badge: "Fire Retardant",
        description:
          "Proprietary fire-retardant chemicals are pressure infused and surface coated, delivering self-extinguishing plywood that keeps its natural finish intact.",
        thickness: ["12mm", "16mm", "19mm", "25mm"],
        applications: ["Auditoriums", "Transit terminals", "High-rise lobbies", "Data centers"],
        highlights: [
          "Flame spread index < 40, with self-extinguishing faces",
          "Reduced toxic gas generation and carbon monoxide exposure",
          "Weather-resistant surface coat paired with treated core",
        ],
      },
    ],
  },
  blockboard: {
    label: "Blockboard",
    items: [
      {
        name: "QuadraGuard Blockboard",
        badge: "Warp Free",
        description:
          "4-stage QuadraGuard manufacturing delivers balanced construction with finger-jointed cores, ensuring doors and partitions remain true.",
        thickness: ["19mm", "25mm", "30mm", "32mm"],
        applications: ["Swing & sliding doors", "Loft shutters", "Large partitions", "Window frames"],
        highlights: [
          "Kiln-seasoned ATBS treated timber strips",
          "Hot pressed with MR/BWP resin options",
          "Edge-band friendly calibration for seamless finishing",
        ],
      },
      {
        name: "Fireguard Blockboard",
        badge: "FR Rated",
        description:
          "Combines Fireguard resin with balanced lamination to meet stringent fire compartment norms without compromising aesthetics.",
        thickness: ["25mm", "30mm"],
        applications: ["Lift lobbies", "Hospitals", "High-occupancy corridors"],
        highlights: [
          "Low smoke formulation for safer escape routes",
          "Core sealed against warping in heat stress",
          "Surface coat retains texture post-clear finishes",
        ],
      },
    ],
  },
  doors: {
    label: "Doors",
    items: [
      {
        name: "Prestige Flush Doors",
        badge: "Ready-to-Finish",
        description:
          "Factory-pressed doors constructed with BWP stile-and-rail frames, double core infill, and calibrated skins for zero telegraphing.",
        thickness: ["30mm", "32mm", "35mm", "38mm"],
        applications: ["Residential entries", "Hotels", "Premium internal swing doors"],
        highlights: [
          "Quadraguard process locks every stile & rail",
          "Edge lipping supplied for hardware reinforcement",
          "Optional Fireguard + vision panel prep",
        ],
      },
      {
        name: "Designer Groove Doors",
        badge: "Custom Aesthetic",
        description:
          "CNC-ready skins teamed with MR Value core allow bespoke grooves and metallic inlays without chipping.",
        thickness: ["35mm"],
        applications: ["Statement entrances", "Clubhouses", "Corporate suites"],
        highlights: [
          "Tenderized core routes clean even on-site",
          "Sanded to 320 grit for instant stain or PU",
          "Hidden stile markers simplify hardware fitment",
        ],
      },
    ],
  },
  mdf: {
    label: "MDF",
    items: [
      {
        name: "Calibrated MDF Boards",
        badge: "Precision",
        description:
          "High-density MDF with ±0.15mm tolerance—ideal for membrane presses, lacquered finishes, and intricate routing.",
        thickness: ["6mm", "9mm", "12mm", "16mm", "18mm", "25mm"],
        applications: ["Membrane shutters", "CNC jali panels", "Retail fixtures"],
        highlights: [
          "Low formaldehyde (E1) emission",
          "Even fiber distribution prevents edge crumble",
          "Compatible with Hydro Shield coatings",
        ],
      },
      {
        name: "Router-Friendly HD MDF",
        badge: "High Density",
        description:
          "High-density MDF for ornate profiles; accepts Foil, PVC, or PU without fiber raising.",
        thickness: ["12mm", "16mm", "18mm"],
        applications: ["Classic profile shutters", "Decor columns", "Cornices"],
        highlights: [
          "Moisture-balanced for dimensional stability",
          "Uniform bonding ensures chip-free routing",
          "Available in Fireguard variant on request",
        ],
      },
    ],
  },
  laminates: {
    label: "Laminates",
    items: [
      {
        name: "Designer Laminates",
        badge: "0.8 / 1mm",
        description:
          "Stylish laminates with various textures, metallics, and mirror-matte finishes—perfect for modern interiors.",
        thickness: ["0.8mm", "1mm"],
        applications: ["Furniture surfaces", "Wall cladding", "Door skins", "Decor accents"],
        highlights: [
          "Scratch-resistant overlay with UV shield",
          "Post-formable grade option",
          "Antimicrobial treatment available for healthcare",
        ],
      },
      {
        name: "Compact Exterior Laminate",
        badge: "UV Stable",
        description:
          "Double-hardened laminates for façades and balcony cladding. Resists delamination under direct sun.",
        thickness: ["6mm", "8mm", "10mm"],
        applications: ["Rainscreen façades", "Balustrades", "Restroom cubicles"],
        highlights: [
          "Weather-resistant resins",
          "Self-supporting core with concealed fixing groove",
          "Available in Fireguard grade for egress corridors",
        ],
      },
    ],
  },
  pvc: {
    label: "PVC Foam Boards",
    items: [
      {
        name: "Rigid PVC Boards",
        badge: "Lead-Free",
        description:
          "Closed-cell PVC boards that machine like wood yet remain waterproof—ideal for wet-area cabinetry.",
        thickness: ["5mm", "8mm", "12mm", "18mm", "25mm"],
        applications: ["Bathroom cabinets", "Retail signage", "Laser-cut décor"],
        highlights: [
          "Termite proof and rust proof",
          "Accepts laminate, paint, or direct digital print",
          "Low-density core eases handling and installation",
        ],
      },
    ],
  },
  particle: {
    label: "Particle Boards",
    items: [
      {
        name: "Engineered Particle Boards",
        badge: "Lightweight",
        description:
          "Economic boards pressed from selected wood particles, offering stability and versatility for furniture and paneling.",
        thickness: ["4mm", "6mm", "9mm", "12mm", "16mm", "19mm", "25mm"],
        applications: ["Office & home furniture", "Decor panels", "Shelving", "Partitions"],
        highlights: [
          "Available in pre-laminated décor range",
          "ATBS treatment resists borer infestation",
          "Calibrated sanding for seamless edge banding",
        ],
      },
    ],
  },
  timber: {
    label: "Timber",
    items: [
      {
        name: "Sustainably Sourced Timber",
        badge: "Agro Forestry",
        description:
          "Hand-curated hardwood and plantation species with natural grains for premium furniture and structural accents.",
        thickness: ["Custom sizes"],
        applications: ["Solid wood furniture", "Door & window frames", "Flooring", "Pergolas"],
        highlights: [
          "Traceable supply chain aligned with sustainability goals",
          "Kiln-dried for dimensional stability",
          "Compatible with Fireguard coating systems",
        ],
      },
    ],
  },
};

export type ProductCatalogKey = keyof typeof productCatalog;

export const productNavItems = Object.entries(productCatalog).map(([value, meta]) => ({
  value: value as ProductCatalogKey,
  label: meta.label,
  count: meta.items.length,
}));

