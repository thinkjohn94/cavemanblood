import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import AssessmentWizard from "@/components/assessment-wizard";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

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
        title: "Assessment Complete!",
        description: "Your personalized nutrition plan has been created.",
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
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Personalized Nutrition Assessment</h1>
          <p className="text-gray-600">
            Answer a few questions to get your personalized nutrition plan based on first principles.
          </p>
        </div>

        <AssessmentWizard 
          onComplete={(data) => assessmentMutation.mutate(data)}
          isLoading={assessmentMutation.isPending}
        />

        {/* Results Preview (shown after completion) */}
        {assessmentMutation.data && (
          <Card className="mt-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Your Personalized Nutrition Plan</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-primary/5 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {assessmentMutation.data.targetCalories}
                  </div>
                  <div className="text-sm text-gray-600">Daily Calories</div>
                </div>
                <div className="bg-secondary/5 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">
                    {assessmentMutation.data.targetProtein}g
                  </div>
                  <div className="text-sm text-gray-600">Protein Target</div>
                </div>
                <div className="bg-accent/5 rounded-lg p-6 text-center">
                  <div className="text-3xl font-bold text-accent mb-2">
                    {assessmentMutation.data.targetFats}g
                  </div>
                  <div className="text-sm text-gray-600">Healthy Fats</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
