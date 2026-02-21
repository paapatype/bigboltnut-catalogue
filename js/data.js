// BigBoltNut Product Data — Full Catalogue: ~65 Products across 6 Categories
const PRODUCTS = [
  // ========================================================================
  // HEADED BOLTS — High Tensile (10)
  // ========================================================================
  {
    id: "HB-001", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M16-8.8",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M16", grade: "8.8", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 40, max: 300 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Power Plant"], weight: 0.152, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-002", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M20-10.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M20", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "Zinc", lengthRange: { min: 50, max: 400 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Railway", "Power Plant"], weight: 0.245, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-003", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M24-12.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M24", grade: "12.9", material: "Alloy Steel", standard: "DIN 933",
    coating: "Plain", lengthRange: { min: 60, max: 500 },
    tensileStrength: 1220, proofLoad: 970, hardness: "39-44 HRC",
    applications: ["Oil & Gas", "Marine"], weight: 0.427, threadType: "Full", shapeType: "hex-bolt"
  },
  {
    id: "HB-004", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M24-8.8",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M24", grade: "8.8", material: "Carbon Steel", standard: "ASTM A325",
    coating: "HDG", lengthRange: { min: 60, max: 500 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Water Treatment"], weight: 0.410, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-005", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M30-10.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M30", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 80, max: 600 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy", "Power Plant", "Railway"], weight: 0.810, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-006", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M36-10.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M36", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 100, max: 700 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy", "Oil & Gas"], weight: 1.420, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-007", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M36-12.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M36", grade: "12.9", material: "Alloy Steel", standard: "ASTM A490",
    coating: "Plain", lengthRange: { min: 100, max: 700 },
    tensileStrength: 1220, proofLoad: 970, hardness: "39-44 HRC",
    applications: ["Oil & Gas", "Marine", "Power Plant"], weight: 1.380, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-008", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M42-10.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M42", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "Zinc", lengthRange: { min: 120, max: 800 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Power Plant", "Water Treatment"], weight: 2.250, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-009", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M48-8.8",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M48", grade: "8.8", material: "Carbon Steel", standard: "ASTM A325",
    coating: "HDG", lengthRange: { min: 140, max: 900 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Railway", "Water Treatment"], weight: 3.410, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-010", name: "Hex Bolt - High Tensile", productCode: "HB-HT-M48-12.9",
    category: "headed-bolts", subcategory: "high-tensile",
    diameter: "M48", grade: "12.9", material: "Alloy Steel", standard: "DIN 933",
    coating: "Plain", lengthRange: { min: 140, max: 900 },
    tensileStrength: 1220, proofLoad: 970, hardness: "39-44 HRC",
    applications: ["Oil & Gas", "Marine"], weight: 3.350, threadType: "Full", shapeType: "hex-bolt"
  },

  // ========================================================================
  // HEADED BOLTS — HV (2)
  // ========================================================================
  {
    id: "HB-011", name: "HV Hex Bolt", productCode: "HB-HV-M20-10.9",
    category: "headed-bolts", subcategory: "hv",
    diameter: "M20", grade: "10.9", material: "Alloy Steel", standard: "DIN 6914",
    coating: "HDG", lengthRange: { min: 50, max: 300 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Steel Structure", "Power Plant"], weight: 0.260, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-012", name: "HV Hex Bolt", productCode: "HB-HV-M24-10.9",
    category: "headed-bolts", subcategory: "hv",
    diameter: "M24", grade: "10.9", material: "Alloy Steel", standard: "DIN 6914",
    coating: "HDG", lengthRange: { min: 60, max: 400 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Steel Structure", "Railway"], weight: 0.450, threadType: "Partial", shapeType: "hex-bolt"
  },

  // ========================================================================
  // HEADED BOLTS — Structural (2)
  // ========================================================================
  {
    id: "HB-013", name: "Structural Hex Bolt", productCode: "HB-ST-M24-A325",
    category: "headed-bolts", subcategory: "structural",
    diameter: "M24", grade: "8.8", material: "Carbon Steel", standard: "ASTM A325",
    coating: "HDG", lengthRange: { min: 50, max: 400 },
    tensileStrength: 830, proofLoad: 635, hardness: "25-34 HRC",
    applications: ["Steel Structure", "Power Plant"], weight: 0.440, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-014", name: "Structural Hex Bolt", productCode: "HB-ST-M30-A490",
    category: "headed-bolts", subcategory: "structural",
    diameter: "M30", grade: "10.9", material: "Alloy Steel", standard: "ASTM A490",
    coating: "Plain", lengthRange: { min: 80, max: 500 },
    tensileStrength: 1040, proofLoad: 830, hardness: "33-38 HRC",
    applications: ["Steel Structure", "Oil & Gas"], weight: 0.860, threadType: "Partial", shapeType: "hex-bolt"
  },

  // ========================================================================
  // HEADED BOLTS — Stainless (2)
  // ========================================================================
  {
    id: "HB-015", name: "Hex Bolt - Stainless Steel", productCode: "HB-SS-M16-A2-70",
    category: "headed-bolts", subcategory: "stainless",
    diameter: "M16", grade: "A2-70", material: "SS304", standard: "DIN 931",
    coating: "Plain", lengthRange: { min: 30, max: 200 },
    tensileStrength: 700, proofLoad: 450, hardness: "70 HRB",
    applications: ["Marine", "Water Treatment", "Food Processing"], weight: 0.148, threadType: "Partial", shapeType: "hex-bolt"
  },
  {
    id: "HB-016", name: "Hex Bolt - Stainless Steel", productCode: "HB-SS-M24-A4-80",
    category: "headed-bolts", subcategory: "stainless",
    diameter: "M24", grade: "A4-80", material: "SS316", standard: "DIN 933",
    coating: "Plain", lengthRange: { min: 50, max: 300 },
    tensileStrength: 800, proofLoad: 600, hardness: "80 HRB",
    applications: ["Marine", "Oil & Gas", "Chemical Plant"], weight: 0.425, threadType: "Full", shapeType: "hex-bolt"
  },

  // ========================================================================
  // HEADED BOLTS — T-Bolt (1)
  // ========================================================================
  {
    id: "HB-017", name: "T-Bolt", productCode: "TB-M20-8.8",
    category: "headed-bolts", subcategory: "t-bolt",
    diameter: "M20", grade: "8.8", material: "Carbon Steel", standard: "DIN 787",
    coating: "Zinc", lengthRange: { min: 60, max: 200 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Steel Structure", "Railway"], weight: 0.310, threadType: "Full", shapeType: "t-bolt"
  },

  // ========================================================================
  // HEADED BOLTS — 12-Point (1)
  // ========================================================================
  {
    id: "HB-018", name: "12-Point Flange Bolt", productCode: "12P-M16-10.9",
    category: "headed-bolts", subcategory: "twelve-point",
    diameter: "M16", grade: "10.9", material: "Alloy Steel", standard: "DIN 34800",
    coating: "Zinc", lengthRange: { min: 40, max: 200 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Power Plant", "Oil & Gas"], weight: 0.165, threadType: "Partial", shapeType: "twelve-point-bolt"
  },

  // ========================================================================
  // STUD BOLTS — Full Thread (4)
  // ========================================================================
  {
    id: "SB-001", name: "Stud Bolt - Full Thread", productCode: "SB-FT-M16-B7",
    category: "stud-bolts", subcategory: "full-thread",
    diameter: "M16", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 60, max: 300 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Power Plant", "Chemical Plant"], weight: 0.135, threadType: "Full", shapeType: "stud-bolt"
  },
  {
    id: "SB-002", name: "Stud Bolt - Full Thread", productCode: "SB-FT-M20-B7",
    category: "stud-bolts", subcategory: "full-thread",
    diameter: "M20", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 80, max: 400 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Power Plant"], weight: 0.210, threadType: "Full", shapeType: "stud-bolt"
  },
  {
    id: "SB-003", name: "Stud Bolt - Full Thread", productCode: "SB-FT-M24-B7",
    category: "stud-bolts", subcategory: "full-thread",
    diameter: "M24", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Zinc", lengthRange: { min: 100, max: 500 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Chemical Plant"], weight: 0.360, threadType: "Full", shapeType: "stud-bolt"
  },
  {
    id: "SB-004", name: "Stud Bolt - Full Thread", productCode: "SB-FT-M30-B7",
    category: "stud-bolts", subcategory: "full-thread",
    diameter: "M30", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 120, max: 600 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Power Plant", "Chemical Plant"], weight: 0.580, threadType: "Full", shapeType: "stud-bolt"
  },

  // ========================================================================
  // STUD BOLTS — Double End (3)
  // ========================================================================
  {
    id: "SB-005", name: "Double End Stud Bolt", productCode: "SB-DE-M20-B7",
    category: "stud-bolts", subcategory: "double-end",
    diameter: "M20", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "HDG", lengthRange: { min: 100, max: 400 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Power Plant"], weight: 0.220, threadType: "Partial", shapeType: "stud-bolt"
  },
  {
    id: "SB-006", name: "Double End Stud Bolt", productCode: "SB-DE-M24-B7",
    category: "stud-bolts", subcategory: "double-end",
    diameter: "M24", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 120, max: 500 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Chemical Plant"], weight: 0.380, threadType: "Partial", shapeType: "stud-bolt"
  },
  {
    id: "SB-007", name: "Double End Stud Bolt", productCode: "SB-DE-M36-B7",
    category: "stud-bolts", subcategory: "double-end",
    diameter: "M36", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "HDG", lengthRange: { min: 150, max: 700 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Power Plant"], weight: 1.280, threadType: "Partial", shapeType: "stud-bolt"
  },

  // ========================================================================
  // STUD BOLTS — Reduced Shank (2)
  // ========================================================================
  {
    id: "SB-008", name: "Reduced Shank Stud", productCode: "SB-RS-M24-B7",
    category: "stud-bolts", subcategory: "reduced-shank",
    diameter: "M24", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 100, max: 500 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Power Plant"], weight: 0.320, threadType: "Partial", shapeType: "stud-bolt"
  },
  {
    id: "SB-009", name: "Reduced Shank Stud", productCode: "SB-RS-M30-B7",
    category: "stud-bolts", subcategory: "reduced-shank",
    diameter: "M30", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Zinc", lengthRange: { min: 120, max: 600 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Power Plant", "Chemical Plant"], weight: 0.520, threadType: "Partial", shapeType: "stud-bolt"
  },

  // ========================================================================
  // STUD BOLTS — Blade Stud (1)
  // ========================================================================
  {
    id: "SB-010", name: "Blade Stud Bolt", productCode: "SB-BL-M20-B7",
    category: "stud-bolts", subcategory: "blade",
    diameter: "M20", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 80, max: 300 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Wind Energy", "Power Plant"], weight: 0.195, threadType: "Full", shapeType: "stud-bolt"
  },

  // ========================================================================
  // STUD BOLTS — Hub Bolt (2)
  // ========================================================================
  {
    id: "SB-011", name: "Hub Bolt", productCode: "SB-HB-M24-10.9",
    category: "stud-bolts", subcategory: "hub",
    diameter: "M24", grade: "10.9", material: "Alloy Steel", standard: "DIN 939",
    coating: "HDG", lengthRange: { min: 80, max: 300 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy", "Power Plant"], weight: 0.390, threadType: "Partial", shapeType: "stud-bolt"
  },
  {
    id: "SB-012", name: "Hub Bolt", productCode: "SB-HB-M30-10.9",
    category: "stud-bolts", subcategory: "hub",
    diameter: "M30", grade: "10.9", material: "Alloy Steel", standard: "DIN 939",
    coating: "HDG", lengthRange: { min: 100, max: 400 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy"], weight: 0.620, threadType: "Partial", shapeType: "stud-bolt"
  },

  // ========================================================================
  // STUD BOLTS — Threaded Rod (2)
  // ========================================================================
  {
    id: "SB-013", name: "Threaded Rod", productCode: "TR-M16-8.8",
    category: "stud-bolts", subcategory: "threaded-rod",
    diameter: "M16", grade: "8.8", material: "Carbon Steel", standard: "DIN 976",
    coating: "HDG", lengthRange: { min: 1000, max: 3000 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Steel Structure", "Water Treatment"], weight: 1.580, threadType: "Full", shapeType: "threaded-rod"
  },
  {
    id: "SB-014", name: "Threaded Rod", productCode: "TR-M24-B7",
    category: "stud-bolts", subcategory: "threaded-rod",
    diameter: "M24", grade: "B7", material: "Alloy Steel", standard: "ASTM A193",
    coating: "Plain", lengthRange: { min: 1000, max: 3000 },
    tensileStrength: 860, proofLoad: 720, hardness: "28-35 HRC",
    applications: ["Oil & Gas", "Chemical Plant"], weight: 3.550, threadType: "Full", shapeType: "threaded-rod"
  },

  // ========================================================================
  // HEX NUTS — Standard (5)
  // ========================================================================
  {
    id: "HN-001", name: "Hex Nut", productCode: "HN-M16-8",
    category: "hex-nuts", subcategory: "hex-nut",
    diameter: "M16", grade: "8", material: "Carbon Steel", standard: "DIN 934",
    coating: "HDG", lengthRange: { min: 13, max: 13 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Steel Structure"], weight: 0.032, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "HN-002", name: "Hex Nut", productCode: "HN-M20-10",
    category: "hex-nuts", subcategory: "hex-nut",
    diameter: "M20", grade: "10", material: "Alloy Steel", standard: "DIN 934",
    coating: "Zinc", lengthRange: { min: 16, max: 16 },
    tensileStrength: 1040, proofLoad: 830, hardness: "26-36 HRC",
    applications: ["Power Plant", "Railway"], weight: 0.055, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "HN-003", name: "Hex Nut", productCode: "HN-M24-8",
    category: "hex-nuts", subcategory: "hex-nut",
    diameter: "M24", grade: "8", material: "Carbon Steel", standard: "DIN 934",
    coating: "HDG", lengthRange: { min: 19, max: 19 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Steel Structure"], weight: 0.094, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "HN-004", name: "Hex Nut", productCode: "HN-M30-10",
    category: "hex-nuts", subcategory: "hex-nut",
    diameter: "M30", grade: "10", material: "Alloy Steel", standard: "DIN 934",
    coating: "Plain", lengthRange: { min: 24, max: 24 },
    tensileStrength: 1040, proofLoad: 830, hardness: "26-36 HRC",
    applications: ["Oil & Gas", "Power Plant"], weight: 0.185, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "HN-005", name: "Hex Nut", productCode: "HN-M36-8",
    category: "hex-nuts", subcategory: "hex-nut",
    diameter: "M36", grade: "8", material: "Carbon Steel", standard: "DIN 934",
    coating: "HDG", lengthRange: { min: 29, max: 29 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Railway"], weight: 0.320, threadType: "Full", shapeType: "hex-nut"
  },

  // ========================================================================
  // HEX NUTS — Heavy Hex (5)
  // ========================================================================
  {
    id: "HN-006", name: "Heavy Hex Nut", productCode: "HHN-M20-2H",
    category: "hex-nuts", subcategory: "heavy-hex-nut",
    diameter: "M20", grade: "2H", material: "Carbon Steel", standard: "ASTM A194",
    coating: "HDG", lengthRange: { min: 20, max: 20 },
    tensileStrength: 830, proofLoad: 620, hardness: "24-38 HRC",
    applications: ["Oil & Gas", "Power Plant"], weight: 0.075, threadType: "Full", shapeType: "heavy-hex-nut"
  },
  {
    id: "HN-007", name: "Heavy Hex Nut", productCode: "HHN-M24-2H",
    category: "hex-nuts", subcategory: "heavy-hex-nut",
    diameter: "M24", grade: "2H", material: "Carbon Steel", standard: "ASTM A194",
    coating: "Plain", lengthRange: { min: 24, max: 24 },
    tensileStrength: 830, proofLoad: 620, hardness: "24-38 HRC",
    applications: ["Oil & Gas", "Chemical Plant"], weight: 0.130, threadType: "Full", shapeType: "heavy-hex-nut"
  },
  {
    id: "HN-008", name: "Heavy Hex Nut", productCode: "HHN-M30-2H",
    category: "hex-nuts", subcategory: "heavy-hex-nut",
    diameter: "M30", grade: "2H", material: "Carbon Steel", standard: "ASTM A194",
    coating: "HDG", lengthRange: { min: 30, max: 30 },
    tensileStrength: 830, proofLoad: 620, hardness: "24-38 HRC",
    applications: ["Power Plant", "Oil & Gas"], weight: 0.255, threadType: "Full", shapeType: "heavy-hex-nut"
  },
  {
    id: "HN-009", name: "Heavy Hex Nut", productCode: "HHN-M36-2H",
    category: "hex-nuts", subcategory: "heavy-hex-nut",
    diameter: "M36", grade: "2H", material: "Carbon Steel", standard: "ASTM A194",
    coating: "Plain", lengthRange: { min: 36, max: 36 },
    tensileStrength: 830, proofLoad: 620, hardness: "24-38 HRC",
    applications: ["Oil & Gas", "Power Plant", "Chemical Plant"], weight: 0.450, threadType: "Full", shapeType: "heavy-hex-nut"
  },
  {
    id: "HN-010", name: "Heavy Hex Nut", productCode: "HHN-M42-2H",
    category: "hex-nuts", subcategory: "heavy-hex-nut",
    diameter: "M42", grade: "2H", material: "Carbon Steel", standard: "ASTM A194",
    coating: "HDG", lengthRange: { min: 42, max: 42 },
    tensileStrength: 830, proofLoad: 620, hardness: "24-38 HRC",
    applications: ["Power Plant", "Water Treatment"], weight: 0.720, threadType: "Full", shapeType: "heavy-hex-nut"
  },

  // ========================================================================
  // LOCK NUTS — Nylon Insert (3)
  // ========================================================================
  {
    id: "LN-001", name: "Nylon Insert Lock Nut", productCode: "NLN-M16-8",
    category: "lock-nuts", subcategory: "nylon-insert",
    diameter: "M16", grade: "8", material: "Carbon Steel", standard: "DIN 985",
    coating: "Zinc", lengthRange: { min: 16, max: 16 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Railway"], weight: 0.034, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "LN-002", name: "Nylon Insert Lock Nut", productCode: "NLN-M20-10",
    category: "lock-nuts", subcategory: "nylon-insert",
    diameter: "M20", grade: "10", material: "Alloy Steel", standard: "DIN 985",
    coating: "Zinc", lengthRange: { min: 20, max: 20 },
    tensileStrength: 1040, proofLoad: 830, hardness: "26-36 HRC",
    applications: ["Railway", "Power Plant"], weight: 0.060, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "LN-003", name: "Nylon Insert Lock Nut", productCode: "NLN-M24-8",
    category: "lock-nuts", subcategory: "nylon-insert",
    diameter: "M24", grade: "8", material: "Carbon Steel", standard: "DIN 985",
    coating: "HDG", lengthRange: { min: 24, max: 24 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Wind Energy", "Steel Structure"], weight: 0.100, threadType: "Full", shapeType: "hex-nut"
  },

  // ========================================================================
  // LOCK NUTS — Prevailing Torque (3)
  // ========================================================================
  {
    id: "LN-004", name: "Prevailing Torque Lock Nut", productCode: "PTN-M20-10",
    category: "lock-nuts", subcategory: "prevailing-torque",
    diameter: "M20", grade: "10", material: "Alloy Steel", standard: "DIN 980",
    coating: "Zinc", lengthRange: { min: 18, max: 18 },
    tensileStrength: 1040, proofLoad: 830, hardness: "26-36 HRC",
    applications: ["Railway", "Power Plant", "Wind Energy"], weight: 0.058, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "LN-005", name: "Prevailing Torque Lock Nut", productCode: "PTN-M24-10",
    category: "lock-nuts", subcategory: "prevailing-torque",
    diameter: "M24", grade: "10", material: "Alloy Steel", standard: "DIN 980",
    coating: "Plain", lengthRange: { min: 22, max: 22 },
    tensileStrength: 1040, proofLoad: 830, hardness: "26-36 HRC",
    applications: ["Power Plant", "Oil & Gas"], weight: 0.098, threadType: "Full", shapeType: "hex-nut"
  },
  {
    id: "LN-006", name: "Prevailing Torque Lock Nut", productCode: "PTN-M30-10",
    category: "lock-nuts", subcategory: "prevailing-torque",
    diameter: "M30", grade: "10", material: "Alloy Steel", standard: "DIN 980",
    coating: "HDG", lengthRange: { min: 28, max: 28 },
    tensileStrength: 1040, proofLoad: 830, hardness: "26-36 HRC",
    applications: ["Wind Energy", "Railway"], weight: 0.190, threadType: "Full", shapeType: "hex-nut"
  },

  // ========================================================================
  // WASHERS — Flat (4)
  // ========================================================================
  {
    id: "WS-001", name: "Flat Washer", productCode: "FW-M16-HV",
    category: "washers", subcategory: "flat-washer",
    diameter: "M16", grade: "HV", material: "Carbon Steel", standard: "DIN 6916",
    coating: "HDG", lengthRange: { min: 3, max: 3 },
    tensileStrength: 0, proofLoad: 0, hardness: "32-40 HRC",
    applications: ["Wind Energy", "Steel Structure"], weight: 0.024, threadType: "N/A", shapeType: "washer"
  },
  {
    id: "WS-002", name: "Flat Washer", productCode: "FW-M20-HV",
    category: "washers", subcategory: "flat-washer",
    diameter: "M20", grade: "HV", material: "Carbon Steel", standard: "DIN 6916",
    coating: "HDG", lengthRange: { min: 4, max: 4 },
    tensileStrength: 0, proofLoad: 0, hardness: "32-40 HRC",
    applications: ["Wind Energy", "Steel Structure", "Power Plant"], weight: 0.042, threadType: "N/A", shapeType: "washer"
  },
  {
    id: "WS-003", name: "Flat Washer", productCode: "FW-M24-HV",
    category: "washers", subcategory: "flat-washer",
    diameter: "M24", grade: "HV", material: "Carbon Steel", standard: "DIN 6916",
    coating: "Plain", lengthRange: { min: 4, max: 4 },
    tensileStrength: 0, proofLoad: 0, hardness: "32-40 HRC",
    applications: ["Steel Structure", "Railway"], weight: 0.064, threadType: "N/A", shapeType: "washer"
  },
  {
    id: "WS-004", name: "Flat Washer", productCode: "FW-M30-HV",
    category: "washers", subcategory: "flat-washer",
    diameter: "M30", grade: "HV", material: "Carbon Steel", standard: "DIN 6916",
    coating: "HDG", lengthRange: { min: 4, max: 4 },
    tensileStrength: 0, proofLoad: 0, hardness: "32-40 HRC",
    applications: ["Wind Energy", "Power Plant"], weight: 0.098, threadType: "N/A", shapeType: "washer"
  },

  // ========================================================================
  // WASHERS — Spring (4)
  // ========================================================================
  {
    id: "WS-005", name: "Spring Washer", productCode: "SW-M16",
    category: "washers", subcategory: "spring-washer",
    diameter: "M16", grade: "8.8", material: "Carbon Steel", standard: "DIN 127",
    coating: "Zinc", lengthRange: { min: 3.5, max: 3.5 },
    tensileStrength: 0, proofLoad: 0, hardness: "44-51 HRC",
    applications: ["Power Plant", "Railway"], weight: 0.010, threadType: "N/A", shapeType: "spring-washer"
  },
  {
    id: "WS-006", name: "Spring Washer", productCode: "SW-M20",
    category: "washers", subcategory: "spring-washer",
    diameter: "M20", grade: "8.8", material: "Carbon Steel", standard: "DIN 127",
    coating: "Zinc", lengthRange: { min: 4, max: 4 },
    tensileStrength: 0, proofLoad: 0, hardness: "44-51 HRC",
    applications: ["Power Plant", "Railway", "Wind Energy"], weight: 0.018, threadType: "N/A", shapeType: "spring-washer"
  },
  {
    id: "WS-007", name: "Spring Washer", productCode: "SW-M24",
    category: "washers", subcategory: "spring-washer",
    diameter: "M24", grade: "8.8", material: "Carbon Steel", standard: "DIN 127",
    coating: "Plain", lengthRange: { min: 5, max: 5 },
    tensileStrength: 0, proofLoad: 0, hardness: "44-51 HRC",
    applications: ["Oil & Gas", "Steel Structure"], weight: 0.032, threadType: "N/A", shapeType: "spring-washer"
  },
  {
    id: "WS-008", name: "Spring Washer", productCode: "SW-M30",
    category: "washers", subcategory: "spring-washer",
    diameter: "M30", grade: "8.8", material: "Carbon Steel", standard: "DIN 127",
    coating: "HDG", lengthRange: { min: 6, max: 6 },
    tensileStrength: 0, proofLoad: 0, hardness: "44-51 HRC",
    applications: ["Wind Energy", "Power Plant"], weight: 0.058, threadType: "N/A", shapeType: "spring-washer"
  },

  // ========================================================================
  // FOUNDATION BOLTS — Standard (5)
  // ========================================================================
  {
    id: "FB-001", name: "Foundation Bolt", productCode: "FB-STD-M24-8.8",
    category: "foundation-bolts", subcategory: "standard",
    diameter: "M24", grade: "8.8", material: "Carbon Steel", standard: "IS 5624",
    coating: "HDG", lengthRange: { min: 300, max: 1200 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Steel Structure", "Power Plant"], weight: 1.850, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-002", name: "Foundation Bolt", productCode: "FB-STD-M30-8.8",
    category: "foundation-bolts", subcategory: "standard",
    diameter: "M30", grade: "8.8", material: "Carbon Steel", standard: "IS 5624",
    coating: "HDG", lengthRange: { min: 400, max: 1500 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Steel Structure", "Power Plant", "Water Treatment"], weight: 3.200, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-003", name: "Foundation Bolt", productCode: "FB-STD-M36-8.8",
    category: "foundation-bolts", subcategory: "standard",
    diameter: "M36", grade: "8.8", material: "Carbon Steel", standard: "IS 5624",
    coating: "HDG", lengthRange: { min: 500, max: 2000 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Steel Structure", "Power Plant"], weight: 5.600, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-004", name: "Foundation Bolt", productCode: "FB-STD-M42-8.8",
    category: "foundation-bolts", subcategory: "standard",
    diameter: "M42", grade: "8.8", material: "Carbon Steel", standard: "IS 5624",
    coating: "HDG", lengthRange: { min: 600, max: 2500 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Power Plant", "Water Treatment"], weight: 8.400, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-005", name: "Foundation Bolt", productCode: "FB-STD-M48-8.8",
    category: "foundation-bolts", subcategory: "standard",
    diameter: "M48", grade: "8.8", material: "Carbon Steel", standard: "IS 5624",
    coating: "HDG", lengthRange: { min: 800, max: 3000 },
    tensileStrength: 800, proofLoad: 580, hardness: "22-32 HRC",
    applications: ["Power Plant", "Steel Structure"], weight: 12.100, threadType: "Partial", shapeType: "foundation-bolt"
  },

  // ========================================================================
  // FOUNDATION BOLTS — Windmill (4)
  // ========================================================================
  {
    id: "FB-006", name: "Windmill Foundation Bolt", productCode: "FB-WM-M36-10.9",
    category: "foundation-bolts", subcategory: "windmill",
    diameter: "M36", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 1000, max: 4000 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy"], weight: 8.200, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-007", name: "Windmill Foundation Bolt", productCode: "FB-WM-M42-10.9",
    category: "foundation-bolts", subcategory: "windmill",
    diameter: "M42", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 1200, max: 5000 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy"], weight: 12.500, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-008", name: "Windmill Foundation Bolt", productCode: "FB-WM-M48-10.9",
    category: "foundation-bolts", subcategory: "windmill",
    diameter: "M48", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 1500, max: 6000 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy"], weight: 18.300, threadType: "Partial", shapeType: "foundation-bolt"
  },
  {
    id: "FB-009", name: "Windmill Foundation Bolt", productCode: "FB-WM-M56-10.9",
    category: "foundation-bolts", subcategory: "windmill",
    diameter: "M56", grade: "10.9", material: "Alloy Steel", standard: "DIN 931",
    coating: "HDG", lengthRange: { min: 2000, max: 7000 },
    tensileStrength: 1040, proofLoad: 830, hardness: "32-39 HRC",
    applications: ["Wind Energy"], weight: 26.500, threadType: "Partial", shapeType: "foundation-bolt"
  }
];

// Standards cross-reference map
const STANDARDS_MAP = {
  "DIN 931":    { astm: "ASTM A325", bs: "BS 1768", iso: "ISO 4014" },
  "DIN 933":    { astm: "ASTM A325", bs: "BS 1768", iso: "ISO 4017" },
  "DIN 934":    { iso: "ISO 4032", astm: "ASTM A563" },
  "DIN 6914":   { astm: "ASTM A490", bs: "BS 4395", iso: "ISO 7411" },
  "DIN 6916":   { iso: "ISO 7091", astm: "ASTM F436" },
  "DIN 985":    { iso: "ISO 10511" },
  "DIN 980":    { iso: "ISO 7042" },
  "DIN 127":    { iso: "ISO 7090", bs: "BS 4464" },
  "DIN 787":    { iso: "ISO 299" },
  "DIN 939":    { iso: "ISO 4026" },
  "DIN 976":    { iso: "ISO 4032", astm: "ASTM A193" },
  "DIN 34800":  { iso: "ISO 10642" },
  "ASTM A325":  { din: "DIN 931", bs: "BS 1768", iso: "ISO 4014" },
  "ASTM A490":  { din: "DIN 6914", bs: "BS 4395", iso: "ISO 7411" },
  "ASTM A193":  { din: "DIN 976", iso: "ISO 3506" },
  "ASTM A194":  { din: "DIN 934", iso: "ISO 4033" },
  "ASTM F436":  { din: "DIN 6916", iso: "ISO 7091" },
  "IS 5624":    { iso: "ISO 898" }
};

// Filter options derived from product data — 6 dimensions
function buildFilterOptions(products) {
  const dims = ['diameter', 'grade', 'standard', 'coating', 'material', 'application'];
  const sets = {};
  dims.forEach(d => { sets[d] = new Set(); });

  products.forEach(p => {
    sets.diameter.add(p.diameter);
    sets.grade.add(p.grade);
    sets.standard.add(p.standard);
    sets.coating.add(p.coating);
    sets.material.add(p.material);
    if (p.applications) p.applications.forEach(a => sets.application.add(a));
  });

  const opts = {};
  opts.diameter = [...sets.diameter].sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
  opts.grade = [...sets.grade].sort((a, b) => {
    const na = parseFloat(a), nb = parseFloat(b);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return a.localeCompare(b);
  });
  opts.standard = [...sets.standard].sort();
  opts.coating = [...sets.coating].sort();
  opts.material = [...sets.material].sort();
  opts.application = [...sets.application].sort();
  return opts;
}
