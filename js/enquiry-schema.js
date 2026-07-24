// GENERATED FILE — do not edit directly. Source: enquiry-schema.js (run `node generate.js` to regenerate).
window.ENQUIRY_SCHEMA = {
  "ENQUIRY_TYPES": [
    {
      "slug": "china-sourcing",
      "label": "China Product Sourcing",
      "detail": "Custom products, commercial goods, OEM or private label manufacturing.",
      "icon": "factory"
    },
    {
      "slug": "general-import-export",
      "label": "General Import / Export",
      "detail": "A trade shipment that doesn't fit the categories below.",
      "icon": "route"
    },
    {
      "slug": "corporate-procurement",
      "label": "Corporate / Government Procurement",
      "detail": "Tender-linked or bulk procurement for a company or public body.",
      "icon": "shield"
    },
    {
      "slug": "construction-materials",
      "label": "Construction Materials",
      "detail": "Steel, cement, tiles, sanitary ware, electrical materials and more.",
      "icon": "building"
    },
    {
      "slug": "machinery-equipment",
      "label": "Machinery or Equipment",
      "detail": "Industrial, construction, agricultural or mining machinery.",
      "icon": "gear"
    },
    {
      "slug": "vehicle-procurement",
      "label": "Vehicle Procurement",
      "detail": "Luxury, commercial, fleet or specialty vehicles.",
      "icon": "truck"
    },
    {
      "slug": "cargo-logistics",
      "label": "Cargo & Logistics",
      "detail": "Ocean, air, rail or road freight coordination only.",
      "icon": "ship"
    },
    {
      "slug": "ethiopia-export-product",
      "label": "Ethiopian Export Product",
      "detail": "Coffee, sesame, agricultural products or livestock from Ethiopia.",
      "icon": "leaf"
    },
    {
      "slug": "other",
      "label": "Other",
      "detail": "Anything not covered above — tell us in your own words.",
      "icon": "globe"
    }
  ],
  "BUYER_FIELDS": [
    {
      "name": "fullName",
      "label": "Full name",
      "type": "text",
      "required": true,
      "autocomplete": "name"
    },
    {
      "name": "companyName",
      "label": "Company name",
      "type": "text",
      "required": true,
      "autocomplete": "organization"
    },
    {
      "name": "email",
      "label": "Email",
      "type": "email",
      "required": true,
      "autocomplete": "email"
    },
    {
      "name": "phone",
      "label": "Phone (with country code)",
      "type": "tel",
      "required": true,
      "placeholder": "+971 5X XXX XXXX",
      "autocomplete": "tel"
    },
    {
      "name": "whatsapp",
      "label": "WhatsApp number (if different)",
      "type": "tel",
      "required": false,
      "placeholder": "+971 5X XXX XXXX"
    },
    {
      "name": "buyerCountry",
      "label": "Country",
      "type": "text",
      "required": true,
      "autocomplete": "country-name"
    },
    {
      "name": "preferredContact",
      "label": "Preferred contact method",
      "type": "select",
      "required": true,
      "options": [
        "Email",
        "Phone",
        "WhatsApp"
      ]
    }
  ],
  "CONDITIONAL_FIELDS": {
    "china-sourcing": [
      {
        "name": "productDescription",
        "label": "Product description",
        "type": "textarea",
        "required": true,
        "placeholder": "What are you looking to source or manufacture?"
      },
      {
        "name": "targetQuantity",
        "label": "Target quantity",
        "type": "text",
        "required": true,
        "placeholder": "e.g. 5,000 units, 2 x 40ft containers"
      },
      {
        "name": "targetUnitPrice",
        "label": "Target unit price (if known)",
        "type": "text",
        "required": false
      },
      {
        "name": "sampleRequired",
        "label": "Do you require samples before production?",
        "type": "select",
        "required": false,
        "options": [
          "Yes",
          "No",
          "Not sure yet"
        ]
      },
      {
        "name": "factoryAuditInterest",
        "label": "Interested in a factory audit or inspection?",
        "type": "select",
        "required": false,
        "options": [
          "Yes",
          "No",
          "Not sure yet"
        ]
      }
    ],
    "general-import-export": [
      {
        "name": "goodsDescription",
        "label": "Goods description",
        "type": "textarea",
        "required": true
      },
      {
        "name": "tradeDirection",
        "label": "Trade direction",
        "type": "select",
        "required": true,
        "options": [
          "Import",
          "Export",
          "Both"
        ]
      },
      {
        "name": "originCountry",
        "label": "Origin country",
        "type": "text",
        "required": true
      },
      {
        "name": "hsCode",
        "label": "HS code (if known)",
        "type": "text",
        "required": false
      }
    ],
    "corporate-procurement": [
      {
        "name": "procurementCategory",
        "label": "Procurement category",
        "type": "text",
        "required": true,
        "placeholder": "e.g. office fit-out materials, vehicle fleet, IT hardware"
      },
      {
        "name": "tenderReference",
        "label": "Tender / RFQ reference (if applicable)",
        "type": "text",
        "required": false
      },
      {
        "name": "budgetRangeProcurement",
        "label": "Approved budget range",
        "type": "text",
        "required": false
      },
      {
        "name": "deliveryDeadline",
        "label": "Required delivery deadline",
        "type": "text",
        "required": false
      }
    ],
    "construction-materials": [
      {
        "name": "materialType",
        "label": "Material type",
        "type": "multiselect",
        "required": true,
        "options": [
          "Steel",
          "Cement",
          "Tiles",
          "Sanitary ware",
          "Electrical materials",
          "Pipes",
          "HVAC systems",
          "Other"
        ]
      },
      {
        "name": "gradeStandard",
        "label": "Grade / standard required",
        "type": "text",
        "required": false
      },
      {
        "name": "materialQuantity",
        "label": "Quantity",
        "type": "text",
        "required": true,
        "placeholder": "e.g. 200 tonnes, 3,000 sqm"
      },
      {
        "name": "projectLocation",
        "label": "Project location",
        "type": "text",
        "required": true
      }
    ],
    "machinery-equipment": [
      {
        "name": "equipmentType",
        "label": "Equipment type",
        "type": "select",
        "required": true,
        "options": [
          "Industrial machinery",
          "Construction machinery",
          "Agricultural equipment",
          "Mining equipment",
          "Generators / compressors",
          "Forklifts / excavators / loaders",
          "Other"
        ]
      },
      {
        "name": "conditionPreference",
        "label": "Condition preference",
        "type": "select",
        "required": true,
        "options": [
          "New",
          "Used",
          "Refurbished",
          "No preference"
        ]
      },
      {
        "name": "equipmentQuantity",
        "label": "Quantity",
        "type": "text",
        "required": true
      },
      {
        "name": "inspectionRequired",
        "label": "Do you require condition inspection before purchase?",
        "type": "select",
        "required": false,
        "options": [
          "Yes",
          "No",
          "Not sure yet"
        ]
      }
    ],
    "vehicle-procurement": [
      {
        "name": "vehicleType",
        "label": "Vehicle type",
        "type": "select",
        "required": true,
        "options": [
          "Luxury vehicles",
          "Commercial vehicles",
          "SUVs / pickups",
          "Buses / trucks",
          "Specialty / heavy transport",
          "Mixed fleet"
        ]
      },
      {
        "name": "vehicleQuantity",
        "label": "Quantity",
        "type": "text",
        "required": true
      },
      {
        "name": "vehicleCondition",
        "label": "New or used",
        "type": "select",
        "required": true,
        "options": [
          "New",
          "Used",
          "Either"
        ]
      },
      {
        "name": "isFleetOrTender",
        "label": "Is this a fleet or tender order?",
        "type": "select",
        "required": false,
        "options": [
          "Yes",
          "No"
        ]
      }
    ],
    "cargo-logistics": [
      {
        "name": "freightMode",
        "label": "Freight mode",
        "type": "select",
        "required": true,
        "options": [
          "Ocean",
          "Air",
          "Rail",
          "Road",
          "Not sure yet"
        ]
      },
      {
        "name": "cargoType",
        "label": "Cargo type / description",
        "type": "text",
        "required": true
      },
      {
        "name": "originLocation",
        "label": "Origin",
        "type": "text",
        "required": true
      },
      {
        "name": "incoterm",
        "label": "Incoterm (if known)",
        "type": "text",
        "required": false,
        "placeholder": "e.g. FOB, CIF, EXW"
      },
      {
        "name": "estimatedWeightVolume",
        "label": "Estimated weight / volume",
        "type": "text",
        "required": false
      }
    ],
    "ethiopia-export-product": [
      {
        "name": "ethiopiaProductCategory",
        "label": "Product category",
        "type": "select",
        "required": true,
        "options": [
          "Coffee",
          "Sesame & other agricultural products",
          "Livestock"
        ]
      },
      {
        "name": "coffeeGrade",
        "label": "Grade preference",
        "type": "text",
        "required": false,
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Coffee"
        }
      },
      {
        "name": "coffeeProcessing",
        "label": "Processing method",
        "type": "select",
        "required": false,
        "options": [
          "Washed",
          "Natural",
          "Honey",
          "Not sure yet"
        ],
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Coffee"
        }
      },
      {
        "name": "coffeeForm",
        "label": "Green bean, roasted, or private label",
        "type": "select",
        "required": false,
        "options": [
          "Green bean",
          "Roasted",
          "Private label"
        ],
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Coffee"
        }
      },
      {
        "name": "agriProductType",
        "label": "Product type",
        "type": "select",
        "required": false,
        "options": [
          "Sesame",
          "Pulses",
          "Oilseeds",
          "Spices",
          "Fresh produce"
        ],
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Sesame & other agricultural products"
        }
      },
      {
        "name": "agriCertification",
        "label": "Organic certification required?",
        "type": "select",
        "required": false,
        "options": [
          "Yes",
          "No",
          "Not sure yet"
        ],
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Sesame & other agricultural products"
        }
      },
      {
        "name": "livestockProductType",
        "label": "Live cattle or processed meat",
        "type": "select",
        "required": false,
        "options": [
          "Live cattle",
          "Processed meat"
        ],
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Livestock"
        }
      },
      {
        "name": "livestockCertification",
        "label": "Certification required",
        "type": "select",
        "required": false,
        "options": [
          "Halal",
          "Other / not sure yet",
          "None required"
        ],
        "showIf": {
          "field": "ethiopiaProductCategory",
          "equals": "Livestock"
        }
      },
      {
        "name": "ethiopiaVolume",
        "label": "Target volume",
        "type": "text",
        "required": true,
        "placeholder": "e.g. 1 x 20ft container, 50 tonnes"
      }
    ],
    "other": [
      {
        "name": "otherDescription",
        "label": "Describe your requirement",
        "type": "textarea",
        "required": true
      },
      {
        "name": "otherCategory",
        "label": "Closest matching category (if any)",
        "type": "text",
        "required": false
      }
    ]
  },
  "COMMON_REQUIREMENT_FIELDS": [
    {
      "name": "destinationCountry",
      "label": "Destination country",
      "type": "text",
      "required": true
    },
    {
      "name": "targetTimeline",
      "label": "Target timeline",
      "type": "select",
      "required": true,
      "options": [
        "Within 30 days",
        "1-3 months",
        "3-6 months",
        "Flexible / not yet determined"
      ]
    },
    {
      "name": "budgetRange",
      "label": "Approximate budget range (optional)",
      "type": "text",
      "required": false
    },
    {
      "name": "additionalNotes",
      "label": "Additional notes",
      "type": "textarea",
      "required": false
    }
  ],
  "ATTACHMENT_LIMITS": {
    "maxFiles": 5,
    "maxFileBytes": 4194304,
    "maxTotalBytes": 8388608,
    "acceptedTypes": [
      ".pdf",
      ".jpg",
      ".jpeg",
      ".png",
      ".xlsx",
      ".xls",
      ".doc",
      ".docx"
    ]
  },
  "CONFIRMATION_FIELDS": [
    {
      "name": "agreeTerms",
      "label": "I confirm the information provided is accurate to the best of my knowledge and consent to be contacted by Zephyr Trading regarding this enquiry.",
      "type": "checkbox",
      "required": true
    },
    {
      "name": "marketingOptIn",
      "label": "I would like to receive occasional updates about Zephyr Trading's services.",
      "type": "checkbox",
      "required": false
    }
  ],
  "HONEYPOT_FIELD": "companyWebsite"
};
