import express from "express";
const app=express();

app.get("/", (req, resp) => {
  const users = ["anil", "sam", "peter", "sidhu"];
  let data = `<ul>`;

  for (let i = 0; i < users.length; i++) {
    data += `<li><a href="/user/${users[i]}">${users[i]}</a></li>`;
  }

  data += `</ul>`;
  resp.send(data);
});

app.get("/user/:name", (req, resp) => {
  const userName = req.params.name;
  console.log(userName);
  resp.send(`This is ${userName}'s Profile Page
                <br> 
              <a href='/'>Home</a>`);
});

app.listen(3200);