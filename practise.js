

 import express from "express";
  let app=express();


  app.get("/", (req,resp) => {
        let user=['A','B','C','D'];
        let data= `<ul>`;
        for(let i=0; i<user.length; i++)
        {
           data +=` <li>
              <a href='/user/${user[i]}'>${user[i]}</a>
           </li>`;
        }
          data += `</ul>`;
          resp.send(data);
          resp.end();
  })

    app.get('/user/:name', (req,resp) => 
   {
      let name=req.params.name;
       resp.send(`${name}`)
   })

  app.listen(3200);