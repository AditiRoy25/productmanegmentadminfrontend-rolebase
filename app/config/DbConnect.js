require('dotenv').config();
const mongoose = require('mongoose');



const DbConnect=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL )
        console.log("Database connected")
    }catch(err){
        console.log(err)
    }
}

module.exports=DbConnect