import Navigation from "@/components/navigation";
import MealPlanner from "@/components/meal-planner";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";

export default function Planner() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Meal Planner</h1>
            <p className="text-gray-600">
              Build your meals with whole foods and track your macro targets.
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Wand2 className="mr-2 h-4 w-4" />
            Auto-Generate Plan
          </Button>
        </div>

        <MealPlanner />
      </main>
    </div>
  );
}
