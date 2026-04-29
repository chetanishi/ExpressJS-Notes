

import express from "express";
import cors from "cors";
 const app=express();
app.use(cors())
 app.get("/", (req,resp) => {
     resp.send([{"name":"Chetan", "age":23,"email":"chetan@gmail.com"},
         {"name":"kunal","age":24,"email":"kunal@gmail.com"}
     ])
 })
 app.listen(3200);