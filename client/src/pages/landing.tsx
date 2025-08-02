import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Brain, Target, Users } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Leaf className="text-primary text-2xl mr-2" />
              <span className="text-xl font-bold text-foreground">CavemanBlood</span>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary hover:bg-primary/90"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Unleash Your Primal Nutrition Power
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Master the ancient wisdom of nutrition. Build an unbreakable foundation with whole foods, controlled eating, and primal health principles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary hover:bg-primary/90 text-lg px-8 py-3"
            >
              Begin Your Journey
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3 border-primary text-primary hover:bg-primary/10"
            >
              Learn the Method
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="text-primary text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Primal Knowledge</h3>
              <p className="text-muted-foreground text-sm">
                Master ancient nutrition wisdom with modern science
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="text-secondary text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Warrior Assessment</h3>
              <p className="text-muted-foreground text-sm">
                Discover your optimal nutrition blueprint for peak performance
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="text-accent text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Primal Wisdom AI</h3>
              <p className="text-muted-foreground text-sm">
                Get expert guidance on ancestral nutrition principles
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-yellow-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Warrior Brotherhood</h3>
              <p className="text-muted-foreground text-sm">
                Join a tribe of men mastering primal nutrition
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-primary-foreground text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Unleash Your Primal Power?</h2>
          <p className="text-xl mb-6 opacity-90">
            Join the brotherhood of warriors mastering ancestral nutrition
          </p>
          <Button 
            size="lg" 
            onClick={() => window.location.href = '/api/login'}
            className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
          >
            Begin the Hunt
          </Button>
        </div>
      </main>
    </div>
  );
}
