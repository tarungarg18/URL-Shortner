const User=require('../models/user')
const {v4: uuidv4}=require('uuid');
const {setUser,getUser}=require('../service/auth')

const handleUserSignup=async(req,res)=>{
    const {name,email,password}=req.body;
    await User.create({
        name,
        email,
        password,
    });

    return res.render('home');
}

const handleUserLogin=async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email,password});
    if(!user) return res.render('login', {
        error:"Invalid Username or Password",
    });

    const token=setUser(user);
    res.cookie("token",token,{
        expires:new Date(Date.now()+60*60*1000),
        httpOnly:true
    });
    return res.redirect('/');
    // return res.json({token});
}

module.exports={
    handleUserSignup,
    handleUserLogin,
}