const {mongoose}= require('mongoose')

const userSchema=new mongoose.Schema({
    username:{
        required:true,
        type:String
    },
    email:{
        required:true,
        unique:true,
        type:String,
    },
    password:{
        required:true,
        type:String
    },
    phone:{
        type:String,
        default:''
    },
    dateOfBirth:{
        type:Date,
        default:null
    },
    gender:{
        type:String,
        enum:['Male','Female','prefer not to say'],
        default:'prefer not to say'
    },
    address:{
        type:String,
        default:''
    }
},{timestamps:true})

const userModel=mongoose.model('user',userSchema)

module.exports={userModel}