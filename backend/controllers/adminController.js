const Admin= require("../models/adminModel")
const bcryptjs= require("bcryptjs")
const jwt= require("jsonwebtoken")
module.exports = async(req,res)=>{
    try{
        const {adminId,adminName,email,password}=req.body
        const admin = await Admin.findOne({adminId})
        if(!admin)
            return res.status(400).json({error:"Admin ID not recognized. Check your credentials"})
        if (admin.email !== email)
            return res.status(400).json({error:"Email does not match the Admain ID provided"})
        if (admin.adminName.toLowerCase()!== adminName.toLowerCase())
            return res.status(400).json({error:"Admin name does not match"})
        const validPassword=await bcryptjs.compare(password,admin.password)
        if(!validPassword)
            return res.status(400).json({error:"Incorrect password"})
        const token=jwt.sign(
            {id:admin._id,adminId:admin.adminId},
            process.env.TOKEN_SECRET,
            {expiresIn:"1d"}
        )
        res.cookie("adminToken",token,{httpOnly:true})
        res.json({
            dashboard:{
                greeting:`Acess granted,${admin.adminName}!`,
                name:admin.adminName,
                email:admin.email,
                adminId:admin.adminId,
                role:"Adminstrator",
                lastLogin:new Date().toLocaleDateString(),
            },
            success:true
        })

    }catch(error){
        res.status(500).json({error:error.message})
    }
}