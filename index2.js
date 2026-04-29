import express from "express";
import path from "path";

const app = express();
const publicPath = path.resolve("public");  //public is folder you created
  
  app.use(express.static(publicPath));

app.get("/", (req, resp) => {
  const absPath = path.resolve("pages/home.html");
  console.log(absPath);
  resp.sendFile(absPath);
  
});

app.get("/login", (req, resp) => {
  const absPath = path.resolve("pages/login.html");
  resp.sendFile(absPath);
});

app.get("/about", (req, resp) => {
  const absPath = path.resolve("pages/about.html");
  resp.sendFile(absPath);

});

app.use((req, resp) => {
  const absPath = path.resolve("pages/404.html");
  resp.status(404).sendFile(absPath);
});



app.listen(3200);