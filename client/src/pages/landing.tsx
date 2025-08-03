import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Leaf, Brain, Target, Users, Calculator, TrendingUp, Activity } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export default function Landing() {
  const [age, setAge] = useState(35);
  const [sex, setSex] = useState("male");
  const [weight, setWeight] = useState(175);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(11);
  const [activity, setActivity] = useState(1.55);
  const [activeTab, setActiveTab] = useState("practice");
  const [activeDiet, setActiveDiet] = useState("keto");
  const chartRef = useRef<Chart | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

  const dietData = {
    keto: {
      title: 'Ketogenic Diet',
      text: 'Maximizes fat burning and offers potent metabolic benefits but is highly restrictive, making long-term adherence a significant challenge.',
      macros: [5, 20, 75, 9, 3] as number[] // [Carbs %, Protein %, Fat %, Restrictiveness (1-10), Sustainability (1-10)]
    },
    mediterranean: {
      title: 'Mediterranean Diet',
      text: 'A balanced, sustainable approach rich in whole foods, linked to excellent long-term heart and brain health. Widely considered a gold standard for longevity.',
      macros: [45, 15, 40, 4, 8] as number[]
    },
    lowfat: {
      title: 'Conventional Low-Fat Diet',
      text: 'Focuses on reducing fat intake to lower calories and LDL cholesterol. Can be effective for weight loss but may be less effective for improving insulin resistance.',
      macros: [55, 20, 25, 6, 5] as number[]
    }
  };

  const updateDietChart = (diet: keyof typeof dietData) => {
    console.log('Updating diet chart for:', diet);
    
    const canvas = document.getElementById('diet-comparison-chart') as HTMLCanvasElement;
    if (!canvas) {
      console.error('Canvas element not found');
      return;
    }

    if (!chartRef.current) {
      console.log('Creating new chart');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error('Cannot get canvas context');
        return;
      }

      chartRef.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['Carbs (%)', 'Protein (%)', 'Fat (%)', 'Restrictiveness', 'Sustainability'],
          datasets: [{
            label: 'Diet Profile',
            data: dietData[diet].macros,
            backgroundColor: 'rgba(255, 119, 51, 0.2)', // CavemanBlood orange
            borderColor: 'rgba(255, 119, 51, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(255, 119, 51, 1)',
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: {
                display: true
              },
              suggestedMin: 0,
              suggestedMax: 100,
              ticks: {
                display: false,
                stepSize: 20
              },
              pointLabels: {
                font: {
                  size: 12
                }
              }
            }
          },
          plugins: {
            legend: {
              display: false
            }
          }
        }
      });
    } else {
      console.log('Updating existing chart');
      chartRef.current.data.datasets[0].data = [...dietData[diet].macros];
      chartRef.current.update();
    }

    // Update text content
    const titleElement = document.getElementById('diet-title');
    const textElement = document.getElementById('diet-text');
    if (titleElement) titleElement.textContent = dietData[diet].title;
    if (textElement) textElement.textContent = dietData[diet].text;

    // Update button styles
    document.querySelectorAll('.diet-btn').forEach(btn => {
      const btnElement = btn as HTMLElement;
      btnElement.classList.remove('bg-primary', 'text-primary-foreground');
      btnElement.classList.add('bg-muted', 'text-muted-foreground');
    });
    
    const activeBtn = document.querySelector(`.diet-btn[data-diet="${diet}"]`) as HTMLElement;
    if (activeBtn) {
      activeBtn.classList.remove('bg-muted', 'text-muted-foreground');
      activeBtn.classList.add('bg-primary', 'text-primary-foreground');
    }

    setActiveDiet(diet);
  };



  useEffect(() => {
    // Initialize chart when practice tab becomes active
    if (activeTab === 'practice') {
      const timer = setTimeout(() => {
        updateDietChart('keto');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  useEffect(() => {
    // Cleanup chart on unmount
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            A Principles-Based Approach to Primal Nutrition
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground mb-8">
            This interactive guide translates complex metabolic science into a practical framework for health. 
            Discover your body's true needs and learn how to fuel it for longevity and disease reversal.
          </p>
          
          {/* Video Introduction Section */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Understanding CavemanBlood: Ancient Wisdom Meets Modern Science
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Watch this essential introduction to discover how ancestral nutrition principles can transform your health and unleash your primal potential.
                </p>
                
                {/* YouTube Video Embed */}
                <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/55jZMEEr_Os?rel=0&modestbranding=1&showinfo=0"
                    title="CavemanBlood: Understanding Primal Nutrition Concepts"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                
                {/* Video Call-to-Action */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground mb-4">
                    Ready to start your primal nutrition journey? Use the tools below to discover your personalized approach.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button 
                      onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Calculate My Needs
                    </Button>
                    <Link href="/auth">
                      <Button 
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        Join the Brotherhood
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main>
          {/* Interactive Calculator Section */}
          <section id="calculator" className="bg-card p-6 md:p-8 rounded-2xl shadow-lg mb-12 border border-border">
            <h2 className="text-3xl font-bold text-center mb-2 text-foreground">Personalized Metabolic Calculator</h2>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
              Start by understanding your unique energy needs. Enter your details below to calculate your Basal Metabolic Rate (BMR) 
              and Total Daily Energy Expenditure (TDEE), then see your personalized targets for a ketogenic approach.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Calculator Form */}
              <div className="space-y-4">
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
                <Button 
                  onClick={calculateNeeds}
                  className="w-full bg-primary hover:bg-primary/90 font-bold py-3 px-4"
                >
                  Calculate My Needs
                </Button>
              </div>

              {/* Results Display */}
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-4 text-foreground">Your Estimated Daily Targets</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                    <p className="text-sm text-primary font-medium">Total Calories (TDEE)</p>
                    <p className="text-3xl font-bold text-primary">{results.tdee}</p>
                  </div>
                  <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                    <p className="text-sm text-accent font-medium">Target with 15% Deficit</p>
                    <p className="text-3xl font-bold text-accent">{results.targetCalories}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded border border-red-200 dark:border-red-800">
                    <p className="font-semibold text-red-600 dark:text-red-400">Carbs (&lt;10%)</p>
                    <p className="text-red-600 dark:text-red-400 font-bold">{results.carbsGrams}g</p>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded border border-yellow-200 dark:border-yellow-800">
                    <p className="font-semibold text-yellow-600 dark:text-yellow-400">Protein (20%)</p>
                    <p className="text-yellow-600 dark:text-yellow-400 font-bold">{results.proteinGrams}g</p>
                  </div>
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded border border-indigo-200 dark:border-indigo-800">
                    <p className="font-semibold text-indigo-600 dark:text-indigo-400">Fat (70%)</p>
                    <p className="text-indigo-600 dark:text-indigo-400 font-bold">{results.fatGrams}g</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Knowledge Hub with Tabs */}
          <section id="knowledge-hub" className="mb-12">
            <div className="flex justify-center mb-8 border-b border-border">
              <button 
                onClick={() => setActiveTab("science")}
                className={`text-lg font-semibold py-3 px-6 border-b-2 transition-all ${
                  activeTab === "science" 
                    ? "border-primary text-primary bg-primary/5" 
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                The Science
              </button>
              <button 
                onClick={() => setActiveTab("practice")}
                className={`text-lg font-semibold py-3 px-6 border-b-2 transition-all ${
                  activeTab === "practice" 
                    ? "border-primary text-primary bg-primary/5" 
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                The Practice
              </button>
            </div>

            {/* Science Tab */}
            {activeTab === "science" && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-center mb-2 text-foreground">Understanding the Metabolic Shift</h3>
                  <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                    This strategy works by re-engineering your body's fuel system. By restricting carbohydrates, you force a shift 
                    from burning glucose (sugar) to burning fat and ketones for energy. This restores metabolic flexibility, a hallmark of robust health.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <Card className="bg-card border-border">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-xl mb-3 text-primary">Ketogenesis: The Body's Fat-Burning Engine</h4>
                        <p className="text-muted-foreground mb-4">
                          When carb intake is low, insulin levels drop. This signals the liver to convert fatty acids into ketone bodies. 
                          These ketones become a primary, clean-burning fuel source, especially for the brain.
                        </p>
                        <div className="space-y-3">
                          <div className="border-l-4 border-primary bg-primary/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>1. Low Carb Intake:</strong> Drastically reducing carbs lowers blood sugar and insulin.
                          </div>
                          <div className="border-l-4 border-primary bg-primary/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>2. Fat Release:</strong> Low insulin allows fat to be released from adipose tissue.
                          </div>
                          <div className="border-l-4 border-primary bg-primary/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>3. Liver Conversion:</strong> The liver converts these fatty acids into ketone bodies (BHB & Acetoacetate).
                          </div>
                          <div className="border-l-4 border-primary bg-primary/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>4. Fuel for Body & Brain:</strong> Ketones are used by muscles and the brain for efficient energy.
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-card border-border">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-xl mb-3 text-accent">Autophagy: Cellular Cleanup & Repair</h4>
                        <p className="text-muted-foreground mb-4">
                          A modest calorie deficit activates autophagy, the body's recycling program. It clears out damaged cells and proteins, 
                          reducing inflammation and promoting regeneration. This process is key to the longevity benefits of caloric restriction.
                        </p>
                        <div className="space-y-3">
                          <div className="border-l-4 border-accent bg-accent/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>1. Caloric Deficit:</strong> Eating slightly fewer calories than you burn creates mild, beneficial stress.
                          </div>
                          <div className="border-l-4 border-accent bg-accent/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>2. AMPK Activation:</strong> The body's energy sensor (AMPK) is activated, signaling low energy.
                          </div>
                          <div className="border-l-4 border-accent bg-accent/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>3. mTOR Inhibition:</strong> The growth signal (mTOR) is suppressed, allowing for repair mode.
                          </div>
                          <div className="border-l-4 border-accent bg-accent/5 p-3 rounded-r-lg transition-all hover:translate-y-[-2px] hover:shadow-md">
                            <strong>4. Cellular Recycling:</strong> Autophagy begins, engulfing and recycling damaged cellular parts.
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-center mb-2 text-foreground">Health Outcomes & The Cholesterol Question</h3>
                  <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                    The evidence shows profound benefits for metabolic diseases. However, it's important to understand the nuanced effects 
                    on markers like LDL cholesterol in the context of overall metabolic health.
                  </p>
                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="bg-card border-border transition-all hover:scale-105 hover:shadow-lg">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-lg mb-2 text-blue-600">Diabetes Reversal</h4>
                        <p className="text-muted-foreground">
                          By removing the primary driver of high blood sugar (carbs), this approach is highly effective for improving glycemic control 
                          and can lead to T2D remission in over 50% of patients, especially when adopted early.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border transition-all hover:scale-105 hover:shadow-lg">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-lg mb-2 text-blue-600">Cardiovascular Health</h4>
                        <p className="text-muted-foreground">
                          This diet reliably lowers triglycerides and raises HDL ("good") cholesterol—two key markers of heart health. 
                          It can also lead to reductions in blood pressure, further decreasing cardiovascular risk.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border transition-all hover:scale-105 hover:shadow-lg">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-lg mb-2 text-blue-600">The LDL Nuance</h4>
                        <p className="text-muted-foreground">
                          While some people see a rise in LDL ("bad") cholesterol, the diet also shifts LDL particles to a larger, less harmful type. 
                          In the context of low inflammation and excellent metabolic health, elevated LDL may not carry the same risk.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {/* Practice Tab */}
            {activeTab === "practice" && (
              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-bold text-center mb-2 text-foreground">Getting Started & Managing the Transition</h3>
                  <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                    The first week can be challenging as your body adapts. This "keto flu" is temporary and manageable with the right strategies.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8">
                    <Card className="bg-card border-border">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-xl mb-3 text-orange-600">Managing the "Keto Flu"</h4>
                        <p className="text-muted-foreground mb-4">
                          Symptoms like headache and fatigue are usually caused by dehydration and electrolyte loss. Proactive management is key.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                          <li><strong>Hydrate & Salt:</strong> Drink plenty of water (2.5L+) and liberally salt your food. A cup of bone broth can work wonders.</li>
                          <li><strong>Replenish Electrolytes:</strong> Focus on potassium (avocado, spinach) and magnesium (nuts, seeds) to prevent cramps.</li>
                          <li><strong>Go Easy on Exercise:</strong> Stick to light activity like walking during the first week of adaptation.</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="bg-card border-border">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-xl mb-3 text-teal-600">Monitoring Your Progress</h4>
                        <p className="text-muted-foreground mb-4">
                          Confirming you're in nutritional ketosis can be motivating. The optimal range is typically 1.5 - 3.0 mmol/L.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                          <li><strong>Blood Meters:</strong> Most accurate method, measures BHB directly. The gold standard.</li>
                          <li><strong>Breath Meters:</strong> Convenient and non-invasive, measures acetone. Good for daily tracking.</li>
                          <li><strong>Urine Strips:</strong> Inexpensive for beginners, but become unreliable as your body adapts.</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-center mb-2 text-foreground">Diet Comparison & Sustainability</h3>
                  <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
                    A ketogenic diet is a powerful tool, but it's not the only path. Understanding how it compares to other strategies is crucial 
                    for long-term success. The best diet is one you can sustain.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="bg-card border border-border rounded-xl p-6">
                      <div className="h-64 relative mb-4">
                        <canvas ref={canvasRef} id="diet-comparison-chart" className="w-full h-full"></canvas>
                      </div>
                      <div className="flex justify-center gap-2 mb-4">
                        <button 
                          className="diet-btn bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium transition-colors"
                          data-diet="keto"
                          onClick={() => updateDietChart('keto')}
                        >
                          Ketogenic
                        </button>
                        <button 
                          className="diet-btn bg-muted text-muted-foreground px-4 py-2 rounded-lg font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                          data-diet="mediterranean"
                          onClick={() => updateDietChart('mediterranean')}
                        >
                          Mediterranean
                        </button>
                        <button 
                          className="diet-btn bg-muted text-muted-foreground px-4 py-2 rounded-lg font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                          data-diet="lowfat"
                          onClick={() => updateDietChart('lowfat')}
                        >
                          Low-Fat
                        </button>
                      </div>
                      <div id="diet-description" className="bg-background p-6 rounded-xl border border-border">
                        <h4 id="diet-title" className="font-bold text-xl mb-2 text-foreground">Ketogenic Diet</h4>
                        <p id="diet-text" className="text-muted-foreground">Maximizes fat burning and offers potent metabolic benefits but is highly restrictive, making long-term adherence a significant challenge.</p>
                      </div>
                    </div>
                    <div>
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                        <h4 className="font-bold text-lg text-yellow-800 dark:text-yellow-200 mb-2">Diet Comparison Insights</h4>
                        <p className="text-yellow-700 dark:text-yellow-300 text-sm mb-3">
                          The radar chart visualizes how each diet approach differs across key metrics. Higher values indicate more of that characteristic.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-yellow-700 dark:text-yellow-300 text-sm">
                          <li><strong>Carbs/Protein/Fat:</strong> Macronutrient distribution percentages</li>
                          <li><strong>Restrictiveness:</strong> How limiting the diet is (1-10 scale)</li>
                          <li><strong>Sustainability:</strong> Long-term adherence potential (1-10 scale)</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                        <h4 className="font-bold text-lg text-red-800 dark:text-red-200 mb-2">Important Considerations</h4>
                        <p className="text-red-700 dark:text-red-300 text-sm">
                          No single diet is perfect for everyone. The "best" diet is one you can follow consistently while meeting your health goals. 
                          Consider your lifestyle, preferences, and health conditions when choosing an approach.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-white text-lg font-bold">⚡</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-amber-800 dark:text-amber-200 mb-2">Important Disclaimer</h4>
                      <p className="text-amber-700 dark:text-amber-300 text-sm">
                        This is a powerful intervention and is not suitable for everyone. Always consult a healthcare professional before making 
                        significant dietary changes, especially if you have pre-existing conditions, are pregnant, or have a history of eating disorders.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* CavemanBlood Platform Features */}
          <section className="mb-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Complete Primal Nutrition Platform</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Beyond the science, unlock a comprehensive system for mastering ancestral nutrition principles with warrior-focused tools and community.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <Card className="text-center hover:shadow-lg transition-shadow border-border bg-card">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Brain className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">Primal Knowledge Hub</h3>
                  <p className="text-muted-foreground text-sm">
                    Master ancient nutrition wisdom with modern science and interactive content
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
                    Discover your optimal nutrition blueprint for peak male performance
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
                    Get expert guidance on ancestral nutrition principles and protocols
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
                    Join a tribe of men mastering primal nutrition and ancestral health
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
          </section>
        </main>
      </div>
    </div>
  );
}