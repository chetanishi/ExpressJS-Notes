import express from "express";

const app = express();
import { MongoClient } from "mongodb";


const dbName = "school";
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);


app.set("view engine", "ejs");
app.get("/",async (req,resp) => 
{
     await client.connect(); // connect to MongoDB
  const db = client.db(dbName); // select the database
  const collection = db.collection("students"); // get collection

  const students = await collection.find().toArray(); // get all data
  console.log(students);
   
    resp.render("students",{students})
})

//  REST API with Node.js & MongoDB

client.connect().then((connection) => {
  app.get("/api", (req, resp) => {    // http://localhost:3200/api   you will get api
    const db = connection.db(dbName);
    const collection = db.collection("students");

    collection.find().toArray()
      .then((data) => {
        resp.send(data);
      });
  });
});

app.listen(3200);

