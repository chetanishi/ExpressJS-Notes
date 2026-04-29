

// create post api with help of mongoose and this api test on thunder cliend 
// http://localhost:3200/ give this url and enter name,age and email and check in database data are store or not 
// so open mongodb database and check inserted data stored or not.

import express from "express";
import mongoose from "mongoose";

const app = express()

app.use(express.json())


// Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/school")
.then(() => console.log("Database Connected"))
.catch((err) => console.log(err))



// Schema
const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    email:{
        type:String,
        required:true
    }
})


// Model
const Student = mongoose.model("students",studentSchema)

  app.get("/" ,(req,resp) => {
      resp.send("<h1>Home Page</h1>");
  })

// POST API (Create)

  //   http://localhost:3200/add
app.post("/add", async(req,res)=>{

    try{

        const {name,age,email} = req.body

        if(!name || !age || !email){
            return res.send("Data not stored. All fields required")
        }

        const newStudent = new Student({
            name,
            age,
            email
        })

        await newStudent.save()

        res.send("Student data stored successfully")

    }
    catch(error){
        res.send("Error storing data")
    }

})




// UPDATE API (Using ID)
 //http://localhost:3200/update/69cd120281bf1fde179892d1  update data in database

app.put("/update/:id", async(req,res)=>{

    try{

        const id = req.params.id

        const updateStudent = await Student.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        )

        if(!updateStudent){
            return res.send("Student not found")
        }

        res.send(updateStudent)

    }
    catch(error){
        res.send("Error updating data")
    }

})




// DELETE API (Using ID)

//    http://localhost:3200/delete/69ce0cb624c73302bdc7f2cd

app.delete("/delete/:id", async (req, res) => {

    try {

        const id = req.params.id

        // Check valid MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.send("Invalid Student ID")
        }

        const deleteStudent = await Student.findByIdAndDelete(id)

        if (!deleteStudent) {
            return res.send("Student not found")
        }

        res.send("Student deleted successfully")

    } catch (error) {
        console.log(error)
        res.send("Error deleting student")
    }

})



app.listen(3200,()=>{
    console.log("Server running on port 3200")
})