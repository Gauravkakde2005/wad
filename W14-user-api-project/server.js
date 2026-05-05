const express = require("express");
const fs = require("fs");


const PORT = 3000;
const  app = express();


app.get("/api/users",(req,res)=>{
    fs.readFile("data.json","utf-8",(err,data)=>{
        if(err){
            res.status(500);
            console.log(err);
        }else{
            res.json(JSON.parse(data));
        }
    })
})

app.use(express.static("."));



app.listen(PORT,()=>{
    console.log(`server running on port : ${PORT}`);
});