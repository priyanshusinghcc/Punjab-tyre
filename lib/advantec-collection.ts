// Advantec Wheels catalogue, from the Advantec Wheels price sheet supplied by the store (Dec 2026).
// MRP is for a set of 4 wheels. Only customer-facing fields are kept from the sheet.
// Images: /public/images/advantec (640px) and /t (240px thumbnails), cut from the same sheet.

export type AdvantecSize = { rim: number; width: string; pcd: string[]; offset: number; mrp: number };
export type AdvantecFinish = { name: string; img: string; sizes: AdvantecSize[] };
export type AdvantecDesign = { name: string; series: string; finishes: AdvantecFinish[] };

export const ADVANTEC_IMG = (f: string) => `/images/advantec/${f}`;
export const ADVANTEC_THUMB = (f: string) => `/images/advantec/t/${f}`;

export const ADVANTEC_DESIGNS: AdvantecDesign[] = [
 {
  "name": "Sapphire",
  "series": "Q",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "sapphire-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 45000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "sapphire-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 45000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "sapphire-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 45000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "sapphire-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 45000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "sapphire-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 45000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "sapphire-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "sapphire-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "sapphire-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "sapphire-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "sapphire-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "sapphire-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "sapphire-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "sapphire-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "sapphire-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "sapphire-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "sapphire-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "sapphire-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "sapphire-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "sapphire-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "sapphire-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 30,
      "mrp": 37500
     }
    ]
   }
  ]
 },
 {
  "name": "Black Widow",
  "series": "Q",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "black-widow-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "black-widow-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "black-widow-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "black-widow-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "black-widow-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "black-widow-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "black-widow-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "black-widow-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "black-widow-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "black-widow-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "black-widow-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "black-widow-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "black-widow-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "black-widow-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "black-widow-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "black-widow-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "black-widow-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "black-widow-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "black-widow-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "black-widow-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "4x100",
       "4x108"
      ],
      "offset": 25,
      "mrp": 47500
     }
    ]
   }
  ]
 },
 {
  "name": "Titan",
  "series": "P",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "titan-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "titan-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "titan-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "titan-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "titan-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 55000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "titan-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "titan-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "titan-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "titan-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "titan-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "titan-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "titan-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "titan-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "titan-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "titan-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "titan-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "titan-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "titan-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "titan-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "titan-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 33,
      "mrp": 47500
     }
    ]
   }
  ]
 },
 {
  "name": "Spyder",
  "series": "P",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "spyder-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 55000
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "spyder-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 55000
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "spyder-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 55000
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "spyder-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 55000
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "spyder-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 45000
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 55000
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "spyder-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "spyder-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "spyder-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "spyder-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "spyder-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "spyder-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "spyder-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "spyder-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "spyder-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "spyder-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "spyder-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "spyder-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "spyder-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "spyder-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "spyder-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 16,
      "width": "7.0",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 20,
      "mrp": 37500
     },
     {
      "rim": 17,
      "width": "7.5",
      "pcd": [
       "5x100",
       "5x108",
       "5x112",
       "5x114.3"
      ],
      "offset": 25,
      "mrp": 47500
     },
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     }
    ]
   }
  ]
 },
 {
  "name": "Katana",
  "series": "PX",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "katana-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 75000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "katana-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 75000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "katana-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 75000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "katana-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 75000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "katana-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 75000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "katana-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "katana-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "katana-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "katana-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "katana-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "katana-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "katana-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "katana-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "katana-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "katana-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "katana-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "katana-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "katana-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "katana-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "katana-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 19,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3",
       "5x120",
       "5x127",
       "5x130",
       "5x139.7"
      ],
      "offset": 27.5,
      "mrp": 67500
     }
    ]
   }
  ]
 },
 {
  "name": "Kohinoor",
  "series": "PX",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "kohinoor-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 85000
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 105000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "kohinoor-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 85000
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 105000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "kohinoor-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 85000
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 105000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "kohinoor-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 85000
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 105000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "kohinoor-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 65000
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 85000
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 105000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "kohinoor-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "kohinoor-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "kohinoor-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "kohinoor-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "kohinoor-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "kohinoor-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "kohinoor-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "kohinoor-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "kohinoor-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "kohinoor-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "kohinoor-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "kohinoor-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "kohinoor-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "kohinoor-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "kohinoor-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 30,
      "mrp": 57500
     },
     {
      "rim": 20,
      "width": "9.5",
      "pcd": [
       "5x108",
       "5x110",
       "5x112",
       "5x114.3"
      ],
      "offset": 35,
      "mrp": 77500
     },
     {
      "rim": 22,
      "width": "10.5",
      "pcd": [
       "5x108",
       "5x112",
       "5x114.3",
       "5x120"
      ],
      "offset": 35,
      "mrp": 97500
     }
    ]
   }
  ]
 },
 {
  "name": "Spartan",
  "series": "H",
  "finishes": [
   {
    "name": "EP Clear Blaze Red",
    "img": "spartan-ep-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Electric Lime",
    "img": "spartan-ep-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Nebula Blue",
    "img": "spartan-ep-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Radiant Gold",
    "img": "spartan-ep-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "EP Clear Sheen Silver",
    "img": "spartan-ep-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 65000
     }
    ]
   },
   {
    "name": "MC Clear Starlight Black",
    "img": "spartan-mc-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "MC Clear Cosmic Grey",
    "img": "spartan-mc-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Blaze Red",
    "img": "spartan-fp-clear-blaze-red.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Cosmic Grey",
    "img": "spartan-fp-clear-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Electric Lime",
    "img": "spartan-fp-clear-electric-lime.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Lustrous Bronze",
    "img": "spartan-fp-clear-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Nebula Blue",
    "img": "spartan-fp-clear-nebula-blue.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Neon Black",
    "img": "spartan-fp-clear-neon-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Radiant Gold",
    "img": "spartan-fp-clear-radiant-gold.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Sheen Silver",
    "img": "spartan-fp-clear-sheen-silver.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Clear Starlight Black",
    "img": "spartan-fp-clear-starlight-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Cosmic Grey",
    "img": "spartan-fp-frost-cosmic-grey.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Lustrous Bronze",
    "img": "spartan-fp-frost-lustrous-bronze.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Radiant Gold",
    "img": "spartan-fp-frost-radiant-gold.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   },
   {
    "name": "FP Frost Starlight Black",
    "img": "spartan-fp-frost-starlight-black.webp",
    "sizes": [
     {
      "rim": 18,
      "width": "8.0",
      "pcd": [
       "6x130",
       "6x139.7"
      ],
      "offset": 10,
      "mrp": 57500
     }
    ]
   }
  ]
 }
];
