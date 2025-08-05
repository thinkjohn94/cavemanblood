import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import ChatInterface from "@/components/chat-interface";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Flame, Target, Activity, Zap, Shield } from "lucide-react";
import { useState } from "react";

export default function Advisor() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  
  const { data: assessment } = useQuery({
    queryKey: ["/api/assessments/latest"],
  });

  const primalTopics = [
    {
      id: "ketosis",
      icon: Flame,
      title: "Ketosis & Fat Burning",
      description: "Understanding ketogenesis and metabolic switching",
      prompt: "I want to understand how ketosis works and how to optimize fat burning. Can you explain the science behind ketogenesis and what I should expect during the transition?"
    },
    {
      id: "autophagy",
      icon: Activity,
      title: "Autophagy & Cellular Repair",
      description: "Activating your body's cellular cleanup system",
      prompt: "Tell me about autophagy and how caloric restriction triggers cellular repair. How can I optimize this process for longevity and health?"
    },
    {
      id: "electrolytes",
      icon: Zap,
      title: "Electrolyte Management",
      description: "Avoiding keto flu and maintaining performance",
      prompt: "I'm experiencing keto flu symptoms. How should I manage electrolytes and hydration during my transition to ketosis?"
    },
    {
      id: "metabolic-flexibility",
      icon: Target,
      title: "Metabolic Flexibility",
      description: "Training your body to use multiple fuel sources",
      prompt: "What is metabolic flexibility and how can I train my body to efficiently switch between burning glucose and ketones?"
    },
    {
      id: "inflammation",
      icon: Shield,
      title: "Inflammation & Recovery",
      description: "Using nutrition to reduce systemic inflammation",
      prompt: "How does a ketogenic approach help with inflammation and recovery? What foods should I focus on or avoid?"
    },
    {
      id: "performance",
      icon: Brain,
      title: "Cognitive Performance",
      description: "Optimizing brain function with ketones",
      prompt: "How do ketones affect cognitive performance and brain health? What should I expect in terms of mental clarity and focus?"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Brain className="text-primary text-4xl" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-foreground">Primal Wisdom AI</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get expert guidance on ancestral nutrition principles, metabolic optimization, and primal health strategies. 
            Backed by modern science and ancient wisdom.
          </p>
        </div>

        {/* User Context Panel */}
        {assessment && (
          <Card className="mb-6 bg-card border-border">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Daily Target: <strong className="ml-1">{(assessment as any).targetCalories || 0} cal</strong>
                </Badge>
                <Badge variant="secondary" className="bg-accent/10 text-accent">
                  Protein: <strong className="ml-1">{(assessment as any).targetProtein || 0}g</strong>
                </Badge>
                <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                  Goal: <strong className="ml-1">{((assessment as any).primaryGoal || 'general_health').replace('_', ' ')}</strong>
                </Badge>
                <Badge variant="secondary" className="bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300">
                  Warrior Status: Active
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Primal Topics Quick Start */}
        <Card className="mb-6 bg-card border-border">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Primal Knowledge Topics</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {primalTopics.map((topic) => {
                const IconComponent = topic.icon;
                return (
                  <Button
                    key={topic.id}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-start text-left hover:bg-primary/5 hover:border-primary/30"
                    onClick={() => setSelectedTopic(topic.prompt)}
                  >
                    <div className="flex items-center w-full mb-2">
                      <IconComponent className="text-primary mr-2 h-4 w-4" />
                      <span className="font-medium text-foreground text-sm">{topic.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{topic.description}</p>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Metabolic Science Context */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 text-center">
              <Flame className="text-primary mx-auto mb-2 h-6 w-6" />
              <h4 className="font-semibold text-foreground text-sm mb-1">Ketogenesis</h4>
              <p className="text-xs text-muted-foreground">Fat → Ketones → Energy</p>
            </CardContent>
          </Card>
          <Card className="bg-accent/5 border-accent/20">
            <CardContent className="p-4 text-center">
              <Activity className="text-accent mx-auto mb-2 h-6 w-6" />
              <h4 className="font-semibold text-foreground text-sm mb-1">Autophagy</h4>
              <p className="text-xs text-muted-foreground">Cellular Cleanup & Repair</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/5 border-secondary/20">
            <CardContent className="p-4 text-center">
              <Target className="text-secondary mx-auto mb-2 h-6 w-6" />
              <h4 className="font-semibold text-foreground text-sm mb-1">Metabolic Flexibility</h4>
              <p className="text-xs text-muted-foreground">Multi-Fuel Efficiency</p>
            </CardContent>
          </Card>
        </div>

        <ChatInterface 
          assessment={assessment} 
          initialMessage={selectedTopic}
          onMessageSent={() => setSelectedTopic(null)}
        />
      </main>
    </div>
  );
}
