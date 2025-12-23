const e = require("express");
const bcrypt = require('bcrypt');
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

const { createUser, findUserByEmail } = require("../model/auth.model");

let otpStore={};

exports.login=async (req,res)=>{ //login controller

    const {email,password}=req.body;

    if(!email || !password){
        return res.status(400).send({error:true,message:"email and password required"});
    }
    const findemail=await findUserByEmail(email);
    
    if(!findemail){
        return res.status(400).send({error:true,message:"user not found"});
    }
    const user=findemail;
    bcrypt.compare(password,user.password,(err,result)=>{
        if(err) throw err;
        if(!result){
            return res.status(400).send({error:true,message:"invalid password"});
        }
        var token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET);
        return res.status(200).send({error:false,message:"login successful",token:token});
    });


}

exports.signup=async (req,res)=>{                               //signup controller

    const {name,email,phone,password}=req.body;
    if(!name || !email || !phone || !password){
        return res.status(400).send({error:true,message:"all fields are required"});
    }

    const r=createUser(name,email,phone,password);
    return res.status(201).send({error:false,message:"user created successfully"});


}


exports.otpsend=async (req,res)=>{                      //otp send controller
    const {email}=req.body;
      if(!email){
        return res.status(400).send({error:true,message:"email required"});
    }    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    const otp=Math.floor(100000 + Math.random() * 900000);
    otpStore[email]=otp;
        const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: `${otp}`,
        text: `Your OTP code is: ${otp}`
    };
    await transporter.sendMail(mailOptions);

    return res.status(200).send({error:false,message:"otp sent successfully"});


  
}

exports.otp=async (req,res)=>{                         //otp controller     
    const {email,otp}=req.body;
    if(!otp){
        return res.status(400).send({error:true,message:"otp required"});
    }
    if(otpStore[email] != otp){
        return res.status(400).send({error:true,message:"invalid otp"});
    }else{
        return res.status(200).send({error:false,message:"otp verified successfully"});
    }              


}
