import { MongoClient, ObjectId } from 'mongodb';

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

let db;

export async function connectDB() {
  try {
    await client.connect();
    db = client.db('ecommerce'); 
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error(' MongoDB connection error:', err);
  }
}

export function Collection(name) {
  if (!db) throw new Error('Database not connected!');
  return db.collection(name);
}

export { ObjectId };
