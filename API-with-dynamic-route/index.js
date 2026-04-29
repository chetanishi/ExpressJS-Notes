import express from "express";
import userData from "./user.json" with {type:"json"};

const  app = express();


// Default route to send full user list
app.get("/", (req, resp) => {
  resp.send(userData);
});

app.get("/user/:id", (req, resp) => {
  const id = req.params.id;
  const filteredData = userData.filter((user) => user.id == id);
  resp.send(filteredData);
});

app.get("/username/:name", (req, resp) => {     //   http://localhost:3200/username/anil
  const name = req.params.name;
  const filteredData = userData.filter(
    (user) => user.name.toLowerCase() === name.toLowerCase()
  );
  resp.send(filteredData);
});                               

app.listen(3200);