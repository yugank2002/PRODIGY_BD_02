const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();


const connection = require('./connection');
connection(process.env.DATABASE_URL);



const userRoute = require('./routes/userRoute');

app.use(express.json());

app.use('/api/user', userRoute);

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
})