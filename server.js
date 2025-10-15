const express=require('express');
const cors=require('cors');
const bodyParser=require('body-parser');
const mongoose=require('mongoose');
const app=express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));
mongoose.connect('mongodb://127.0.0.1:27017/studentdb');
const Student=mongoose.model('Student',mongoose.Schema({name:String,age:Number}));
app.get('/api/students',async(req,res)=>
{
    const s=await Student.find();
    res.json(s);
});
app.post('/api/students',async(req,res)=>
{
    const s=new Student(req.body);
    await s.save();
    res.json(s);
});
app.delete('/api/students/:id',async(req,res)=>
{
    await Student.findByIdAndDelete(req.params.id);
    res.json({message:dlete});
});
app.listen(4000,()=>console.log("connected"));