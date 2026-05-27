const Task = require('../models/task.model');


const getTask = async(req,res)=>{
    try{
        const task = await Task.find();
        res.status(201).json(task);
    }
    catch(err){
        console.log(err);
        res.json({Message:"Failed To Load Task"});
    }
};

const createTask = async(req,res)=>{
    try{
        const task = await Task.create(req.body)
        res.status(201).json(task);
    }
    catch(err){
        console.log(err);
        res.json({message:"Failed to Create Task"});
    }
}

 const updateTask = async(req,res)=>{
    try{
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,{
                new:true}
        )
        res.json(task);
    }
    catch(err){
        console.log(err);
        res.json({message:"Failed to Create Task"});
    }
 }

 const deleteTask = async(req,res)=>{
    try{
        const tsak = await Task.findByIdAndDelete(req.params.id)
        res.json({message:"Task Deleted"});
    }
    catch(err){
        console.log(err);
        res.json("Failed To Delete");

    }
 }

 const updateStatus = async(req,res)=>{
    try{
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        {status:req.body.status},
        {new:true}
    );
    res.json(task);
 }
 catch(err){
        console.log(err);
        res.json({message:"Failed to Create Task"});
 }
}
module.exports = {getTask,createTask,updateTask,updateStatus,deleteTask}