import express from 'express'
import { MongoClient } from 'mongodb';

const dbName="school"
const url ="mongodb://localhost:27017"
const client= new MongoClient(url)

const app = express();
app.use(express.urlencoded({extended:true}))
app.use(express.json());

app.set("view engine",'ejs')
client.connect().then((connection)=>{
    const db =connection.db(dbName);
    const collection =db.collection("students")
        

    app.get('/',(req,resp)=>{
        resp.render('add-students')
    })

     app.post("/add-student",async (req,resp)=>{
      
        
            const result= await collection.insertOne(req.body)
             console.log(result);
        
        // const students= await collection.find().toArray();
        resp.send("data saved")
    })

  // add data with the help of api in detabase. 
  // go to thunder client type this url http://localhose:3200/add-student-api and select method post and click on JSON and give there this type of data {"name": "abc", "age":30} and submit and check in db so we see data are store in db. firstly refresh db.
 app.post("/add-student-api",async(req,resp)=>{
console.log(req.body);
const {name,age,email}= req.body;
if(!name || !age || !email){
resp.send({message:"operation failed",success:false})
return false
}
// const collection = db.collection("students");
const result = await collection.insertOne(req.body)
resp.send({message:"data stored",success:true,result:result})
})
   
})



app.listen(3200)
