export interface Salad {
  id: number;
  name: string;
  description: string;
  price?: number;
  variations?: Array<{ weight: number; price: number; label: string }>;
  image: string;
  ingredients: string[];
  dietary: Array<"vegetarian" | "vegan" | "gluten-free" | "spicy">;
  category: string; // Added category field
}
