import express from 'express'
import { MongoClient, ObjectId } from 'mongodb';
const app = express();
const dbName="school"
const url ="mongodb://localhost:27017"
const client= new MongoClient(url)
app.set("view engine",'ejs')


app.use(express.urlencoded({extended:true}))
app.use(express.json());

client.connect().then((connection)=>{
    const db =connection.db(dbName);

    app.get("/api",async (req,resp)=>{
        const collection =db.collection("students")
        const students= await collection.find().toArray();
        resp.send(students)
    })


     app.get("/",async (req,resp)=>{
        const collection =db.collection("students")
        const students= await collection.find().toArray();
        resp.render('students',{students})
    })

 //  http://localhost:3200/delete/69d203aba2173a0125a1c220  data are delete with the help of thunder client.

    app.delete("/delete/:id",async (req,resp)=>{
        console.log(req.params.id);
        const collection = db.collection("students")
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)})
        if(result){
            resp.send({
                message:"student data deleted",
                success:true
            })
        }else{
            resp.send({
                message:"student data not deleted, try after sometime",
                success:false
            })
        }
    })

      app.get("/ui/delete/:id",async (req,resp)=>{
        console.log(req.params.id);
        const collection = db.collection("students")
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)})
        if(result){
            resp.send(`<h1>Student record deleted<h1>
                        <a href="/">Home</a>`)
        }else{
             resp.send("<h1>Student record  not deleted<h1>")
        }
    })

    // we can find specific user with id like this
    // http://localhost:3200/ui/student/give_id here.

    app.get("/student/:id", async (req, resp) => {
        const id = req.params.id;
        console.log(id);
        const collection = db.collection("students")
        const result = await collection.findOne({ _id: new ObjectId(req.params.id) })
        resp.send({
            message: 'data fetched',
            success: true,
            result: result
        })
    })


     app.get("/ui/student/:id", async (req, resp) => {
        const id = req.params.id;
        console.log(id);
        const collection = db.collection("students")
        const result = await collection.findOne({ _id: new ObjectId(req.params.id) })
        resp.render('update-student', { result })
    })


      app.post("/ui/update/:id", (req, resp) => {
        console.log(req.body);
        console.log(req.params.id);

        const collection = db.collection("students");
        const filter = { _id: new ObjectId(req.params.id) };
        const update = { $set: req.body }
        const result = collection.updateOne(filter,update)

        if (result) {
            resp.send("data updated")
        } else {
            resp.send("data not updated")
        }

    })


})



app.listen(3200)