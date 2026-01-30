const express= require("express")
const app=express()//server ke instance ko create krna
app.get("/",(req,res)=>{
    res.send("Hello World") 
})
app.get("/about",function(req,res){
    res.send("This is about page")
})
app.get("/home",(req,res)=>{
    res.send("This is home page")
})

app.listen(4000)//server start