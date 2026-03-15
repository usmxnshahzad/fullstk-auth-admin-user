require("dotenv").config({path: ".env.local"})
const mongoose = require("mongoose")
const bcryptjs=require("bcryptjs")
const Admin=require("./models/adminModel")
async function seed(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected-admin")
    await Admin.deleteMany({})
    const admins=[
        {
            adminId: "ADMIN001",
            adminName: "Alice Reeves",
            email: "alice@nexauth.com",
            password: await bcryptjs.hash("admin123", 10)
        },
        {
            adminId: "ADMIN002",
            adminName: "Bob Carter",
            email: "bob@nexauth.com",
            password: await bcryptjs.hash("admin456", 10)
        },
    ]
    await Admin.insertMany(admins)
    console.log("Admin seeded successfully")
    process.exit(0)
}
seed()