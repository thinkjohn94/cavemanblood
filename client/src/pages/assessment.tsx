import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import AssessmentWizard from "@/components/assessment-wizard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Shield, Target, Activity, TrendingUp } from "lucide-react";

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const assessmentMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/assessments", data);
      return response.json();
    },
    onSuccess: (assessment) => {
      toast({
        title: "Warrior Assessment Complete!",
        description: "Your primal nutrition blueprint has been forged.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/assessments/latest"] });
      setLocation("/dashboard");
    },
    onError: (error) => {
      console.error("Assessment error:", error);
      toast({
        title: "Assessment Failed",
        description: "There was an error creating your assessment. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Shield className="text-primary text-4xl" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-foreground">Warrior Assessment</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover your primal nutrition blueprint. This assessment analyzes your metabolic profile, 
            lifestyle, and goals to create a personalized ketogenic approach based on ancestral principles.
          </p>
        </div>

        {/* Metabolic Science Preview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6 text-center">
              <Target className="text-primary text-2xl mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Ketogenesis Optimization</h3>
              <p className="text-sm text-muted-foreground">
                Personalized macros to shift your body into fat-burning ketosis
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6 text-center">
              <Activity className="text-accent text-2xl mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Autophagy Activation</h3>
              <p className="text-sm text-muted-foreground">
                Caloric strategies to trigger cellular cleanup and regeneration
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6 text-center">
              <TrendingUp className="text-secondary text-2xl mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Metabolic Flexibility</h3>
              <p className="text-sm text-muted-foreground">
                Restore your body's ability to switch between fuel sources efficiently
              </p>
            </CardContent>
          </Card>
        </div>

        <AssessmentWizard 
          onComplete={(data) => assessmentMutation.mutate(data)}
          isLoading={assessmentMutation.isPending}
        />

        {/* Results Preview (shown after completion) */}
        {assessmentMutation.data && (
          <Card className="mt-8 bg-card border-border">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">Your Primal Nutrition Blueprint</h2>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Warrior Status: Activated
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6 mb-6">
                <div className="bg-primary/10 rounded-lg p-6 text-center border border-primary/20">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {assessmentMutation.data.targetCalories}
                  </div>
                  <div className="text-sm text-muted-foreground">Daily Calories</div>
                  <div className="text-xs text-primary mt-1">15% Deficit for Fat Loss</div>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6 text-center border border-red-200 dark:border-red-800">
                  <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                    {Math.round((assessmentMutation.data.targetCalories * 0.10) / 4)}g
                  </div>
                  <div className="text-sm text-muted-foreground">Carbs</div>
                  <div className="text-xs text-red-600 dark:text-red-400 mt-1">&lt;10% for Ketosis</div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6 text-center border border-yellow-200 dark:border-yellow-800">
                  <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                    {assessmentMutation.data.targetProtein}g
                  </div>
                  <div className="text-sm text-muted-foreground">Protein</div>
                  <div className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">20% for Muscle</div>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6 text-center border border-indigo-200 dark:border-indigo-800">
                  <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                    {Math.round((assessmentMutation.data.targetCalories * 0.70) / 9)}g
                  </div>
                  <div className="text-sm text-muted-foreground">Fat</div>
                  <div className="text-xs text-indigo-600 dark:text-indigo-400 mt-1">70% for Ketones</div>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                <div className="flex items-center">
                  <Shield className="text-amber-600 mr-3" />
                  <div>
                    <h4 className="font-semibold text-amber-800 dark:text-amber-200">Your Metabolic Warfare Plan</h4>
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      These macros will shift your body into ketosis within 3-7 days, activating fat-burning and autophagy pathways. 
                      Stay hydrated and replenish electrolytes during the transition.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
