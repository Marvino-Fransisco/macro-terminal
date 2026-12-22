export const SECTORS = [
  { code: "NoDur", name: "Consumer staples", examples: "Food, drinks, clothing, tobacco" },
  { code: "Durbl", name: "Consumer durables", examples: "Cars, TVs, furniture, appliances" },
  { code: "Manuf", name: "Manufacturing", examples: "Machinery, trucks, planes, paper" },
  { code: "Enrgy", name: "Energy", examples: "Oil, gas and coal" },
  { code: "Chems", name: "Chemicals", examples: "Chemicals and related products" },
  { code: "BusEq", name: "Technology", examples: "Computers, software, electronics" },
  { code: "Telcm", name: "Telecom and TV", examples: "Phone and television companies" },
  { code: "Utils", name: "Utilities", examples: "Power, gas and water" },
  { code: "Shops", name: "Retail", examples: "Shops, wholesale, repair services" },
  { code: "Hlth", name: "Health care", examples: "Drugs, medical equipment, care" },
  { code: "Money", name: "Financials", examples: "Banks, insurers, real estate finance" },
  { code: "Other", name: "Everything else", examples: "Mining, building, transport, hotels" },
] as const;

export const SECTOR_CODES: readonly string[] = SECTORS.map(({ code }) => code);
