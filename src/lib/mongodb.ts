// lib/mongodb.ts
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;


declare global {
  // Allow global variable for MongoClient in development
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient>;
}

if (!uri) {
  // No database configured: features that need MongoDB (newsletter, admin, visitor stats)
  // fail gracefully, while the portfolio itself keeps working.
  clientPromise = Promise.reject(new Error('MONGODB_URI is not set'));
  clientPromise.catch(() => {});
} else if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri!, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri!, options);
  clientPromise = client.connect();
}

export default clientPromise;
