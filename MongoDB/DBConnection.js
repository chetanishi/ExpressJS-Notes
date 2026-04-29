import express from "express";
import { MongoClient } from "mongodb";
// Create express app
const app = express();
// Define DB name and MongoDB URL
const dbName = "school";
const url = "mongodb://localhost:27017";

// Create MongoDB client
const client = new MongoClient(url);

// Create async function for DB connection
async function dbConnection() {
  await client.connect(); // connect to MongoDB
  const db = client.db(dbName); // select the database
  const collection = db.collection("students"); // get collection

  const result = await collection.find().toArray(); // get all data

  console.log(result); // log result
}

// Call connection function
dbConnection();

