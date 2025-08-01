import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import ProgressChart from "@/components/progress-chart";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame, Weight, Target, Medal, Heart, RotateCcw } from "lucide-react";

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
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Your Health Dashboard</h1>
          <p className="text-gray-600">
            Track your progress and stay motivated on your nutrition journey.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Streak</p>
                  <p className="text-2xl font-bold text-primary">12 days</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Flame className="text-primary text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Weight Progress</p>
                  <p className="text-2xl font-bold text-secondary">
                    {weightLoss !== '0' ? `-${weightLoss} lbs` : 'No data'}
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Weight className="text-secondary text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Adherence</p>
                  <p className="text-2xl font-bold text-accent">87%</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Target className="text-accent text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Badges Earned</p>
                  <p className="text-2xl font-bold text-yellow-600">{badges.length}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Medal className="text-yellow-600 text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Progress Chart */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Weight Progress</h3>
                <ProgressChart data={progressEntries} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Badges */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Recent Badges</h3>
                <div className="space-y-3">
                  {badges.slice(0, 3).map((badge: any) => (
                    <div key={badge.id} className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Medal className="text-yellow-600 h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{badge.badgeName}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(badge.earnedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  {badges.length === 0 && (
                    <p className="text-sm text-gray-500">No badges earned yet</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    <Weight className="mr-3 h-4 w-4 text-gray-400" />
                    Log Weight
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Heart className="mr-3 h-4 w-4 text-gray-400" />
                    Update Biometrics
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <RotateCcw className="mr-3 h-4 w-4 text-gray-400" />
                    Retake Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Current Goals */}
        {assessment && (
          <Card className="mt-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Current Goals</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <Badge variant="outline" className="px-4 py-2 justify-center">
                  {assessment.targetCalories} calories/day
                </Badge>
                <Badge variant="outline" className="px-4 py-2 justify-center">
                  {assessment.targetProtein}g protein
                </Badge>
                <Badge variant="outline" className="px-4 py-2 justify-center">
                  {assessment.primaryGoal.replace('_', ' ')}
                </Badge>
                <Badge variant="outline" className="px-4 py-2 justify-center">
                  {assessment.activityLevel.replace('_', ' ')} activity
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
