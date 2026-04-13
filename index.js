
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const app=express();
app.use(express.json());

const M=mongoose.model("O",new mongoose.Schema({name:String}));

app.get("/api/orphans",async(req,res)=>res.json(await M.find()));
app.post("/api/orphans",async(req,res)=>{let d=new M(req.body);await d.save();res.json(d);});

app.use(express.static("client"));
app.get("*",(req,res)=>res.sendFile(process.cwd()+"/client/index.html"));

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000));
