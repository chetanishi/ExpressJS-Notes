import express from "express";
import morgan from "morgan";

const  app = express();
 app.use(morgan('dev'));
function ageCheck(req, resp, next) {
  if (!req.query.age || req.query.age < 18) {
    resp.send("Alert ! You can not access this page");
  } else {
    next();
  }
  
}

// app.use(ageCheck)

function checkRoute(req, resp, next) {
  console.log("user is acessing " + req.url + " Page");
  next();
}

app.use(checkRoute);
app.use(express.urlencoded({extended:false}))

app.get("/", (req, resp) => {
  resp.send(`Home Page <br>
     <a href='/login'>Login page</a> <br><br>
     <a href='/submit'>Submit</a>`); 
});

app.get("/login",ageCheck, (req, resp) => {
  resp.send(`<form action="/submit" method="post">
             <input type="text" placeholder="Enter name" name='name' />
              <input type="email" placeholder="Enter emil" name='email' />
              <button>submit</button>
            </form> 
            <a href="/">Home</a>`);  
}); // browser url type this  http://localhost:3200/users?age=20 name & email are display at vs code terminal

app.post("/submit", (req, resp) => {
    console.log(req.body);
  resp.send(`Submit page
            <a href='/'>Home</a>`
  );
});

app.listen(3200);