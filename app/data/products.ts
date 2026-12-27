export type ProductCategory = "Lentils" | "Pulses";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  variety: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const products: Product[] = [
  {
    id: "red-lentils",
    name: "Red Lentils",
    category: "Lentils",
    variety: "Masoor · Football / King Red",
    description:
      "Whole red lentils with a warm color and mild, earthy taste. A dependable choice for dals, soups, and everyday cooking.",
    details: ["Whole lentils", "Bulk supply", "Export inquiries"],
    image:
      "https://images.unsplash.com/photo-1672660589379-891ab59588a8?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A close-up of red lentils",
  },
  {
    id: "green-lentils",
    name: "Green Lentils",
    category: "Lentils",
    variety: "Laird · Richlea · Eston",
    description:
      "Firm green lentils that hold their shape after cooking, with a hearty texture for salads, soups, and side dishes.",
    details: ["Whole lentils", "Several grades", "Bulk supply"],
    image:
      "https://images.unsplash.com/photo-1770617475579-db217d1c6059?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Small green lentils ready for cooking",
  },
  {
    id: "red-split-lentils",
    name: "Red Split Lentils",
    category: "Lentils",
    variety: "Masoor Dal",
    description:
      "Split and hulled red lentils cook quickly into a smooth, comforting dal. Suited to food service, retail, and wholesale buyers.",
    details: ["Split & hulled", "Quick cooking", "Bulk supply"],
    image:
      "https://images.unsplash.com/photo-1770617476260-1addeea7c826?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Red lentils for dal and other dishes",
  },
  {
    id: "chickpeas",
    name: "Chickpeas",
    category: "Pulses",
    variety: "Kabuli Chana",
    description:
      "Cream-colored chickpeas with a naturally nutty taste and satisfying bite. A versatile pulse for hummus, curries, and salads.",
    details: ["Whole chickpeas", "Food service", "Bulk supply"],
    image:
      "https://images.unsplash.com/photo-1780648372211-0e395951c179?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Dried chickpeas and white peas",
  },
];
