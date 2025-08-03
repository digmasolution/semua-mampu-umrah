import { type User, type InsertUser, type Transaction, type CreateTransaction, type UpdateTransaction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserSavings(userId: string, amount: number): Promise<User>;
  
  createTransaction(transaction: CreateTransaction): Promise<Transaction>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  getUserTransactions(userId: string): Promise<Transaction[]>;
  updateTransaction(id: string, updates: UpdateTransaction): Promise<Transaction | undefined>;
  generateUniqueCode(): number;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private transactions: Map<string, Transaction>;

  constructor() {
    this.users = new Map();
    this.transactions = new Map();
    
    // Create a demo user
    const demoUser: User = {
      id: "demo-user-1",
      username: "ahmad.fauzi",
      password: "password123",
      memberNumber: "12345",
      totalSavings: 8750000,
      targetAmount: 25000000,
    };
    this.users.set(demoUser.id, demoUser);
    
    // Create some demo transactions
    const demoTransactions: Transaction[] = [
      {
        id: "tx-1",
        userId: "demo-user-1",
        amount: 500000,
        uniqueCode: 123,
        totalTransfer: 500123,
        status: "verified",
        receiptUrl: null,
        createdAt: new Date("2024-12-12T14:45:00Z"),
        verifiedAt: new Date("2024-12-12T15:30:00Z"),
      },
      {
        id: "tx-2",
        userId: "demo-user-1",
        amount: 250000,
        uniqueCode: 456,
        totalTransfer: 250456,
        status: "pending",
        receiptUrl: null,
        createdAt: new Date("2024-12-11T09:30:00Z"),
        verifiedAt: null,
      },
      {
        id: "tx-3",
        userId: "demo-user-1",
        amount: 1000000,
        uniqueCode: 789,
        totalTransfer: 1000789,
        status: "verified",
        receiptUrl: null,
        createdAt: new Date("2024-12-10T16:15:00Z"),
        verifiedAt: new Date("2024-12-10T17:00:00Z"),
      },
    ];
    
    demoTransactions.forEach(tx => this.transactions.set(tx.id, tx));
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
    const user: User = { 
      ...insertUser, 
      id,
      totalSavings: 0,
      targetAmount: 25000000,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserSavings(userId: string, amount: number): Promise<User> {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error("User not found");
    }
    
    const updatedUser = {
      ...user,
      totalSavings: (user.totalSavings || 0) + amount,
    };
    
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  async createTransaction(createTransaction: CreateTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...createTransaction,
      id,
      status: "pending",
      receiptUrl: null,
      createdAt: new Date(),
      verifiedAt: null,
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async getUserTransactions(userId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(tx => tx.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async updateTransaction(id: string, updates: UpdateTransaction): Promise<Transaction | undefined> {
    const transaction = this.transactions.get(id);
    if (!transaction) {
      return undefined;
    }
    
    const updatedTransaction = {
      ...transaction,
      ...updates,
    };
    
    this.transactions.set(id, updatedTransaction);
    return updatedTransaction;
  }

  generateUniqueCode(): number {
    return Math.floor(100 + Math.random() * 900);
  }
}

export const storage = new MemStorage();
