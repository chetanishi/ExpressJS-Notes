import express from "express";
const  app = express();

app.set("view engine", "ejs");

app.get("/", (req, resp) => {
  resp.render("home", {
    name: "Anil Sidhu",
    ytChannel: "Code Step By Step",
    age: 29,
    
  });
});

const users = ["anil", "sidhu", "sam", "peter", "bruce"];

app.get("/users", (req, resp) => {
  resp.render("users", { users: users });
});

app.listen(3200);