const router = require('express').Router();
const USER = require('../model');
const {validateEmail, checkEmail} = require('../middleware');


router.post('/create', validateEmail, async(req,res)=>{
    try{
        const {name, email, age} = req.body;
        if(!name || !email || !age){
            return res.status(400).json({status: false, message: "All fields are required"});
        }

        const user = await USER.findOne({email});
        if(user){
            return res.status(400).json({status: false, message: "User already exists"});
        }
        const newUser = new USER({name,email,age});
        await newUser.save();
        res.status(201).json({status: true, message: "User created successfully", user: newUser});
        
        
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }

})

router.get('/', async(req,res)=>{
    try{
        const users = await USER.find();
        res.status(200).json(users);
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

router.get('/:id', async(req,res)=>{
    try{
        const {id} = req.params;
        const user = await USER.findById(id);
        if(!user){
            return res.status(404).json({status: false, message: "User not found"});
        }
        res.status(200).json({status: true, user});
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

router.post('/delete/:id', async(req,res)=>{
    try{
        const {id} = req.params;
        const user = await USER.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({status: false, message: "User not found"});
        }
        res.status(200).json({status: true, message: "User deleted successfully"});
    }
    catch(err){
        res.status(500).json({status: false, message: err.message});
    }
})

router.post('/update/:id', checkEmail, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age } = req.body;

        // Build the update object dynamically based on provided fields
        const updateFields = {};
        if (name) updateFields.name = name;
        if (email) updateFields.email = email;
        if (age) updateFields.age = age;

        // Update the user with the provided fields
        const user = await USER.findByIdAndUpdate(id, updateFields, { new: true });
        if (!user) {
            return res.status(404).json({ status: false, message: "User not found" });
        }

        res.status(200).json({ status: true, message: "User updated successfully", user });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
});

module.exports = router;