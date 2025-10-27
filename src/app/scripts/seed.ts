// scripts/seed.ts
import { MongoClient } from 'mongodb';
import * as dotenv from 'dotenv';
import { books as localBooks } from '../data/books';
import { Book } from '../types';

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI || '';
const DATABASE_NAME = 'amana-bookstore'; // Your specified database name
const COLLECTION_NAME = 'books';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable in .env.local');
}

async function seedDatabase() {
console.log('Seeding the database...');
console.log('MONGODB_URI:', MONGODB_URI);
console.log('DATABASE_NAME:', DATABASE_NAME);
console.log('COLLECTION_NAME:', COLLECTION_NAME);
  const client = new MongoClient(MONGODB_URI);

  try {
    console.log('Connecting to the database...');
    await client.connect();
    console.log('✅ Connected successfully!');

    const db = client.db(DATABASE_NAME);
    const collection = db.collection(COLLECTION_NAME);

    console.log('Clearing the existing collection...');
    await collection.deleteMany({});
    console.log('✅ Collection cleared!');

    // MongoDB automatically creates an `_id` field. We don't need our old `id`.
    // We'll prepare the data by removing the 'id' property.
    const booksToInsert = localBooks.map((book: Book) => {
      const { id, ...bookWithoutId } = book;
      return bookWithoutId;
    });

    console.log(`Inserting ${booksToInsert.length} books...`);
    const result = await collection.insertMany(booksToInsert);
    console.log(`✅ Successfully inserted ${result.insertedCount} books!`);

  } catch (err) {
    console.error('An error occurred during the seeding process:', err);
  } finally {
    console.log('Closing the database connection...');
    await client.close();
    console.log('✅ Connection closed.');
  }
}

// Run the seed function
seedDatabase();