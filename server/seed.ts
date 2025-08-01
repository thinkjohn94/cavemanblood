import { db } from "./db";
import { ingredients } from "@shared/schema";

// Sample whole food ingredients with realistic nutrition data
const sampleIngredients = [
  // Proteins
  {
    name: "Chicken Breast (boneless, skinless)",
    category: "Protein",
    caloriesPerGram: "1.65",
    proteinPerGram: "0.31",
    carbsPerGram: "0.00",
    fatPerGram: "0.036",
    fiberPerGram: "0.00",
    isWholeFood: true,
  },
  {
    name: "Salmon (Atlantic, wild)",
    category: "Protein",
    caloriesPerGram: "2.08",
    proteinPerGram: "0.25",
    carbsPerGram: "0.00",
    fatPerGram: "0.12",
    fiberPerGram: "0.00",
    isWholeFood: true,
  },
  {
    name: "Eggs (whole, large)",
    category: "Protein",
    caloriesPerGram: "1.55",
    proteinPerGram: "0.13",
    carbsPerGram: "0.011",
    fatPerGram: "0.11",
    fiberPerGram: "0.00",
    isWholeFood: true,
  },
  {
    name: "Greek Yogurt (plain, non-fat)",
    category: "Protein",
    caloriesPerGram: "0.59",
    proteinPerGram: "0.10",
    carbsPerGram: "0.036",
    fatPerGram: "0.00",
    fiberPerGram: "0.00",
    isWholeFood: true,
  },

  // Carbohydrates
  {
    name: "Sweet Potato",
    category: "Carbohydrate",
    caloriesPerGram: "0.86",
    proteinPerGram: "0.02",
    carbsPerGram: "0.20",
    fatPerGram: "0.001",
    fiberPerGram: "0.03",
    isWholeFood: true,
  },
  {
    name: "Brown Rice (cooked)",
    category: "Carbohydrate",
    caloriesPerGram: "1.12",
    proteinPerGram: "0.023",
    carbsPerGram: "0.23",
    fatPerGram: "0.009",
    fiberPerGram: "0.018",
    isWholeFood: true,
  },
  {
    name: "Quinoa (cooked)",
    category: "Carbohydrate",
    caloriesPerGram: "1.20",
    proteinPerGram: "0.044",
    carbsPerGram: "0.22",
    fatPerGram: "0.019",
    fiberPerGram: "0.027",
    isWholeFood: true,
  },
  {
    name: "Oats (rolled, dry)",
    category: "Carbohydrate",
    caloriesPerGram: "3.89",
    proteinPerGram: "0.17",
    carbsPerGram: "0.66",
    fatPerGram: "0.069",
    fiberPerGram: "0.106",
    isWholeFood: true,
  },

  // Vegetables
  {
    name: "Broccoli",
    category: "Vegetable",
    caloriesPerGram: "0.34",
    proteinPerGram: "0.028",
    carbsPerGram: "0.07",
    fatPerGram: "0.004",
    fiberPerGram: "0.026",
    isWholeFood: true,
  },
  {
    name: "Spinach",
    category: "Vegetable",
    caloriesPerGram: "0.23",
    proteinPerGram: "0.029",
    carbsPerGram: "0.036",
    fatPerGram: "0.004",
    fiberPerGram: "0.022",
    isWholeFood: true,
  },
  {
    name: "Bell Pepper (red)",
    category: "Vegetable",
    caloriesPerGram: "0.31",
    proteinPerGram: "0.01",
    carbsPerGram: "0.07",
    fatPerGram: "0.003",
    fiberPerGram: "0.025",
    isWholeFood: true,
  },
  {
    name: "Avocado",
    category: "Fat",
    caloriesPerGram: "1.60",
    proteinPerGram: "0.02",
    carbsPerGram: "0.085",
    fatPerGram: "0.147",
    fiberPerGram: "0.067",
    isWholeFood: true,
  },

  // Healthy Fats
  {
    name: "Olive Oil (extra virgin)",
    category: "Fat",
    caloriesPerGram: "8.84",
    proteinPerGram: "0.00",
    carbsPerGram: "0.00",
    fatPerGram: "1.00",
    fiberPerGram: "0.00",
    isWholeFood: true,
  },
  {
    name: "Almonds",
    category: "Fat",
    caloriesPerGram: "5.79",
    proteinPerGram: "0.21",
    carbsPerGram: "0.22",
    fatPerGram: "0.50",
    fiberPerGram: "0.125",
    isWholeFood: true,
  },
  {
    name: "Walnuts",
    category: "Fat",
    caloriesPerGram: "6.54",
    proteinPerGram: "0.15",
    carbsPerGram: "0.14",
    fatPerGram: "0.65",
    fiberPerGram: "0.067",
    isWholeFood: true,
  },

  // Fruits
  {
    name: "Banana",
    category: "Fruit",
    caloriesPerGram: "0.89",
    proteinPerGram: "0.011",
    carbsPerGram: "0.23",
    fatPerGram: "0.003",
    fiberPerGram: "0.026",
    isWholeFood: true,
  },
  {
    name: "Apple",
    category: "Fruit",
    caloriesPerGram: "0.52",
    proteinPerGram: "0.003",
    carbsPerGram: "0.14",
    fatPerGram: "0.002",
    fiberPerGram: "0.024",
    isWholeFood: true,
  },
  {
    name: "Blueberries",
    category: "Fruit",
    caloriesPerGram: "0.57",
    proteinPerGram: "0.007",
    carbsPerGram: "0.14",
    fatPerGram: "0.003",
    fiberPerGram: "0.024",
    isWholeFood: true,
  },
];

export async function seedDatabase() {
  try {
    console.log("Seeding ingredients...");
    
    // Check if ingredients already exist
    const existingIngredients = await db.select().from(ingredients).limit(1);
    if (existingIngredients.length > 0) {
      console.log("Ingredients already seeded");
      return;
    }

    await db.insert(ingredients).values(sampleIngredients);
    console.log(`Seeded ${sampleIngredients.length} ingredients successfully`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}