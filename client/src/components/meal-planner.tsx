import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Plus, ShoppingCart, Save, X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Ingredient {
  id: string;
  name: string;
  category: string;
  caloriesPerGram: number;
  proteinPerGram: number;
  carbsPerGram: number;
  fatPerGram: number;
  isWholeFood: boolean;
}

interface MealEntry {
  id: string;
  ingredientId: string;
  ingredient?: Ingredient;
  mealType: string;
  quantity: number;
  unit: string;
}

interface MealPlan {
  id: string;
  date: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  entries: MealEntry[];
}

export default function MealPlanner() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [draggedIngredient, setDraggedIngredient] = useState<Ingredient | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch ingredients
  const { data: ingredients = [] } = useQuery({
    queryKey: ["/api/ingredients"],
  });

  // Fetch assessment for targets
  const { data: assessment } = useQuery({
    queryKey: ["/api/assessments/latest"],
  });

  // Fetch meal plan for selected date
  const { data: mealPlan } = useQuery({
    queryKey: ["/api/meal-plans", selectedDate],
    queryFn: async () => {
      const response = await fetch(`/api/meal-plans?date=${selectedDate}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error('Failed to fetch meal plan');
      return response.json();
    },
  });

  // Create meal plan mutation
  const createMealPlanMutation = useMutation({
    mutationFn: async (date: string) => {
      const response = await apiRequest("POST", "/api/meal-plans", { date });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meal-plans", selectedDate] });
    },
  });

  // Add meal entry mutation
  const addMealEntryMutation = useMutation({
    mutationFn: async (entry: any) => {
      const response = await apiRequest("POST", "/api/meal-entries", entry);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meal-plans", selectedDate] });
      toast({
        title: "Ingredient Added",
        description: "Successfully added to your meal plan.",
      });
    },
  });

  // Remove meal entry mutation
  const removeMealEntryMutation = useMutation({
    mutationFn: async (entryId: string) => {
      const response = await apiRequest("DELETE", `/api/meal-entries/${entryId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meal-plans", selectedDate] });
    },
  });

  // Create meal plan if it doesn't exist
  useEffect(() => {
    if (!mealPlan && selectedDate) {
      createMealPlanMutation.mutate(selectedDate);
    }
  }, [selectedDate, mealPlan]);

  const filteredIngredients = ingredients.filter((ingredient: Ingredient) =>
    ingredient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragStart = (ingredient: Ingredient) => {
    setDraggedIngredient(ingredient);
  };

  const handleDragEnd = () => {
    setDraggedIngredient(null);
  };

  const handleDrop = (mealType: string) => {
    if (draggedIngredient && mealPlan) {
      addMealEntryMutation.mutate({
        mealPlanId: mealPlan.id,
        ingredientId: draggedIngredient.id,
        mealType,
        quantity: 100, // Default 100g
        unit: 'grams',
      });
    }
  };

  const getMealEntries = (mealType: string): MealEntry[] => {
    if (!mealPlan?.entries) return [];
    return mealPlan.entries.filter((entry: MealEntry) => entry.mealType === mealType);
  };

  const calculateMealMacros = (entries: MealEntry[]) => {
    return entries.reduce(
      (totals, entry) => {
        const ingredient = ingredients.find((ing: Ingredient) => ing.id === entry.ingredientId);
        if (ingredient) {
          const quantity = entry.quantity / 100; // Convert to 100g portions
          totals.calories += ingredient.caloriesPerGram * 100 * quantity;
          totals.protein += ingredient.proteinPerGram * 100 * quantity;
          totals.carbs += ingredient.carbsPerGram * 100 * quantity;
          totals.fats += ingredient.fatPerGram * 100 * quantity;
        }
        return totals;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  };

  const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];

  return (
    <div className="grid lg:grid-cols-4 gap-6">
      {/* Ingredient Library */}
      <div className="lg:col-span-1">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Ingredient Library</h3>
            <div className="mb-4">
              <Input
                placeholder="Search ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredIngredients.slice(0, 20).map((ingredient: Ingredient) => (
                <div
                  key={ingredient.id}
                  className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary transition-colors"
                  draggable
                  onDragStart={() => handleDragStart(ingredient)}
                  onDragEnd={handleDragEnd}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-sm">{ingredient.name}</h4>
                      <p className="text-xs text-gray-500">{ingredient.category}</p>
                      {ingredient.isWholeFood && (
                        <Badge variant="secondary" className="text-xs mt-1">Whole Food</Badge>
                      )}
                    </div>
                    <Plus className="text-primary h-4 w-4" />
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {Math.round(ingredient.caloriesPerGram * 100)}cal, 
                    {' '}{Math.round(ingredient.proteinPerGram * 100)}g protein per 100g
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Meal Planning Grid */}
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Today's Meals</h3>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-auto"
              />
            </div>
            
            <div className="space-y-4">
              {mealTypes.map((mealType) => {
                const entries = getMealEntries(mealType);
                const macros = calculateMealMacros(entries);
                
                return (
                  <div key={mealType} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium capitalize">{mealType}</h4>
                      <span className="text-sm text-gray-500">
                        {Math.round(macros.calories)} cal
                      </span>
                    </div>
                    <div
                      className="min-h-20 border-2 border-dashed border-gray-200 rounded-lg p-3 space-y-2 transition-colors"
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.currentTarget.classList.add('drag-over');
                      }}
                      onDragLeave={(e) => {
                        e.currentTarget.classList.remove('drag-over');
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.currentTarget.classList.remove('drag-over');
                        handleDrop(mealType);
                      }}
                    >
                      {entries.length === 0 ? (
                        <p className="text-gray-400 text-sm text-center py-4">
                          Drag ingredients here
                        </p>
                      ) : (
                        entries.map((entry) => {
                          const ingredient = ingredients.find((ing: Ingredient) => ing.id === entry.ingredientId);
                          if (!ingredient) return null;
                          
                          const calories = Math.round((ingredient.caloriesPerGram * 100 * entry.quantity) / 100);
                          
                          return (
                            <div key={entry.id} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                              <span className="text-sm">
                                {ingredient.name} ({entry.quantity}g)
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">{calories} cal</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeMealEntryMutation.mutate(entry.id)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Macro Tracking Panel */}
      <div className="lg:col-span-1">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Daily Targets</h3>
            
            {assessment ? (
              <>
                {/* Calories */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Calories</span>
                    <span>
                      {mealPlan?.totalCalories || 0} / {assessment.targetCalories}
                    </span>
                  </div>
                  <Progress 
                    value={((mealPlan?.totalCalories || 0) / assessment.targetCalories) * 100} 
                    className="h-2"
                  />
                </div>

                {/* Protein */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Protein</span>
                    <span>
                      {mealPlan?.totalProtein || 0}g / {assessment.targetProtein}g
                    </span>
                  </div>
                  <Progress 
                    value={((mealPlan?.totalProtein || 0) / assessment.targetProtein) * 100}
                    className="h-2"
                  />
                </div>

                {/* Carbs */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Carbs</span>
                    <span>
                      {mealPlan?.totalCarbs || 0}g / {assessment.targetCarbs}g
                    </span>
                  </div>
                  <Progress 
                    value={((mealPlan?.totalCarbs || 0) / assessment.targetCarbs) * 100}
                    className="h-2"
                  />
                </div>

                {/* Fats */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Fats</span>
                    <span>
                      {mealPlan?.totalFats || 0}g / {assessment.targetFats}g
                    </span>
                  </div>
                  <Progress 
                    value={((mealPlan?.totalFats || 0) / assessment.targetFats) * 100}
                    className="h-2"
                  />
                </div>
              </>
            ) : (
              <p className="text-sm text-gray-500 mb-6">
                Complete your assessment to see macro targets
              </p>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <Button variant="outline" className="w-full">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Export Shopping List
              </Button>
              <Button variant="outline" className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Save Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
