import type { ProductTypeSizeGuide } from "./types";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL", "4XL"] as const;

export const PRODUCT_TYPE_SIZE_GUIDES: ProductTypeSizeGuide[] = [
  {
    id: "mens-polo-shirts",
    label: "Mens Polo Shirts",
    measurementLabels: [
      { key: "A", label: "Chest Size" },
      { key: "B", label: "Length" },
    ],
    measureInstruction: {
      title: "How to measure your chest",
      text: "Measure the chest around the fullest part, placing the tape under the arms.",
    },
    illustration: "polo",
    tables: [
      {
        title: "To Fit Chest (inches)",
        titleCm: "To Fit Chest (cm)",
        rows: [
          { brand: "FOTL", values: ["N/A", "36-38", "38-40", "40-42", "44-46", "46-48", "N/A", "N/A"] },
          { brand: "Uneek", values: ["36", "38", "40", "42/44", "46", "48", "50/52", "54"] },
          { brand: "Gildan", values: ["34-36", "36-38", "38-40", "42-44", "44-46", "48-50", "N/A", "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: ["N/A", "91-97", "97-102", "102-107", "112-117", "117-122", "N/A", "N/A"] },
          { brand: "Uneek", values: [91, 97, 102, 107, 117, 122, 127, 137] },
          { brand: "Gildan", values: ["86-91", "91-97", "97-102", "107-112", "112-117", "122-127", "N/A", "N/A"] },
        ],
      },
      {
        title: "Actual Chest Measures (inches)",
        titleCm: "Actual Chest Measures (cm)",
        rows: [
          { brand: "FOTL", values: ["N/A", 39.4, 42.5, 45.7, 48.8, 52, "N/A", "N/A"] },
          { brand: "Uneek", values: [40, 41, 44, 46, 48, 52, 54, 60] },
          { brand: "Gildan", values: [36, 38, 42, 46, 51, 56, "N/A", "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: ["N/A", 100, 108, 116, 124, 132, "N/A", "N/A"] },
          { brand: "Uneek", values: [102, 104, 112, 117, 122, 132, 137, 152] },
          { brand: "Gildan", values: [91, 97, 107, 117, 129, 141, "N/A", "N/A"] },
        ],
      },
      {
        title: "Actual Length (inches)",
        titleCm: "Actual Length (cm)",
        rows: [
          { brand: "FOTL", values: ["N/A", 28, 28.7, 29.5, 30.3, 31.1, "N/A", "N/A"] },
          { brand: "Uneek", values: [24, 27.5, 28.5, 30, 30, 31, 32.5, 32.5] },
          { brand: "Gildan", values: [29, 29, 30, 30, 33, 33, "N/A", "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: ["N/A", 71, 73, 75, 77, 79, "N/A", "N/A"] },
          { brand: "Uneek", values: [61, 70, 72, 76, 77, 79, 83, 83] },
          { brand: "Gildan", values: [74, 74, 77, 77, 83, 83, "N/A", "N/A"] },
        ],
      },
    ],
  },
  {
    id: "mens-t-shirts",
    label: "Mens T Shirts",
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    measurementLabels: [
      { key: "A", label: "Chest Size" },
      { key: "B", label: "Length" },
    ],
    measureInstruction: {
      title: "How to measure your chest",
      text: "Measure the chest around the fullest part, placing the tape under the arms.",
    },
    illustration: "t-shirt",
    tables: [
      {
        title: "To Fit Chest (inches)",
        titleCm: "To Fit Chest (cm)",
        rows: [
          { brand: "FOTL", values: [36, "38-40", 42, 44, "46-48", "50-52"] },
          { brand: "Gildan", values: ["34-36", "38-40", 42, 44, "46-48", "50-52"] },
          { brand: "Stedman", values: ["36-38", "38-40", "40-42", "42-44", "44-46", "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [91, "97-102", 107, 112, "117-122", "127-132"] },
          { brand: "Gildan", values: ["86-91", "97-102", 107, 112, "117-122", "127-132"] },
          { brand: "Stedman", values: ["91-97", "97-102", "102-107", "107-112", "112-117", "N/A"] },
        ],
      },
      {
        title: "Actual Chest Measures (inches)",
        titleCm: "Actual Chest Measures (cm)",
        rows: [
          { brand: "FOTL", values: [38.2, 42.1, 44.1, 48, 52, 55.9] },
          { brand: "Gildan", values: [36.2, 40.2, 44.1, 48, 52, 55.9] },
          { brand: "Stedman", values: [40.25, 42.25, 44, 46, 48.75, "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [97, 107, 112, 122, 132, 142] },
          { brand: "Gildan", values: [92, 102, 112, 122, 132, 142] },
          { brand: "Stedman", values: [102, 107, 112, 117, 124, "N/A"] },
        ],
      },
      {
        title: "Actual Length (inches)",
        titleCm: "Actual Length (cm)",
        rows: [
          { brand: "FOTL", values: [27.4, 28.3, 29.3, 30.3, 30.9, 31.5] },
          { brand: "Gildan", values: [28, 29.1, 29.9, 31.1, 31.9, 33.1] },
          { brand: "Stedman", values: [27, 28, 29, 30, 30.5, "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [69.5, 72, 74.5, 77, 78.5, 80] },
          { brand: "Gildan", values: [71, 74, 76, 79, 81, 84] },
          { brand: "Stedman", values: [69, 71, 74, 76, 77, "N/A"] },
        ],
      },
    ],
  },
  {
    id: "womens-polo-shirts",
    label: "Womens Polo Shirts",
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    measurementLabels: [
      { key: "A", label: "Chest Size" },
      { key: "B", label: "Length" },
    ],
    measureInstruction: {
      title: "How to measure your chest",
      text: "Measure the chest around the fullest part, placing the tape under the arms.",
    },
    illustration: "polo",
    tables: [
      {
        title: "Ladies Size",
        titleCm: "Ladies Size",
        rows: [
          { brand: "FOTL", values: [8, 10, 12, 14, 16, 18, "N/A"] },
          { brand: "Gildan", values: [8, 10, 12, 14, 16, 18, "N/A"] },
          { brand: "Uneek", values: [8, 10, 12, 14, 16, 18, 20] },
        ],
      },
      {
        title: "To Fit Chest (inches)",
        titleCm: "To Fit Chest (cm)",
        rows: [
          { brand: "Gildan", values: [30, "32-34", 36, 38, "40-42", "44-48", "N/A"] },
        ],
        rowsCm: [
          { brand: "Gildan", values: [76, "81-88", 91, 97, "102-107", "112-122", "N/A"] },
        ],
      },
      {
        title: "Actual Chest Measures (inches)",
        titleCm: "Actual Chest Measures (cm)",
        rows: [
          { brand: "FOTL", values: [33.1, 35, 37, 39, 40.9, 42.9, "N/A"] },
          { brand: "Gildan", values: [32.5, 36, 39.5, 44, 48, 52, "N/A"] },
          { brand: "Uneek", values: [33, 35, 37, 39, 45, 47, 49] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [84, 89, 94, 99, 104, 109, "N/A"] },
          { brand: "Gildan", values: [83, 91, 100, 112, 122, 132, "N/A"] },
          { brand: "Uneek", values: [84, 89, 94, 99, 114, 119, 124] },
        ],
      },
      {
        title: "Actual Length (inches)",
        titleCm: "Actual Length (cm)",
        rows: [
          { brand: "FOTL", values: [24, 24.4, 24.8, 25.2, 25.6, 26, "N/A"] },
          { brand: "Gildan", values: [24.5, 25.5, 26.5, 27.5, 28.5, 29, "N/A"] },
          { brand: "Uneek", values: [22, 22.75, 24, 25.75, 26.5, 27.5, 28] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [61, 62, 63, 64, 65, 66, "N/A"] },
          { brand: "Gildan", values: [62, 65, 67, 70, 72, 74, "N/A"] },
          { brand: "Uneek", values: [56, 58, 61, 65, 67, 70, 71] },
        ],
      },
    ],
  },
  {
    id: "womens-t-shirts",
    label: "Womens T Shirts",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    measurementLabels: [
      { key: "A", label: "Chest Size" },
      { key: "B", label: "Length" },
    ],
    measureInstruction: {
      title: "How to measure your chest",
      text: "Measure the chest around the fullest part, placing the tape under the arms.",
    },
    illustration: "t-shirt",
    tables: [
      {
        title: "Ladies Size",
        titleCm: "Ladies Size",
        rows: [
          { brand: "Uneek", values: ["N/A", "8-10", "12-14", "16-18", "N/A", "N/A"] },
          { brand: "Gildan", values: ["N/A", 10, 12, 14, 16, 18] },
        ],
      },
      {
        title: "To Fit Chest (inches)",
        titleCm: "To Fit Chest (cm)",
        rows: [
          { brand: "FOTL", values: ["26-28", "28-30", 30, "32-34", "34-36", "N/A"] },
          { brand: "Uneek", values: ["N/A", "30-32", "32-34", "34-36", "N/A", "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: ["66-71", "71-76", 76, "81-86", "86-91", "N/A"] },
          { brand: "Uneek", values: ["N/A", "76-81", "81-86", "86-91", "N/A", "N/A"] },
        ],
      },
      {
        title: "Actual Chest Measures (inches)",
        titleCm: "Actual Chest Measures (cm)",
        rows: [
          { brand: "FOTL", values: [30.7, 32.7, 34.6, 36.6, 38.6, "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [78, 83, 88, 93, 98, "N/A"] },
        ],
      },
      {
        title: "Actual Length (inches)",
        titleCm: "Actual Length (cm)",
        rows: [
          { brand: "FOTL", values: [22.4, 22.8, 23.2, 23.6, 24, "N/A"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [57, 58, 59, 60, 61, "N/A"] },
        ],
      },
    ],
  },
  {
    id: "sweatshirts",
    label: "Sweatshirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
    measurementLabels: [
      { key: "A", label: "Chest Size" },
      { key: "B", label: "Length" },
    ],
    measureInstruction: {
      title: "How to measure your chest",
      text: "Measure the chest around the fullest part, placing the tape under the arms.",
    },
    illustration: "t-shirt",
    tables: [
      {
        title: "To Fit Chest (inches)",
        titleCm: "To Fit Chest (cm)",
        rows: [
          { brand: "FOTL", values: [36, "38-40", 42, "44-46", "47-49"] },
          { brand: "Gildan", values: ["36-38", "40-42", "44-46", "48-50", "52-54"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [91, "97-102", 107, "112-117", "119-124"] },
          { brand: "Gildan", values: ["91-97", "102-107", "112-117", "122-127", "132-137"] },
        ],
      },
      {
        title: "Actual Chest Measures (inches)",
        titleCm: "Actual Chest Measures (cm)",
        rows: [
          { brand: "FOTL", values: [40.2, 44.1, 48, 50, 53.9] },
          { brand: "Gildan", values: [40.2, 44.1, 48, 52, 55.9] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [102, 112, 122, 127, 137] },
          { brand: "Gildan", values: [102, 112, 122, 132, 142] },
        ],
      },
      {
        title: "Actual Length (inches)",
        titleCm: "Actual Length (cm)",
        rows: [
          { brand: "FOTL", values: [26.4, 27.4, 28.9, 30.3, 31.5] },
          { brand: "Gildan", values: [27.2, 28, 29.1, 29.9, 31.1] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [67, 69.5, 73.5, 77, 80] },
          { brand: "Gildan", values: [69, 71, 74, 76, 79] },
        ],
      },
    ],
  },
  {
    id: "hoodies",
    label: "Hoodies",
    sizes: ["S", "M", "L", "XL", "XXL"],
    measurementLabels: [
      { key: "A", label: "Chest Size" },
      { key: "B", label: "Length" },
    ],
    measureInstruction: {
      title: "How to measure your chest",
      text: "Measure the chest around the fullest part, placing the tape under the arms.",
    },
    illustration: "t-shirt",
    tables: [
      {
        title: "To Fit Chest (inches)",
        titleCm: "To Fit Chest (cm)",
        rows: [
          { brand: "FOTL", values: [36, "38-40", 42, 44, "46-48"] },
          { brand: "Gildan", values: ["34-36", "38-40", "42-44", "46-48", "50-52"] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [91, "97-102", 107, 112, "117-122"] },
          { brand: "Gildan", values: ["86-91", "97-102", "107-112", "117-122", "127-132"] },
        ],
      },
      {
        title: "Actual Chest Measures (inches)",
        titleCm: "Actual Chest Measures (cm)",
        rows: [
          { brand: "FOTL", values: [40.2, 44.1, 48, 50, 53.9] },
          { brand: "Gildan", values: [40.2, 44.1, 48, 52, 55.9] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [102, 112, 122, 127, 137] },
          { brand: "Gildan", values: [102, 112, 122, 132, 142] },
        ],
      },
      {
        title: "Actual Length (inches)",
        titleCm: "Actual Length (cm)",
        rows: [
          { brand: "FOTL", values: [26.4, 27.4, 28.9, 30.3, 31.5] },
          { brand: "Gildan", values: [26, 27.2, 28, 29.1, 29.9] },
        ],
        rowsCm: [
          { brand: "FOTL", values: [67, 69.5, 73.5, 77, 80] },
          { brand: "Gildan", values: [66, 69, 71, 74, 76] },
        ],
      },
    ],
  },
];

export { SIZES };
