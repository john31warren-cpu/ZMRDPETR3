export type SizeColumn = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "XXXL" | "4XL";

export type SizeChartRow = {
  brand: string;
  values: (string | number)[];
};

export type ProductTypeSizeGuide = {
  id: string;
  label: string;
  /** Measurement labels for the illustration (e.g. A - Chest Size, B - Length) */
  measurementLabels: { key: string; label: string }[];
  /** Instruction for measuring (e.g. chest) */
  measureInstruction: {
    title: string;
    text: string;
  };
  /** Optional size columns override (e.g. ["S","M","L","XL","XXL","XXXL"]) */
  sizes?: string[];
  /** Tables: each has a title and rows (brand + values per size) */
  tables: {
    title: string;
    titleCm?: string;
    rows: SizeChartRow[];
    /** CM-specific data; when useCm and rowsCm present, use instead of rows */
    rowsCm?: SizeChartRow[];
  }[];
  /** SVG path or component for the product illustration */
  illustration?: "polo" | "t-shirt" | "jacket" | "hoodie";
};
