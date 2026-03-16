import { type User, type InsertUser, type Referral, referralSchema } from "@shared/schema";
import { z } from "zod";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createReferral(data: z.infer<typeof referralSchema>): Promise<Referral>;
  getReferrals(): Promise<Referral[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private referrals: Referral[];

  constructor() {
    this.users = new Map();
    this.referrals = [];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createReferral(data: z.infer<typeof referralSchema>): Promise<Referral> {
    const referral: Referral = {
      ...data,
      id: randomUUID(),
      submittedAt: new Date().toISOString(),
    };
    this.referrals.push(referral);
    return referral;
  }

  async getReferrals(): Promise<Referral[]> {
    return [...this.referrals];
  }
}

export const storage = new MemStorage();
