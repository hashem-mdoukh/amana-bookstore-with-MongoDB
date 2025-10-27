// src/lib/mongodb.ts
import { MongoClient, Db } from 'mongodb';

// Retrieve the MongoDB connection string from environment variables
const MONGODB_URI = process.env.MONGODB_URI || '';
const MONGODB_DB = process.env.MONGODB_DB || 'amana-bookstore';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

// Global is used here to maintain a cached connection across hot reloads in development.
// This prevents connections from growing exponentially during API Route usage.
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase() {
  // If a cached connection exists, return it
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // If no cached connection, create a new one
  const client = await MongoClient.connect(MONGODB_URI);
  
  // Use explicit database name (from env or default) so seed scripts and services
  // target the same database regardless of the connection string's default DB.
  const db = client.db(MONGODB_DB);

  // Cache the new connection
  cachedClient = client;
  cachedDb = db;

  return { client, db };
}