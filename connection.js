const mongoose = require('mongoose');

const connection = (url)=>{
    mongoose.connect(url)
    .then(()=>{
        console.log("Connected to MongoDB");
    })
    .catch((err)=>{
        console.log("Error connecting to MongoDB", err);
    });
}

module.exports = connection;