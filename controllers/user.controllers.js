const user_collection = require("../model/user.model");




exports.createFunction = async (req, res) => {
    try {
        const {username, email, password} = req.body;

    const existingUser = await user_collection.findOne({email})
    if(existingUser){
        return res.status(400).json({error: "User already exists with this email"});
    }

    // create user in DB

    const newUser = await user_collection.create({
        username, 
        email, 
        password
    })
    return res.status(201).json({status: "User created successfully", data: newUser});
    } catch (error) {
        return res.status(500).json({error: error});
        
    }
   


}