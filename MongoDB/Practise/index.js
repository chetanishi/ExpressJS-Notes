

  import mongoose from "mongoose";
  import express from "express"
  const app=express();

  app.use(express.json());
   mongoose.connect("mongodb://localhost:27017/college").then(() => console.log("Connection happen")).catch(() => console.log("some error occur"))

    const studentSchema=new mongoose.Schema({
        name:String,
        age:Number
    })


    const Student=mongoose.model('imrd',studentSchema,'imrd');

    app.post("/add",async(req,resp) => {
       try{
           const {name,age}=req.body;
        const newStudent=new Student({
            name,age
        })
          
        await newStudent.save();
        resp.send("Data added ")
       }
       catch{
            resp.send("Error")
       }
    })

    app.listen(3000);