
//  http://localhost:3200/login firstly go here after check in cookies name


import express from 'express'
const app = express();


app.set("view engine",'ejs')
app.use(express.urlencoded({extended:true}))

app.get("/login",(req,resp)=>{   
resp.render('login')
})


app.post("/profile",(req,resp)=>{
    
 resp.setHeader('Set-Cookie',"login=true")
resp.setHeader('Set-Cookie',"name="+req.body.name) 
    
resp.render('profile')
})

app.get("/",(req,resp)=>{

    

let cookiesData = req.get('cookie');

if(cookiesData)
{
cookiesData = cookiesData.split(";")

cookiesData = cookiesData[0].split("=");

console.log(cookiesData[1]);

resp.render('home',{name:cookiesData[1]})
}
else
{
resp.render('home',{name:"Guest"})
}

})

app.listen(3200)