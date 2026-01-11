const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./db/connect');

const app = express();

// load environment variables from server/.env
dotenv.config({ path: path.join(__dirname, '.env') });

connectDB();

const PORT = process.env.PORT || 5000; 

app.get('/test', (req,res)=>{
     const data = res.send("connect the backend ");
    console.log(data)
})

app.listen(PORT ,()=>{
    console.log(`server is running on port ${PORT}`)
})