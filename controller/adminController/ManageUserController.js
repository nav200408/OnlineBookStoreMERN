const User = require("../../models/User.js")


const getAllUser = async(req,res)=>{
    try{
     let users = await User.find();
     res.status(200).json(users);
    }catch(err){
        res.status(500).json(err.message);
    }
}

const inActiveOrActiveUser = async(req,res)=>{
    try{
    let userId = req.query.userId;
    await User.findByIdAndUpdate(
            userId,
            [ 
                { 
                    $set: { 
                        isActive: { 
                            $not: "$isActive"
                        } 
                    } 
                } 
            ],
            { new: true }
        );
    res.status(200).json("update successfully")
    }catch(err){
        res.status(500).json(err.message);
    }
}

module.exports = {getAllUser,inActiveOrActiveUser}