import {
  users,
  assessments,
  ingredients,
  mealPlans,
  mealEntries,
  progressEntries,
  userBadges,
  communityPosts,
  type User,
  type UpsertUser,
  type InsertUser,
  type Assessment,
  type InsertAssessment,
  type Ingredient,
  type MealPlan,
  type InsertMealPlan,
  type MealEntry,
  type InsertMealEntry,
  type ProgressEntry,
  type InsertProgressEntry,
  type UserBadge,
  type CommunityPost,
  type InsertCommunityPost,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User operations (required for authentication)
  getUser(id: string): Promise<User | undefined>;
  getUserById(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Assessment operations
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getLatestAssessment(userId: string): Promise<Assessment | undefined>;
  updateAssessment(id: string, data: Partial<InsertAssessment>): Promise<Assessment>;
  
  // Ingredient operations
  getAllIngredients(): Promise<Ingredient[]>;
  searchIngredients(query: string): Promise<Ingredient[]>;
  getIngredient(id: string): Promise<Ingredient | undefined>;
  
  // Meal plan operations
  createMealPlan(mealPlan: InsertMealPlan): Promise<MealPlan>;
  getMealPlan(userId: string, date: Date): Promise<MealPlan | undefined>;
  updateMealPlan(id: string, data: Partial<InsertMealPlan>): Promise<MealPlan>;
  
  // Meal entry operations
  addMealEntry(entry: InsertMealEntry): Promise<MealEntry>;
  getMealEntries(mealPlanId: string): Promise<MealEntry[]>;
  deleteMealEntry(id: string): Promise<void>;
  
  // Progress operations
  addProgressEntry(entry: InsertProgressEntry): Promise<ProgressEntry>;
  getProgressEntries(userId: string, days?: number): Promise<ProgressEntry[]>;
  
  // Badge operations
  getUserBadges(userId: string): Promise<UserBadge[]>;
  awardBadge(userId: string, badgeType: string, badgeName: string, description?: string): Promise<UserBadge>;
  
  // Community operations
  getCommunityPosts(category?: string, limit?: number): Promise<CommunityPost[]>;
  createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.email,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Assessment operations
  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const [newAssessment] = await db
      .insert(assessments)
      .values(assessment)
      .returning();
    return newAssessment;
  }

  async getLatestAssessment(userId: string): Promise<Assessment | undefined> {
    const [assessment] = await db
      .select()
      .from(assessments)
      .where(eq(assessments.userId, userId))
      .orderBy(desc(assessments.createdAt))
      .limit(1);
    return assessment;
  }

  async updateAssessment(id: string, data: Partial<InsertAssessment>): Promise<Assessment> {
    const [updated] = await db
      .update(assessments)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(assessments.id, id))
      .returning();
    return updated;
  }

  // Ingredient operations
  async getAllIngredients(): Promise<Ingredient[]> {
    return await db.select().from(ingredients).orderBy(ingredients.name);
  }

  async searchIngredients(query: string): Promise<Ingredient[]> {
    return await db
      .select()
      .from(ingredients)
      .where(eq(ingredients.name, query))
      .orderBy(ingredients.name);
  }

  async getIngredient(id: string): Promise<Ingredient | undefined> {
    const [ingredient] = await db
      .select()
      .from(ingredients)
      .where(eq(ingredients.id, id));
    return ingredient;
  }

  // Meal plan operations
  async createMealPlan(mealPlan: InsertMealPlan): Promise<MealPlan> {
    const [newMealPlan] = await db
      .insert(mealPlans)
      .values(mealPlan)
      .returning();
    return newMealPlan;
  }

  async getMealPlan(userId: string, date: Date): Promise<MealPlan | undefined> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const [mealPlan] = await db
      .select()
      .from(mealPlans)
      .where(
        and(
          eq(mealPlans.userId, userId),
          gte(mealPlans.date, startOfDay),
          lte(mealPlans.date, endOfDay)
        )
      );
    return mealPlan;
  }

  async updateMealPlan(id: string, data: Partial<InsertMealPlan>): Promise<MealPlan> {
    const [updated] = await db
      .update(mealPlans)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(mealPlans.id, id))
      .returning();
    return updated;
  }

  // Meal entry operations
  async addMealEntry(entry: InsertMealEntry): Promise<MealEntry> {
    const [newEntry] = await db
      .insert(mealEntries)
      .values(entry)
      .returning();
    return newEntry;
  }

  async getMealEntries(mealPlanId: string): Promise<MealEntry[]> {
    return await db
      .select()
      .from(mealEntries)
      .where(eq(mealEntries.mealPlanId, mealPlanId));
  }

  async deleteMealEntry(id: string): Promise<void> {
    await db.delete(mealEntries).where(eq(mealEntries.id, id));
  }

  // Progress operations
  async addProgressEntry(entry: InsertProgressEntry): Promise<ProgressEntry> {
    const [newEntry] = await db
      .insert(progressEntries)
      .values(entry)
      .returning();
    return newEntry;
  }

  async getProgressEntries(userId: string, days: number = 30): Promise<ProgressEntry[]> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return await db
      .select()
      .from(progressEntries)
      .where(
        and(
          eq(progressEntries.userId, userId),
          gte(progressEntries.date, startDate)
        )
      )
      .orderBy(desc(progressEntries.date));
  }

  // Badge operations
  async getUserBadges(userId: string): Promise<UserBadge[]> {
    return await db
      .select()
      .from(userBadges)
      .where(eq(userBadges.userId, userId))
      .orderBy(desc(userBadges.earnedAt));
  }

  async awardBadge(userId: string, badgeType: string, badgeName: string, description?: string): Promise<UserBadge> {
    const [badge] = await db
      .insert(userBadges)
      .values({
        userId,
        badgeType,
        badgeName,
        description,
      })
      .returning();
    return badge;
  }

  // Community operations
  async getCommunityPosts(category?: string, limit: number = 20): Promise<CommunityPost[]> {
    if (category) {
      return await db
        .select()
        .from(communityPosts)
        .where(eq(communityPosts.category, category))
        .orderBy(desc(communityPosts.createdAt))
        .limit(limit);
    }
    
    return await db
      .select()
      .from(communityPosts)
      .orderBy(desc(communityPosts.createdAt))
      .limit(limit);
  }

  async createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost> {
    const [newPost] = await db
      .insert(communityPosts)
      .values(post)
      .returning();
    return newPost;
  }
}

export const storage = new DatabaseStorage();
