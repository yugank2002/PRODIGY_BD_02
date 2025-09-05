const router = require('express').Router();

const {database,createUser,isValidElement} = require('../model');

router.post('/create', (req,res)=>{
    try{
        const {name, email, age} = req.body;
        if(!name || !email || !age){
            return res.status(400).json({status: false, message: "All fields are required"});
        }
        if(isValidElement(email)===false){
            return res.status(400).json({status: false, message: "Email is not valid"});
        }
        const result = createUser({name, email, age});
        if(result.status){
            return res.status(201).json(result);
        }
        else{
            return res.status(400).json(result);
        }
        
        
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }

})

router.get('/', (req,res)=>{
    try{
        res.status(200).json(database);
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

router.get('/:id', (req,res)=>{
    try{
        const {id} = req.params;
        const user = database.find((user)=> user.id === id);
        if(!user){
            return res.status(404).json({status: false, message: "User not found"});
        }
        res.status(200).json({status: true, user});
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

router.post('/delete/:id', (req,res)=>{
    try{
        const {id} = req.params;
        const userIndex = database.findIndex((user)=> user.id === id);
        if(userIndex === -1){
            return res.status(404).json({status: false, message: "User not found"});
        }
        database.splice(userIndex, 1);
        res.status(200).json({status: true, message: "User deleted successfully"});
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

router.post('/update/:id', (req,res)=>{
    try{
        const {id} = req.params;
        const {name, email, age} = req.body;
        const userIndex = database.findIndex((user)=> user.id === id);
        if(!name && !email && !age){
            return res.status(400).json({status: false, message: "At least one field is required to update"});
        }
        if(userIndex === -1){
            return res.status(404).json({status: false, message: "User not found"});
        }
        if(name){
            database[userIndex].name = name;
        }
        if(age){
            database[userIndex].age = age;
        }
        if(email){
            if(isValidElement(email)===false){
                return res.status(400).json({status: false, message: "Email is not valid"});
            }
            database[userIndex].email = email;
        }
        
        
        res.status(200).json({status: true, message: "User updated successfully", user: database[userIndex]});
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

module.exports = router;