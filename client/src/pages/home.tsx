import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Flame, Activity, Target, Shield, Brain, Apple, BookOpen, PlayCircle, Bookmark, 
  Calculator, Clock, Medal, Users, MessageCircle, Zap, Lightbulb
} from "lucide-react";
import { Link } from "wouter";
import type { Assessment, UserBadge } from "@shared/schema";

export default function Home() {
  const { data: assessment } = useQuery<Assessment>({
    queryKey: ["/api/assessments/latest"],
  });

  const { data: badges } = useQuery<UserBadge[]>({
    queryKey: ["/api/badges"],
  });

  const featuredArticles = [
    {
      id: "ketogenesis",
      title: "Mastering Ketogenesis: Your Fat-Burning Blueprint",
      category: "Metabolic Science",
      icon: Flame,
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1559235038-1b0fadf76f78?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      description: "Learn how strategic carb restriction triggers ketosis and transforms your metabolism into a fat-burning powerhouse."
    },
    {
      id: "autophagy",
      title: "Autophagy Activation: The Cellular Reset Protocol",
      category: "Longevity Science", 
      icon: Activity,
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      description: "Discover how controlled caloric restriction and fasting windows trigger powerful cellular cleanup mechanisms."
    },
    {
      id: "metabolic_flexibility",
      title: "Building Metabolic Flexibility: The Warrior's Edge",
      category: "Performance Optimization",
      icon: Target,
      readTime: "7 min read", 
      image: "https://images.unsplash.com/photo-1494390248081-4e521a5940db?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      description: "Master the art of fuel switching between glucose and ketones for unstoppable energy and performance."
    },
    {
      id: "primal_principles",
      title: "Primal Nutrition Principles: Ancient Wisdom Meets Modern Science",
      category: "Ancestral Health",
      icon: Shield,
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1512621776545-66f68d9e8a24?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      description: "Explore how our ancestors ate and how modern research validates these time-tested nutritional strategies."
    },
    {
      id: "hormonal_optimization",
      title: "Hormonal Optimization Through Ketogenic Living",
      category: "Endocrine Health",
      icon: Brain,
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      description: "Understand how ketogenic nutrition optimizes insulin sensitivity, testosterone, and growth hormone production."
    },
    {
      id: "warrior_plate",
      title: "The Warrior's Plate: Building Perfect Primal Meals",
      category: "Practical Application",
      icon: Apple,
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      description: "Step-by-step guide to constructing nutrient-dense, ketogenic meals that fuel your transformation."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary via-accent to-secondary rounded-2xl p-8 mb-8 text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 max-w-4xl">
            <div className="flex items-center mb-4">
              <Shield className="text-white mr-3 h-12 w-12" />
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                Ancestral Nutrition Platform
              </Badge>
            </div>
            <h1 className="text-5xl font-bold mb-4">Unleash Your Primal Nutrition Power</h1>
            <p className="text-xl mb-6 opacity-90">
              Master the ancient wisdom of nutrition through metabolic science. Build an unbreakable foundation with 
              ketogenesis, autophagy, and metabolic flexibility to achieve optimal health and performance.
            </p>
            <div className="flex flex-wrap gap-4">
              {!assessment ? (
                <Link href="/assessment">
                  <Button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg">
                    <Target className="mr-2 h-5 w-5" />
                    Begin Warrior Assessment
                  </Button>
                </Link>
              ) : (
                <Link href="/dashboard">
                  <Button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg">
                    <Activity className="mr-2 h-5 w-5" />
                    Command Center
                  </Button>
                </Link>
              )}
              <Button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors text-lg">
                <PlayCircle className="mr-2 h-5 w-5" />
                Learn Primal Science
              </Button>
            </div>
          </div>
        </div>

        {/* Metabolic Status Dashboard */}
        {assessment && (
          <Card className="mb-8 bg-gradient-to-r from-card to-card/80 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <Flame className="text-primary mr-2 h-5 w-5" />
                    <h2 className="text-xl font-semibold text-foreground">Your Metabolic Blueprint</h2>
                    <Badge variant="secondary" className="ml-3 bg-primary/10 text-primary">Active Warrior</Badge>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded border border-red-200 dark:border-red-800">
                      <span className="text-red-600 dark:text-red-400 font-medium">Carbs: &lt;10%</span>
                      <div className="text-xs text-red-600 dark:text-red-400">Ketosis maintained</div>
                    </div>
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded border border-yellow-200 dark:border-yellow-800">
                      <span className="text-yellow-600 dark:text-yellow-400 font-medium">Protein: {assessment?.targetProtein}g</span>
                      <div className="text-xs text-yellow-600 dark:text-yellow-400">Muscle preservation</div>
                    </div>
                    <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded border border-indigo-200 dark:border-indigo-800">
                      <span className="text-indigo-600 dark:text-indigo-400 font-medium">Fat: 70%</span>
                      <div className="text-xs text-indigo-600 dark:text-indigo-400">Primary fuel source</div>
                    </div>
                    <div className="bg-primary/10 p-3 rounded border border-primary/20">
                      <span className="text-primary font-medium">{assessment?.targetCalories} cal</span>
                      <div className="text-xs text-primary">15% deficit</div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href="/planner">
                    <Button className="bg-primary hover:bg-primary/90">
                      <Target className="mr-2 h-4 w-4" />
                      Hunt Planner
                    </Button>
                  </Link>
                  <Link href="/advisor">
                    <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                      <Brain className="mr-2 h-4 w-4" />
                      Primal AI
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Advisor - Prominent Section */}
        <Card className="mb-8 bg-gradient-to-r from-primary via-accent to-secondary border-primary/30 shadow-lg hover:shadow-2xl transition-all">
          <CardContent className="p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <Brain className="h-40 w-40" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center mb-4">
                <MessageCircle className="h-8 w-8 mr-3" />
                <Badge className="bg-white/20 text-white border-white/30">AI-Powered Guidance</Badge>
              </div>
              <h2 className="text-4xl font-bold mb-3">Primal Wisdom AI</h2>
              <p className="text-lg mb-2 opacity-95">
                Your personal AI nutrition advisor uses your assessment data to provide contextual guidance on ancestral nutrition, metabolic optimization, and primal health strategies.
              </p>
              <p className="text-sm mb-6 opacity-90">
                <Lightbulb className="inline h-4 w-4 mr-1" />
                The AI learns your goals and dietary preferences to give you personalized recommendations.
              </p>
              <Link href="/advisor">
                <Button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg">
                  <Brain className="mr-2 h-5 w-5" />
                  Ask the Primal AI
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Metabolic Science Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Flame className="text-primary text-3xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Ketogenesis</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Transform your body into a fat-burning machine through controlled carbohydrate restriction and strategic macronutrient ratios.
              </p>
              <Badge variant="secondary" className="bg-primary/10 text-primary">Fat → Ketones → Energy</Badge>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Activity className="text-accent text-3xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Autophagy</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Activate cellular cleanup and repair processes through strategic caloric restriction and intermittent fasting protocols.
              </p>
              <Badge variant="secondary" className="bg-accent/10 text-accent">Cellular Regeneration</Badge>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20 hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Target className="text-secondary text-3xl mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Metabolic Flexibility</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Restore your body's natural ability to efficiently switch between glucose and ketone fuel sources for optimal performance.
              </p>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary">Multi-Fuel Engine</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Primal Knowledge Library */}
        <Card className="mb-8 bg-card border-border">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <BookOpen className="text-primary mr-3 h-6 w-6" />
              <h2 className="text-2xl font-bold text-foreground">Primal Knowledge Library</h2>
              <Badge variant="secondary" className="ml-3 bg-primary/10 text-primary">Research-Backed</Badge>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <Link key={article.id} href={`/article/${article.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary/30 group h-full">
                    <div className="relative">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant="secondary" className="bg-black/70 text-white border-none">
                          {article.category}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-5 flex flex-col h-full">
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <article.icon className="mr-2 h-4 w-4 text-primary" />
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-base font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">{article.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
                        {article.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/5 p-0">
                          Read More →
                        </Button>
                        <Bookmark className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Warrior Training Modules */}
        <Card className="mb-8 bg-gradient-to-r from-card to-card/80 border-primary/20">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Target className="text-primary mr-3 h-6 w-6" />
              <h2 className="text-2xl font-bold text-foreground">Warrior Training Modules</h2>
              <Badge variant="secondary" className="ml-3 bg-primary/10 text-primary">Interactive Learning</Badge>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-all duration-300 cursor-pointer group hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                    <Calculator className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Metabolic Calculator Mastery</h3>
                    <p className="text-sm text-muted-foreground">Master the science of ketogenic macros</p>
                  </div>
                </div>
                <Progress value={0} className="mb-2" />
                <p className="text-xs text-muted-foreground">Ready to begin</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/30 transition-all duration-300 cursor-pointer group hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-accent/20 transition-colors">
                    <Apple className="text-accent text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Primal Food Intelligence</h3>
                    <p className="text-sm text-muted-foreground">Identify nutrient-dense whole foods</p>
                  </div>
                </div>
                <Progress value={0} className="mb-2" />
                <p className="text-xs text-muted-foreground">Ready to begin</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:border-secondary/30 transition-all duration-300 cursor-pointer group hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-secondary/20 transition-colors">
                    <Clock className="text-secondary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Intermittent Fasting Protocols</h3>
                    <p className="text-sm text-muted-foreground">Master autophagy activation timing</p>
                  </div>
                </div>
                <Progress value={0} className="mb-2" />
                <p className="text-xs text-muted-foreground">Ready to begin</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Warrior Achievements */}
        {badges && badges.length > 0 && (
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <Medal className="text-yellow-600 dark:text-yellow-400 mr-2 h-5 w-5" />
                <h2 className="text-xl font-semibold text-foreground">Warrior Achievements</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {badges.slice(0, 5).map((badge) => (
                  <Badge key={badge.id} variant="secondary" className="px-3 py-2 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700">
                    <Shield className="mr-1 h-3 w-3" />
                    {badge.badgeName}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
