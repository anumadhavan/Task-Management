const User = require('../models/user.model');
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

 const login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid Credentials"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        console.log(isMatch,"----->")

        if(!isMatch){
            return res.status(400).json({message:"Invalid Credentials"}); 
        }
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'3h'})
        return res.json({token,user:{
            id:user.id,
            userName:user.userName,
            email:user.email,
            createdAt:user.createdAt
        }});
    }
    catch(err){
        console.log(err);
        res.json({message:"Invalid Credentials"});
    }
};


 const register = async(req,res)=>{
    try{
        const{userName,email,password} = req.body;
        const hashedPassword = await bcrypt.hash(password,10);
        const user = await User.create({
            userName,
            email,
            password:hashedPassword
        });
        res.status(201).json({
            id:user._id,
            userName:user.userName,
            email:user.email
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({mesaage:"Failed to create User"});
    }
    
};

module.exports ={login,register};
