import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import ChatInterface from "@/components/chat-interface";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Advisor() {
  const { data: assessment } = useQuery({
    queryKey: ["/api/assessments/latest"],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">AI Nutrition Advisor</h1>
          <p className="text-gray-600">
            Get personalized answers to your nutrition questions based on your assessment data.
          </p>
        </div>

        {/* User Context Panel */}
        {assessment && (
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Badge variant="secondary">
                  Daily Target: <strong className="ml-1">{assessment.targetCalories} cal</strong>
                </Badge>
                <Badge variant="secondary">
                  Protein: <strong className="ml-1">{assessment.targetProtein}g</strong>
                </Badge>
                <Badge variant="secondary">
                  Goal: <strong className="ml-1">{assessment.primaryGoal.replace('_', ' ')}</strong>
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        <ChatInterface assessment={assessment} />
      </main>
    </div>
  );
}
