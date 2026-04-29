import express from 'express'

const app = express();

app.get("", (req, resp) => {
  resp.send("<h1>Basic Node js example</h1>");
});

app.get("/about", (req, resp) => {
  resp.send('<h1>About Page</h1>');
});

app.get("/contact", (req, resp) => {
  resp.send("<h1>This is contact page</h1>");
});

app.listen(3200);