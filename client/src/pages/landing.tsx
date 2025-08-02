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
