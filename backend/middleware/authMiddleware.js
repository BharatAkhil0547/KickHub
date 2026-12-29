const jwt=require('jsonwebtoken')
const dotenv=require('dotenv')

dotenv.config()

const SCERET_KEY=process.env.JWT_SECRET_KEY

const authenticate=async (req,res,next)=>{
    try{
        const authHeader=req.headers.authorization
        if(!authHeader){
            return res.status(401).json({'message':'Token Required'})
        }
        const token=authHeader.split(' ')[1]
        const decoded=jwt.verify(token,SCERET_KEY)
        req.user=decoded
        next()
    }
    catch(err){
        return res.status(500).json({message:'Invalid or Expired Token'})
    }


}

module.exports={authenticate}