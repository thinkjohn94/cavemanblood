import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { askNutritionQuestion, generateMealSuggestions } from "./gemini";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Assessment routes
  app.post('/api/assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const userId = user.id;
      
      // Calculate targets based on assessment data
      const {
        age,
        biologicalSex,
        heightFeet,
        heightInches,
        currentWeight,
        activityLevel,
        primaryGoal
      } = req.body;

      // Simple BMR calculation (Mifflin-St Jeor)
      const heightCm = (heightFeet * 12 + heightInches) * 2.54;
      const weightKg = parseFloat(currentWeight) * 0.453592;
      
      let bmr;
      if (biologicalSex === 'male') {
        bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
      } else {
        bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
      }

      // Activity multipliers
      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9
      };

      let tdee = bmr * (activityMultipliers[activityLevel as keyof typeof activityMultipliers] || 1.2);

      // Adjust based on goal
      if (primaryGoal === 'fat_loss') {
        tdee *= 0.8; // 20% deficit
      } else if (primaryGoal === 'muscle_gain') {
        tdee *= 1.1; // 10% surplus
      }

      const targetCalories = Math.round(tdee);
      const targetProtein = Math.round(weightKg * 2.2); // 1g per lb
      const targetFats = Math.round((targetCalories * 0.25) / 9); // 25% of calories
      const targetCarbs = Math.round((targetCalories - (targetProtein * 4) - (targetFats * 9)) / 4);

      const assessment = await storage.createAssessment({
        userId,
        ...req.body,
        targetCalories,
        targetProtein,
        targetCarbs,
        targetFats,
      });

      res.json(assessment);
    } catch (error) {
      console.error("Error creating assessment:", error);
      res.status(500).json({ message: "Failed to create assessment" });
    }
  });

  app.get('/api/assessments/latest', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const userId = user.id;
      const assessment = await storage.getLatestAssessment(userId);
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      res.status(500).json({ message: "Failed to fetch assessment" });
    }
  });

  // AI Advisor routes
  app.post('/api/advisor/ask', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const userId = user.id;
      const { question } = req.body;

      if (!question) {
        return res.status(400).json({ message: "Question is required" });
      }

      // Get user's latest assessment for context
      const assessment = await storage.getLatestAssessment(userId);
      
      const userContext = assessment ? {
        targetCalories: assessment.targetCalories,
        targetProtein: assessment.targetProtein,
        targetCarbs: assessment.targetCarbs,
        targetFats: assessment.targetFats,
        primaryGoal: assessment.primaryGoal,
        dietaryRestrictions: assessment.dietaryRestrictions,
        healthConditions: assessment.healthConditions,
      } : undefined;

      const response = await askNutritionQuestion({
        question,
        userContext,
      });

      res.json(response);
    } catch (error) {
      console.error("AI Advisor error:", error);
      res.status(500).json({ message: "Failed to get nutrition advice" });
    }
  });

  // Ingredient routes
  app.get('/api/ingredients', async (req, res) => {
    try {
      const { search } = req.query;
      let ingredients;
      
      if (search) {
        ingredients = await storage.searchIngredients(search as string);
      } else {
        ingredients = await storage.getAllIngredients();
      }
      
      res.json(ingredients);
    } catch (error) {
      console.error("Error fetching ingredients:", error);
      res.status(500).json({ message: "Failed to fetch ingredients" });
    }
  });

  // Meal planning routes
  app.get('/api/meal-plans', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) return res.status(404).json({ message: "User not found" });
      const userId = user.id;
      const { date } = req.query;
      
      const targetDate = date ? new Date(date as string) : new Date();
      const mealPlan = await storage.getMealPlan(userId, targetDate);
      
      if (mealPlan) {
        const entries = await storage.getMealEntries(mealPlan.id);
        res.json({ ...mealPlan, entries });
      } else {
        res.json(null);
      }
    } catch (error) {
      console.error("Error fetching meal plan:", error);
      res.status(500).json({ message: "Failed to fetch meal plan" });
    }
  });

  app.post('/api/meal-plans', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) return res.status(404).json({ message: "User not found" });
      const userId = user.id;
      const { date } = req.body;
      
      const mealPlan = await storage.createMealPlan({
        userId,
        date: new Date(date || new Date()),
      });

      res.json(mealPlan);
    } catch (error) {
      console.error("Error creating meal plan:", error);
      res.status(500).json({ message: "Failed to create meal plan" });
    }
  });

  app.post('/api/meal-entries', isAuthenticated, async (req: any, res) => {
    try {
      const entry = await storage.addMealEntry(req.body);
      res.json(entry);
    } catch (error) {
      console.error("Error adding meal entry:", error);
      res.status(500).json({ message: "Failed to add meal entry" });
    }
  });

  app.delete('/api/meal-entries/:id', isAuthenticated, async (req, res) => {
    try {
      await storage.deleteMealEntry(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting meal entry:", error);
      res.status(500).json({ message: "Failed to delete meal entry" });
    }
  });

  // Progress tracking routes
  app.get('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) return res.status(404).json({ message: "User not found" });
      const userId = user.id;
      const { days } = req.query;
      
      const entries = await storage.getProgressEntries(userId, days ? parseInt(days as string) : undefined);
      res.json(entries);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.post('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) return res.status(404).json({ message: "User not found" });
      const userId = user.id;
      
      const entry = await storage.addProgressEntry({
        userId,
        ...req.body,
        date: new Date(req.body.date || new Date()),
      });

      res.json(entry);
    } catch (error) {
      console.error("Error adding progress entry:", error);
      res.status(500).json({ message: "Failed to add progress entry" });
    }
  });

  // Badge routes
  app.get('/api/badges', isAuthenticated, async (req: any, res) => {
    try {
      const userEmail = req.user.claims.email;
      const user = await storage.getUserByEmail(userEmail);
      if (!user) return res.status(404).json({ message: "User not found" });
      const userId = user.id;
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  // Community routes
  app.get('/api/community/posts', async (req, res) => {
    try {
      const { category, limit } = req.query;
      const posts = await storage.getCommunityPosts(
        category as string,
        limit ? parseInt(limit as string) : undefined
      );
      res.json(posts);
    } catch (error) {
      console.error("Error fetching community posts:", error);
      res.status(500).json({ message: "Failed to fetch community posts" });
    }
  });

  app.post('/api/community/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const post = await storage.createCommunityPost({
        userId,
        ...req.body,
      });

      res.json(post);
    } catch (error) {
      console.error("Error creating community post:", error);
      res.status(500).json({ message: "Failed to create community post" });
    }
  });

  // Meal suggestions
  app.post('/api/meal-suggestions', isAuthenticated, async (req: any, res) => {
    try {
      const suggestions = await generateMealSuggestions(req.body);
      res.json({ suggestions });
    } catch (error) {
      console.error("Error generating meal suggestions:", error);
      res.status(500).json({ message: "Failed to generate meal suggestions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
