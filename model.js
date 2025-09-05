const short = require('short-uuid');
let database = [];

const isValidElement = (email)=>{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

const createUser = (userData)=>{
    try{
        const {name, email, age} = userData;
        const id = short.generate();
        database.push({id, name, email, age});
        return {status: true, message: "User created successfully", user: {id, name, email, age}};

    }
    catch(err){
        return {status: false, message: err.message};
    }
}



module.exports = {
    database,
    createUser,
    isValidElement
};