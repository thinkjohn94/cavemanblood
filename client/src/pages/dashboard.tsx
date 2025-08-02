import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import ProgressChart from "@/components/progress-chart";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame, Weight, Target, Medal, Heart, RotateCcw, Shield, Activity, Brain, Zap } from "lucide-react";

export default function Dashboard() {
  const { data: assessment } = useQuery({
    queryKey: ["/api/assessments/latest"],
  });

  const { data: progressEntries = [] } = useQuery({
    queryKey: ["/api/progress"],
  });

  const { data: badges = [] } = useQuery({
    queryKey: ["/api/badges"],
  });

  // Calculate stats from progress entries
  const latestProgress = progressEntries[0];
  const oldestProgress = progressEntries[progressEntries.length - 1];
  const weightLoss = oldestProgress && latestProgress 
    ? (parseFloat(oldestProgress.weight || '0') - parseFloat(latestProgress.weight || '0')).toFixed(1)
    : '0';

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Shield className="text-primary mr-3 h-8 w-8" />
            <div>
              <h1 className="text-4xl font-bold text-foreground">Warrior Command Center</h1>
              <Badge variant="secondary" className="bg-primary/10 text-primary mt-1">
                Primal Transformation Tracking
              </Badge>
            </div>
          </div>
          <p className="text-lg text-muted-foreground">
            Monitor your metabolic transformation and track your journey to optimal primal health.
          </p>
        </div>

        {/* Metabolic Status Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ketosis Streak</p>
                  <p className="text-2xl font-bold text-primary">12 days</p>
                  <p className="text-xs text-primary">Fat-burning mode</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Flame className="text-primary text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Body Composition</p>
                  <p className="text-2xl font-bold text-secondary">
                    {weightLoss !== '0' ? `-${weightLoss} lbs` : 'No data'}
                  </p>
                  <p className="text-xs text-secondary">Fat loss achieved</p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Weight className="text-secondary text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Metabolic Flexibility</p>
                  <p className="text-2xl font-bold text-accent">87%</p>
                  <p className="text-xs text-accent">Adaptation progress</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Activity className="text-accent text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Warrior Badges</p>
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{badges.length}</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400">Achievements unlocked</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                  <Medal className="text-yellow-600 dark:text-yellow-400 text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Metabolic Science Indicators */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center mb-3">
                <Flame className="text-primary mr-2 h-5 w-5" />
                <h3 className="font-semibold text-foreground">Ketogenesis Status</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                Your body is efficiently converting fat to ketones for clean energy
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-primary">Blood Ketones: 2.1 mmol/L</span>
                <Badge variant="secondary" className="bg-primary/20 text-primary">Optimal Range</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center mb-3">
                <Activity className="text-accent mr-2 h-5 w-5" />
                <h3 className="font-semibold text-foreground">Autophagy Activity</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                Cellular cleanup and repair processes are actively engaged
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-accent">Fasting Window: 16h</span>
                <Badge variant="secondary" className="bg-accent/20 text-accent">Peak Repair</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <CardContent className="p-6">
              <div className="flex items-center mb-3">
                <Brain className="text-secondary mr-2 h-5 w-5" />
                <h3 className="font-semibold text-foreground">Cognitive Performance</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                Ketones providing steady fuel for enhanced mental clarity
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-secondary">Mental Energy: High</span>
                <Badge variant="secondary" className="bg-secondary/20 text-secondary">Sharp Focus</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Progress Chart */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Metabolic Transformation Progress</h3>
                <ProgressChart data={progressEntries} />
                <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                  <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded">
                    <p className="text-xs text-red-600 dark:text-red-400 font-medium">Carbs</p>
                    <p className="text-sm font-bold text-red-600 dark:text-red-400">&lt;10%</p>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded">
                    <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">Protein</p>
                    <p className="text-sm font-bold text-yellow-600 dark:text-yellow-400">20%</p>
                  </div>
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded">
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Fat</p>
                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">70%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Warrior Achievements */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Warrior Achievements</h3>
                <div className="space-y-3">
                  {badges.slice(0, 3).map((badge: any) => (
                    <div key={badge.id} className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                        <Medal className="text-yellow-600 dark:text-yellow-400 h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{badge.badgeName}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(badge.earnedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  {badges.length === 0 && (
                    <div className="text-center py-4">
                      <Shield className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Begin your warrior journey</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Primal Actions */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Primal Actions</h3>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-primary/5">
                    <Weight className="mr-3 h-4 w-4 text-primary" />
                    Track Body Composition
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-accent/5">
                    <Zap className="mr-3 h-4 w-4 text-accent" />
                    Log Ketone Levels
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-secondary/5">
                    <Brain className="mr-3 h-4 w-4 text-secondary" />
                    Rate Mental Clarity
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-foreground hover:bg-primary/5">
                    <RotateCcw className="mr-3 h-4 w-4 text-primary" />
                    Retake Warrior Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Current Metabolic Strategy */}
        {assessment && (
          <Card className="mt-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <Target className="text-primary mr-2 h-5 w-5" />
                <h3 className="font-semibold text-foreground">Current Metabolic Strategy</h3>
              </div>
              <div className="grid md:grid-cols-4 gap-4">
                <Badge variant="outline" className="px-4 py-2 justify-center border-primary/30 text-foreground">
                  {assessment.targetCalories} cal/day
                  <span className="block text-xs text-primary">15% deficit</span>
                </Badge>
                <Badge variant="outline" className="px-4 py-2 justify-center border-yellow-300 dark:border-yellow-700 text-foreground">
                  {assessment.targetProtein}g protein
                  <span className="block text-xs text-yellow-600 dark:text-yellow-400">20% of calories</span>
                </Badge>
                <Badge variant="outline" className="px-4 py-2 justify-center border-accent/30 text-foreground">
                  {assessment.primaryGoal?.replace('_', ' ')}
                  <span className="block text-xs text-accent">Primary focus</span>
                </Badge>
                <Badge variant="outline" className="px-4 py-2 justify-center border-secondary/30 text-foreground">
                  {assessment.activityLevel?.replace('_', ' ')} activity
                  <span className="block text-xs text-secondary">TDEE multiplier</span>
                </Badge>
              </div>
              
              <div className="mt-4 p-4 bg-card/50 rounded-lg border border-border/50">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Metabolic Approach:</strong> Your current strategy maintains ketosis through 
                  carb restriction (&lt;10%), adequate protein for muscle preservation (20%), and high healthy fats (70%) 
                  for sustained energy and hormone production.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
