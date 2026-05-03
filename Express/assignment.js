const http = require('http')
const express = require('express')

const app = express();

app.use('/users',(req,res,next)=>{
    console.log("this is middleware");
    res.send('<h1>Hello Vasu</h1>')
})
app.use('/',(req,res,next)=>{
    console.log("this is second middleware");
    res.send('<h1>This is not plain html</h1>')
})

app.listen(3000)