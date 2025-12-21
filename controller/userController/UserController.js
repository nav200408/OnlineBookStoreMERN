const User = require("../../models/User.js")
const getUserById = async (req,res)=>{
try{
let userId = req.user.id;
let user = await User.findById(userId);
res.status(200).json(user);
}catch(err){
res.status(500).json(err.message);
}
}

const updateUser = async (req,res)=>{
    try{
        let userId = req.user.id;
        console.log(req.body)
        let {
           username,
           fullName,
           phoneNumber,
           email,
        } = req.body;
        let updateData ={
            username:username,
            fullName:fullName,
            phoneNumber:phoneNumber,
            email:email,
        }
        if(req.file){
        let file = req.file.filename
        updateData.userImage=file;
        }
        let user = await User.findByIdAndUpdate(userId,updateData,{ new: true });
        res.status(200).json(user);
    }catch(err){
        return res.status(500).json(err.message);
    }
}
module.exports= {getUserById,updateUser}