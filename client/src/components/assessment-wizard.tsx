import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface AssessmentData {
  age: number;
  biologicalSex: string;
  heightFeet: number;
  heightInches: number;
  currentWeight: number;
  targetWeight?: number;
  activityLevel: string;
  primaryGoal: string;
  dietaryRestrictions: string[];
  healthConditions: string[];
}

interface AssessmentWizardProps {
  onComplete: (data: AssessmentData) => void;
  isLoading?: boolean;
}

export default function AssessmentWizard({ onComplete, isLoading }: AssessmentWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  const [formData, setFormData] = useState<Partial<AssessmentData>>({
    dietaryRestrictions: [],
    healthConditions: [],
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof AssessmentData]?.includes(item)
        ? (prev[field as keyof AssessmentData] as string[]).filter(i => i !== item)
        : [...(prev[field as keyof AssessmentData] as string[] || []), item]
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData as AssessmentData);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = Math.round((currentStep / totalSteps) * 100);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Basic Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={formData.age || ''}
                  onChange={(e) => updateFormData('age', parseInt(e.target.value))}
                />
              </div>
              <div>
                <Label htmlFor="sex">Biological Sex</Label>
                <Select onValueChange={(value) => updateFormData('biologicalSex', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Height</Label>
                <div className="flex space-x-2">
                  <Input
                    type="number"
                    placeholder="Feet"
                    value={formData.heightFeet || ''}
                    onChange={(e) => updateFormData('heightFeet', parseInt(e.target.value))}
                  />
                  <Input
                    type="number"
                    placeholder="Inches"
                    value={formData.heightInches || ''}
                    onChange={(e) => updateFormData('heightInches', parseInt(e.target.value))}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="weight">Current Weight (lbs)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="Enter weight"
                  value={formData.currentWeight || ''}
                  onChange={(e) => updateFormData('currentWeight', parseFloat(e.target.value))}
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Activity & Goals</h2>
            <div className="grid gap-6">
              <div>
                <Label>Activity Level</Label>
                <Select onValueChange={(value) => updateFormData('activityLevel', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your activity level..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                    <SelectItem value="light">Light (light exercise 1-3 days/week)</SelectItem>
                    <SelectItem value="moderate">Moderate (moderate exercise 3-5 days/week)</SelectItem>
                    <SelectItem value="active">Active (hard exercise 6-7 days/week)</SelectItem>
                    <SelectItem value="very_active">Very Active (very hard exercise, physical job)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Primary Goal</Label>
                <Select onValueChange={(value) => updateFormData('primaryGoal', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your primary goal..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fat_loss">Fat Loss</SelectItem>
                    <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="health_optimization">Health Optimization</SelectItem>
                    <SelectItem value="disease_reversal">Disease Reversal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="targetWeight">Target Weight (lbs) - Optional</Label>
                <Input
                  id="targetWeight"
                  type="number"
                  placeholder="Enter target weight"
                  value={formData.targetWeight || ''}
                  onChange={(e) => updateFormData('targetWeight', parseFloat(e.target.value))}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Dietary Restrictions</h2>
            <p className="text-gray-600 mb-4">Select any that apply to you:</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Vegetarian',
                'Vegan',
                'Gluten-free',
                'Dairy-free',
                'Nut allergies',
                'Shellfish allergies',
                'Low sodium',
                'Kosher',
                'Halal',
                'None'
              ].map((restriction) => (
                <div key={restriction} className="flex items-center space-x-2">
                  <Checkbox
                    id={restriction}
                    checked={formData.dietaryRestrictions?.includes(restriction) || false}
                    onCheckedChange={() => toggleArrayItem('dietaryRestrictions', restriction)}
                  />
                  <Label htmlFor={restriction}>{restriction}</Label>
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Health Conditions</h2>
            <p className="text-gray-600 mb-4">Select any conditions you're managing (optional):</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Type 2 Diabetes',
                'Pre-diabetes',
                'High Blood Pressure',
                'High Cholesterol',
                'PCOS',
                'Thyroid Issues',
                'Digestive Issues',
                'Metabolic Syndrome',
                'Insulin Resistance',
                'None'
              ].map((condition) => (
                <div key={condition} className="flex items-center space-x-2">
                  <Checkbox
                    id={condition}
                    checked={formData.healthConditions?.includes(condition) || false}
                    onCheckedChange={() => toggleArrayItem('healthConditions', condition)}
                  />
                  <Label htmlFor={condition}>{condition}</Label>
                </div>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Lifestyle Preferences</h2>
            <div className="space-y-6">
              <div>
                <Label>How many meals do you prefer per day?</Label>
                <Select onValueChange={(value) => updateFormData('mealsPerDay', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 meal (OMAD)</SelectItem>
                    <SelectItem value="2">2 meals</SelectItem>
                    <SelectItem value="3">3 meals</SelectItem>
                    <SelectItem value="4">4+ meals</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Do you practice intermittent fasting?</Label>
                <Select onValueChange={(value) => updateFormData('intermittentFasting', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No</SelectItem>
                    <SelectItem value="16:8">16:8 (16 hours fast, 8 hour eating window)</SelectItem>
                    <SelectItem value="18:6">18:6 (18 hours fast, 6 hour eating window)</SelectItem>
                    <SelectItem value="20:4">20:4 (20 hours fast, 4 hour eating window)</SelectItem>
                    <SelectItem value="24h">24 hour fasts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Review Your Information</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Age:</strong> {formData.age}
                </div>
                <div>
                  <strong>Sex:</strong> {formData.biologicalSex}
                </div>
                <div>
                  <strong>Height:</strong> {formData.heightFeet}'{formData.heightInches}"
                </div>
                <div>
                  <strong>Current Weight:</strong> {formData.currentWeight} lbs
                </div>
                <div>
                  <strong>Activity Level:</strong> {formData.activityLevel?.replace('_', ' ')}
                </div>
                <div>
                  <strong>Primary Goal:</strong> {formData.primaryGoal?.replace('_', ' ')}
                </div>
              </div>
              {formData.dietaryRestrictions && formData.dietaryRestrictions.length > 0 && (
                <div>
                  <strong>Dietary Restrictions:</strong> {formData.dietaryRestrictions.join(', ')}
                </div>
              )}
              {formData.healthConditions && formData.healthConditions.length > 0 && (
                <div>
                  <strong>Health Conditions:</strong> {formData.healthConditions.join(', ')}
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{progressPercentage}% complete</span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>

      {/* Assessment Form */}
      <Card>
        <CardContent className="p-8">
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button
              onClick={nextStep}
              disabled={isLoading}
            >
              {currentStep === totalSteps ? (
                isLoading ? 'Creating Plan...' : 'Complete Assessment'
              ) : (
                <>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
