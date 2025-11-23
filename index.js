const express = require('express');

const app = express();

let port = 8080;

app.listen(port,()=>{
    console.log(`listen on port no : ${port}`);
})

app.get("/",(req,res)=>{
    res.send("Root");
})
app.get("/:username/:id",(req,res)=>{
    let {username,id} = req.params;
    let htq = `<h1>Welcome user @ ${username}`;
    res.send(htq);
})

app.get("/apple",(req,res)=>{
    res.send("Apple Path");
})

app.get("/Search",(req,res)=>{
    let q= req.query;
    console.log(q);
})