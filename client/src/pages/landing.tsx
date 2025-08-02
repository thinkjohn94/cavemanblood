import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Leaf, Brain, Target, Users, Calculator, TrendingUp, Activity } from "lucide-react";
import { useState, useEffect } from "react";

export default function Landing() {
  const [age, setAge] = useState(35);
  const [sex, setSex] = useState("male");
  const [weight, setWeight] = useState(175);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(11);
  const [activity, setActivity] = useState(1.55);
  const [results, setResults] = useState({
    tdee: 2756,
    targetCalories: 2343,
    carbsGrams: 59,
    proteinGrams: 117,
    fatGrams: 182
  });

  const calculateNeeds = () => {
    const totalHeightIn = (heightFt * 12) + heightIn;
    const weightKg = weight * 0.453592;
    const heightCm = totalHeightIn * 2.54;

    let bmr;
    if (sex === 'male') {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5;
    } else {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
    }

    const tdee = bmr * activity;
    const targetCalories = tdee * 0.85;

    const carbsGrams = Math.round((targetCalories * 0.10) / 4);
    const proteinGrams = Math.round((targetCalories * 0.20) / 4);
    const fatGrams = Math.round((targetCalories * 0.70) / 9);

    setResults({
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      carbsGrams,
      proteinGrams,
      fatGrams
    });
  };

  useEffect(() => {
    calculateNeeds();
  }, [age, sex, weight, heightFt, heightIn, activity]);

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

      {/* Hero Section with Interactive Calculator */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Unleash Your Primal Nutrition Power
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Start by understanding your unique energy needs. Calculate your personalized targets for a warrior's ketogenic approach.
          </p>
        </div>

        {/* Interactive Metabolic Calculator */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-16 shadow-lg">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Calculator className="text-primary text-3xl mr-3" />
              <h2 className="text-3xl font-bold text-foreground">Warrior Metabolic Calculator</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover your body's true needs and get personalized macros for optimal fat-burning and performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Calculator Form */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age" className="text-foreground font-medium">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="bg-background border-border"
                  />
                </div>
                <div>
                  <Label htmlFor="sex" className="text-foreground font-medium">Sex</Label>
                  <Select value={sex} onValueChange={setSex}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="weight" className="text-foreground font-medium">Weight (lbs)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label className="text-foreground font-medium">Height</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    placeholder="ft"
                    className="bg-background border-border"
                  />
                  <Input
                    type="number"
                    value={heightIn}
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                    placeholder="in"
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="activity" className="text-foreground font-medium">Activity Level</Label>
                <Select value={activity.toString()} onValueChange={(val) => setActivity(Number(val))}>
                  <SelectTrigger className="bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1.2">Sedentary (little to no exercise)</SelectItem>
                    <SelectItem value="1.375">Lightly Active (1-3 days/week)</SelectItem>
                    <SelectItem value="1.55">Moderately Active (3-5 days/week)</SelectItem>
                    <SelectItem value="1.725">Very Active (6-7 days/week)</SelectItem>
                    <SelectItem value="1.9">Extra Active (physical job & hard exercise)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results Display */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 border border-primary/20">
              <h3 className="text-2xl font-bold text-center text-foreground mb-6">Your Warrior Targets</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-card rounded-lg p-4 text-center border border-border">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="text-primary mr-2" />
                    <span className="text-sm font-medium text-muted-foreground">Total Calories (TDEE)</span>
                  </div>
                  <p className="text-3xl font-bold text-primary">{results.tdee}</p>
                </div>
                <div className="bg-card rounded-lg p-4 text-center border border-border">
                  <div className="flex items-center justify-center mb-2">
                    <Target className="text-accent mr-2" />
                    <span className="text-sm font-medium text-muted-foreground">Target (15% Deficit)</span>
                  </div>
                  <p className="text-3xl font-bold text-accent">{results.targetCalories}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                  <span className="font-semibold text-red-700 dark:text-red-300">Carbs (&lt;10%)</span>
                  <span className="font-bold text-red-600 dark:text-red-400">{results.carbsGrams}g</span>
                </div>
                <div className="flex justify-between items-center bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <span className="font-semibold text-yellow-700 dark:text-yellow-300">Protein (20%)</span>
                  <span className="font-bold text-yellow-600 dark:text-yellow-400">{results.proteinGrams}g</span>
                </div>
                <div className="flex justify-between items-center bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg border border-indigo-200 dark:border-indigo-800">
                  <span className="font-semibold text-indigo-700 dark:text-indigo-300">Fat (70%)</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{results.fatGrams}g</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <Button 
                  onClick={() => window.location.href = '/api/login'}
                  className="w-full bg-primary hover:bg-primary/90 text-lg py-3"
                >
                  Get Your Complete Nutrition Plan
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Features Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Complete Primal Nutrition Platform</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Beyond the calculator, unlock a comprehensive system for mastering ancestral nutrition principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="text-center hover:shadow-lg transition-shadow border-border bg-card">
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

          <Card className="text-center hover:shadow-lg transition-shadow border-border bg-card">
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

          <Card className="text-center hover:shadow-lg transition-shadow border-border bg-card">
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

          <Card className="text-center hover:shadow-lg transition-shadow border-border bg-card">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-yellow-600 dark:text-yellow-400 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Warrior Brotherhood</h3>
              <p className="text-muted-foreground text-sm">
                Join a tribe of men mastering primal nutrition
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Primal Nutrition Education Section */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">The Primal Nutrition Method</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Understand the metabolic science behind ancestral nutrition. Transform your body into a fat-burning machine while optimizing health markers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-primary font-bold">1</span>
                </div>
                Fat-Burning Engine
              </h3>
              <p className="text-muted-foreground mb-4">
                By restricting carbohydrates, you force a metabolic shift from burning glucose to burning fat and ketones for energy. This restores metabolic flexibility - a hallmark of robust health.
              </p>
              <div className="space-y-3">
                <div className="bg-primary/10 border-l-4 border-primary p-3 rounded-r-lg">
                  <strong className="text-foreground">Low Carb Intake:</strong> 
                  <span className="text-muted-foreground"> Reducing carbs lowers blood sugar and insulin</span>
                </div>
                <div className="bg-primary/10 border-l-4 border-primary p-3 rounded-r-lg">
                  <strong className="text-foreground">Fat Release:</strong> 
                  <span className="text-muted-foreground"> Low insulin allows fat to be released from storage</span>
                </div>
                <div className="bg-primary/10 border-l-4 border-primary p-3 rounded-r-lg">
                  <strong className="text-foreground">Ketone Production:</strong> 
                  <span className="text-muted-foreground"> Liver converts fatty acids into clean-burning ketones</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-accent font-bold">2</span>
                </div>
                Cellular Repair Mode
              </h3>
              <p className="text-muted-foreground mb-4">
                A modest calorie deficit activates autophagy - your body's recycling program. It clears damaged cells and proteins, reducing inflammation and promoting regeneration.
              </p>
              <div className="space-y-3">
                <div className="bg-accent/10 border-l-4 border-accent p-3 rounded-r-lg">
                  <strong className="text-foreground">Caloric Deficit:</strong> 
                  <span className="text-muted-foreground"> Creates beneficial metabolic stress</span>
                </div>
                <div className="bg-accent/10 border-l-4 border-accent p-3 rounded-r-lg">
                  <strong className="text-foreground">AMPK Activation:</strong> 
                  <span className="text-muted-foreground"> Body's energy sensor signals repair mode</span>
                </div>
                <div className="bg-accent/10 border-l-4 border-accent p-3 rounded-r-lg">
                  <strong className="text-foreground">Cellular Cleanup:</strong> 
                  <span className="text-muted-foreground"> Autophagy recycles damaged cellular parts</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-500 font-bold text-xl">⚡</span>
                </div>
                <h4 className="font-bold text-lg mb-2 text-foreground">Diabetes Reversal</h4>
                <p className="text-muted-foreground text-sm">
                  By removing the primary driver of high blood sugar, this approach can lead to T2D remission in over 50% of patients when adopted early.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-red-500 font-bold text-xl">❤️</span>
                </div>
                <h4 className="font-bold text-lg mb-2 text-foreground">Heart Health</h4>
                <p className="text-muted-foreground text-sm">
                  Reliably lowers triglycerides, raises HDL cholesterol, and can reduce blood pressure - key markers of cardiovascular health.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-500 font-bold text-xl">🧠</span>
                </div>
                <h4 className="font-bold text-lg mb-2 text-foreground">Mental Clarity</h4>
                <p className="text-muted-foreground text-sm">
                  Ketones provide clean, efficient fuel for the brain, leading to improved focus, mental clarity, and cognitive performance.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Practical Implementation Guide */}
          <div className="bg-gradient-to-br from-muted/30 to-muted/10 border border-muted-foreground/20 rounded-xl p-8 mt-12">
            <h3 className="text-2xl font-bold text-center text-foreground mb-8">Getting Started: The Warrior's Path</h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-card border border-orange-200 rounded-lg p-6">
                  <h4 className="text-lg font-bold text-foreground mb-4 flex items-center">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-bold">⚠️</span>
                    </div>
                    Managing the Transition
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    The first week can be challenging as your body adapts. This "keto flu" is temporary and manageable with the right strategies.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <span className="text-primary font-bold mr-2">•</span>
                      <span><strong>Hydrate & Salt:</strong> Drink 2.5L+ water daily and liberally salt your food</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary font-bold mr-2">•</span>
                      <span><strong>Electrolytes:</strong> Focus on potassium (avocado, spinach) and magnesium (nuts, seeds)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary font-bold mr-2">•</span>
                      <span><strong>Ease Into Exercise:</strong> Stick to light activity like walking during the first week</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-card border border-green-200 rounded-lg p-6">
                  <h4 className="text-lg font-bold text-foreground mb-4 flex items-center">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-bold">📊</span>
                    </div>
                    Track Your Progress
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Confirming you're in nutritional ketosis can be motivating. The optimal range is typically 1.5 - 3.0 mmol/L.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start">
                      <span className="text-primary font-bold mr-2">•</span>
                      <span><strong>Blood Meters:</strong> Most accurate method, measures BHB directly</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary font-bold mr-2">•</span>
                      <span><strong>Breath Meters:</strong> Convenient for daily monitoring</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary font-bold mr-2">•</span>
                      <span><strong>Energy & Focus:</strong> Notice improved mental clarity and stable energy</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-6 mt-8">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                  <span className="text-white text-lg font-bold">⚡</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-amber-800 dark:text-amber-200 mb-2">Important Disclaimer</h4>
                  <p className="text-amber-700 dark:text-amber-300 text-sm">
                    This is a powerful intervention and is not suitable for everyone. Always consult a healthcare professional before making significant dietary changes, especially if you have pre-existing conditions, are pregnant, or have a history of eating disorders.
                  </p>
                </div>
              </div>
            </div>
          </div>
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
