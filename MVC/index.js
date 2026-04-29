import express from "express";
// import { handleUsers } from "./controllers/usersController.js";
import {handleUsers} from "./controllers/usersController.js";

const app = express();
app.set("view engine", "ejs");

// Route
 
app.get("/", (req, resp) => {
  resp.send(`<h1>MVC Program</h1>
    <a href='/user'>User page</a>`);
});

app.get("/user", handleUsers);

app.listen(3200, () => {
  console.log("Server is running on port 3200");
});