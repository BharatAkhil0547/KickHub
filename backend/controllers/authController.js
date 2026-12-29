const {userModel}= require('../models/User')
const jwt= require('jsonwebtoken')
const dotenv= require('dotenv')
const bcrypt= require('bcryptjs')

dotenv.config()

const SCERET_KEY=process.env.JWT_SECRET_KEY

const signup=async (req,res)=>{
    const {username,email,password}=req.body
    if (!email || !password){
        return res.status(400).json({message:'Required All Details'})
    }
    try{
        const existingUser=await userModel.findOne({email})
        if(existingUser){
            return res.status(400).json({'message':'User Already Exists'})
        }
        const hashPassword=await bcrypt.hash(password,10)
        const user=new userModel({
            username:username,
            email:email,
            password:hashPassword
        })
        await user.save()
        console.log("Registesr Successful")
        res.status(200).json({'message':`${username} Register Successful`,user:{
            id:user._id,
            username:user.username,
            email:user.email
        }})

    }
    catch(err){
        console.log(err.message)
        res.status(500).json({message:err.message})
    }
}


const login=async (req,res)=>{
    const {email,password}=req.body
    if(!email || !password){
        return  res.status(400).json({'message':'Required All Details'})
    }
    try{
        const user=await userModel.findOne({email})
        if(!user){
            return res.status(400).json({'message':'User Not Found'})
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({'message':'Incorrect Password, Please try again'})
        }
        const token =jwt.sign(
            {userId:user._id},
            SCERET_KEY,
            {expiresIn:"1h"}
        )
        console.log(token)
        res.status(200).json({'message':"Login SucessFul",token:token,user:user})

    }
    catch(err){
        return res.status(500).json({'message':err.message})
    }

}

const updateProfile=async (req,res)=>{
    try{
        const id=req.user.userId
        const {username,email,phone,dateOfBirth,gender,address}=req.body
        const user=await userModel.findById(id)
        if(!user){
            return res.status(400).json({'message':'User Not Found'})
        }
        if(email && email!==user.email){
            const mail=await userModel.findOne({email})
            if(mail){
                return res.status(400).json({'message':'Mail Already Exists'})
            }
            user.email=email
        }
        user.username=username|| user.username
        user.phone=phone||user.phone
        user.dateOfBirth=dateOfBirth||user.dateOfBirth
        user.gender=gender||user.gender
        user.address=address||user.address
        await user.save()

        return res.status(200).json({message:'Profile Updated Successfully',user:user})

    }
    catch(err){
        console.log(err.message)
        return res.status(500).json({'message':err.message})
    }
}

module.exports={signup, login, updateProfile}