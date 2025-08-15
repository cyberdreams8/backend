require('dotenv').config()
const express = require('express')
const app = express()
// const port = 4000


app.get('/',(req,res)=>{
    res.send('Hello World Nethra!')
})

app.get('/twitter',(req,res)=>{
    res.send('Hello Twitter!')
})



app.listen(process.env.PORT,()=>{
    console.log(`app listening on port ${process.env.port}`)
})