import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, BookOpen, Lightbulb } from "lucide-react";
import { useState, useEffect } from "react";

export default function Onboarding() {
  const { user } = useAuth();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      id: "knowledge",
      title: "Primal Knowledge Hub",
      description: "Master ancient nutrition wisdom with modern science and interactive content",
      icon: BookOpen,
      color: "from-blue-500/20 to-blue-400/20",
      borderColor: "border-blue-500/30",
      href: "/",
      label: "Explore Knowledge Hub"
    },
    {
      id: "assessment",
      title: "Warrior Assessment",
      description: "Discover your optimal nutrition blueprint for peak male performance",
      icon: Lightbulb,
      color: "from-amber-500/20 to-amber-400/20",
      borderColor: "border-amber-500/30",
      href: "/assessment",
      label: "Start Assessment"
    },
    {
      id: "advisor",
      title: "Primal Wisdom AI",
      description: "Get expert guidance on ancestral nutrition principles and protocols",
      icon: Brain,
      color: "from-purple-500/20 to-purple-400/20",
      borderColor: "border-purple-500/30",
      href: "/advisor",
      label: "Ask AI"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* AI Chat Header */}
        <div className="text-center mb-12">
          <div className={`transition-all duration-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
                <Brain className="text-primary-foreground h-8 w-8" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Welcome to CavemanBlood, {user?.firstName || 'Warrior'}
            </h1>
            <p className="text-lg text-muted-foreground mb-3 max-w-2xl mx-auto">
              I'm your Primal Wisdom guide. To help you master ancestral nutrition, I've prepared three powerful paths:
            </p>
          </div>
        </div>

        {/* AI Chat Message */}
        <div className={`mb-12 transition-all duration-700 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Card className="bg-card border-border shadow-lg">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex-shrink-0 flex items-center justify-center">
                  <Brain className="text-primary-foreground h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-foreground font-medium mb-2">Primal Wisdom AI</p>
                  <p className="text-muted-foreground">
                    Choose your starting point. Each path will deepen your understanding of primal nutrition and help you achieve optimal health. You can explore all three—they're designed to work together synergistically.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Service Cards */}
        <div className={`grid md:grid-cols-3 gap-6 mb-8 transition-all duration-700 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.id} href={service.href}>
                <Card className={`bg-gradient-to-br ${service.color} border-2 ${service.borderColor} hover:shadow-lg transition-all duration-300 cursor-pointer group h-full`}>
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 text-foreground" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6 flex-1">
                      {service.description}
                    </p>
                    <Button className="w-full bg-primary hover:bg-primary/90 group-hover:shadow-lg transition-all">
                      {service.label}
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Skip Message */}
        <div className={`text-center transition-all duration-700 delay-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-muted-foreground text-sm mb-4">
            Or explore the full platform by visiting the home page
          </p>
          <Link href="/">
            <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
              Go to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
