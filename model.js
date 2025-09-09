const mongoose = require('mongoose');
const short = require('short-uuid');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    }
}, { timestamps: true });



const USER = mongoose.model('user', userSchema);



module.exports = USER;