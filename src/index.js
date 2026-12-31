import mongoose, { connect }  from "mongoose";
import { DB_NAME } from "./constant.js";
import connectDB from "./db/index.js";
import dotenv from "dotenv"
// require('dotenv').config({path:'./env'})

dotenv.config({
    path: './env'
})



connectDB()






// import express from "express"
// const app = express()

// (async ()=>{
//     try {
//      await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//         app.on("error", (error)=>{
//             console.log("error:", error)
//             throw error
//         })

//         app.listen(process.env.PORT, ()=>{
//             console.log(`App is running on port ${process.env.PORT}`);
//         })
        
//     } catch (error) {
//         console.error("Error:", error)
//         throw err
//     }
// })() 
    
