const express = require('express');
const jwt = require('jsonwebtoken');



const authMiddleware = (req,res,next) => {
    const token = req.header.authorization;
    if(!token){
        return res.json({message: 'No token, authorization denied'});
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded.user;
        next(); 
    }
    catch(err){
        res.json({message:'Token is not valid'});
    }

}

module.exports = authMiddleware;
