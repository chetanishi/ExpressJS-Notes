import { useState } from "react";
import { useEffect } from "react";


  function App()
  {
 
    const [data,setData]=useState([]);

    useEffect(() => {
        getUsers();
    },[])

     async function getUsers()
    {
       let data=await fetch("http://localhost:3200/");
       let result= await data.json();
       console.log(result);
       setData(result)
    } 

    return(
      <>
       <h1>API Data Is </h1>
        { 
          data.map((item,index) => {
           return  <p key={index}>{item.name} {item.age} {item.email}</p>
          })
        }
       
       
      </>
    )
  }
  export default App;