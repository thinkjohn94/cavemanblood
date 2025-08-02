import Navigation from "@/components/navigation";
import MealPlanner from "@/components/meal-planner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wand2, Target, Flame, Shield, Beef } from "lucide-react";

export default function Planner() {
  const primalFoodPrinciples = [
    {
      icon: Beef,
      title: "Prioritize Protein",
      description: "Focus on high-quality animal proteins for muscle maintenance and satiety",
      foods: ["Grass-fed beef", "Wild-caught fish", "Pasture-raised eggs", "Organ meats"]
    },
    {
      icon: Flame,
      title: "Healthy Fats",
      description: "Include nutrient-dense fats to fuel ketosis and hormone production",
      foods: ["Avocado", "Olive oil", "Coconut oil", "Nuts & seeds"]
    },
    {
      icon: Shield,
      title: "Low-Carb Vegetables",
      description: "Choose fibrous, nutrient-dense vegetables that support gut health",
      foods: ["Leafy greens", "Cruciferous vegetables", "Asparagus", "Bell peppers"]
    },
    {
      icon: Target,
      title: "Avoid Processed Foods",
      description: "Eliminate inflammatory foods that disrupt metabolic function",
      foods: ["Refined sugars", "Seed oils", "Grains", "Processed foods"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Target className="text-primary mr-3 h-8 w-8" />
              <div>
                <h1 className="text-4xl font-bold text-foreground">Hunt Planner</h1>
                <Badge variant="secondary" className="bg-primary/10 text-primary mt-1">
                  Ancestral Nutrition Focused
                </Badge>
              </div>
            </div>
            <p className="text-lg text-muted-foreground">
              Plan your meals with whole foods that support ketosis, autophagy, and metabolic flexibility. 
              Every meal is strategically designed to fuel your primal transformation.
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Wand2 className="mr-2 h-4 w-4" />
            Generate Warrior Meal Plan
          </Button>
        </div>

        {/* Primal Food Principles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {primalFoodPrinciples.map((principle, index) => {
            const IconComponent = principle.icon;
            return (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <IconComponent className="text-primary mr-2 h-5 w-5" />
                    <h3 className="font-semibold text-foreground">{principle.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{principle.description}</p>
                  <div className="space-y-1">
                    {principle.foods.map((food, foodIndex) => (
                      <div key={foodIndex} className="text-xs text-primary bg-primary/10 rounded px-2 py-1 inline-block mr-1 mb-1">
                        {food}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Metabolic Targets */}
        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4 flex items-center">
              <Flame className="mr-2 h-5 w-5 text-primary" />
              Ketogenic Macro Targets
            </h3>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">&lt;10%</div>
                <div className="text-sm text-muted-foreground">Carbohydrates</div>
                <div className="text-xs text-red-600 dark:text-red-400">To maintain ketosis</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">20%</div>
                <div className="text-sm text-muted-foreground">Protein</div>
                <div className="text-xs text-yellow-600 dark:text-yellow-400">For muscle preservation</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">70%</div>
                <div className="text-sm text-muted-foreground">Healthy Fats</div>
                <div className="text-xs text-indigo-600 dark:text-indigo-400">Primary fuel source</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <MealPlanner />

        {/* Metabolic Benefits */}
        <Card className="mt-8 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
          <CardContent className="p-6">
            <div className="flex items-start">
              <Shield className="text-amber-600 mr-3 h-6 w-6 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                  Primal Meal Planning Benefits
                </h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-amber-700 dark:text-amber-300">
                  <div>
                    <strong>Ketogenesis:</strong> Low-carb meals maintain fat-burning ketosis
                  </div>
                  <div>
                    <strong>Autophagy:</strong> Intermittent fasting windows trigger cellular repair
                  </div>
                  <div>
                    <strong>Stable Energy:</strong> Fat-based meals prevent blood sugar spikes
                  </div>
                  <div>
                    <strong>Reduced Inflammation:</strong> Whole foods minimize inflammatory responses
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
