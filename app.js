
require('dotenv').config()




const UserMiddleware = require(
    "./app/middleware/userMiddleware"
);
const express=require('express')
const ejs=require('ejs')

const path = require("path");
const DbConnect=require('./app/config/DbConnect')

const cors=require('cors')
const app=express()
const cookieParser = require('cookie-parser')
const session = require('express-session') 

DbConnect()

app.set('view engine','ejs')
// app.set('views','views')
app.set('views', __dirname + '/views')
//json define
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cookieParser())
app.use(UserMiddleware)
app.use(session({
    secret: process.env.SESSION_SECRECT || 'hellonode',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
     }
  }))


//static folder
app.use(express.static('public'))
app.use('uploadscontactRouter',express.static(path.join(__dirname,'/uploads')))
app.use('/uploads',express.static('uploads')); 

const router=require('./app/router') 
app.use(router)



app.use((req, res) => {
    res.status(404).send("Route Not Found ")
})

const PORT=3007

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})


