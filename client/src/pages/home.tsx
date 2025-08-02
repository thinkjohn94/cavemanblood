import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Atom, PillBottle, Clock, Calculator, Apple, BookOpen, PlayCircle, Bookmark } from "lucide-react";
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
      id: 1,
      title: "Understanding Protein: Complete vs Incomplete",
      category: "Macronutrients",
      icon: Atom,
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1559235038-1b0fadf76f78?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 2,
      title: "The Hidden Power of Micronutrient Density",
      category: "Micronutrients", 
      icon: PillBottle,
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 3,
      title: "Meal Timing and Metabolic Flexibility",
      category: "Controlled Scarcity",
      icon: Clock,
      readTime: "6 min read", 
      image: "https://images.unsplash.com/photo-1494390248081-4e521a5940db?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 mb-8 text-primary-foreground">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold mb-4">Unleash Your Primal Nutrition Power</h1>
            <p className="text-xl mb-6 opacity-90">
              Master the ancient wisdom of nutrition. Build an unbreakable foundation with whole foods, controlled eating, and primal health principles.
            </p>
            <div className="flex flex-wrap gap-4">
              {!assessment ? (
                <Link href="/assessment">
                  <Button className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Begin Warrior Test
                  </Button>
                </Link>
              ) : (
                <Link href="/dashboard">
                  <Button className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    View Progress
                  </Button>
                </Link>
              )}
              <Button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors">
                <PlayCircle className="mr-2 h-4 w-4" />
                Learn the Method
              </Button>
            </div>
          </div>
        </div>

        {/* Assessment Status */}
        {assessment && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Your Nutrition Plan</h2>
                  <div className="flex gap-6 text-sm text-gray-600">
                    <span>Daily Target: <strong className="text-primary">{assessment?.targetCalories} cal</strong></span>
                    <span>Protein: <strong className="text-secondary">{assessment?.targetProtein}g</strong></span>
                    <span>Goal: <strong className="text-accent">{assessment?.primaryGoal?.replace('_', ' ')}</strong></span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href="/planner">
                    <Button>Plan Meals</Button>
                  </Link>
                  <Link href="/advisor">
                    <Button variant="outline">Ask AI</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Featured Content Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredArticles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <article.icon className="mr-2 h-4 w-4" />
                  <span>{article.category}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Learn why amino acid profiles matter more than total protein numbers...
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary text-sm font-medium">{article.readTime}</span>
                  <Bookmark className="h-4 w-4 text-gray-300 hover:text-primary cursor-pointer" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Learning Modules */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6">Interactive Learning Modules</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-6 hover:border-primary transition-colors cursor-pointer">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <Calculator className="text-primary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Macro Calculator Deep Dive</h3>
                    <p className="text-sm text-gray-600">Interactive tool to understand your needs</p>
                  </div>
                </div>
                <Progress value={0} className="mb-2" />
                <p className="text-xs text-gray-500">Not started</p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 hover:border-primary transition-colors cursor-pointer">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mr-4">
                    <Apple className="text-secondary text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Whole Foods Identification</h3>
                    <p className="text-sm text-gray-600">Learn to spot nutrient-dense options</p>
                  </div>
                </div>
                <Progress value={0} className="mb-2" />
                <p className="text-xs text-gray-500">Not started</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Badges */}
        {badges && badges.length > 0 && (
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Achievements</h2>
              <div className="flex flex-wrap gap-2">
                {badges.slice(0, 5).map((badge) => (
                  <Badge key={badge.id} variant="secondary" className="px-3 py-1">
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
