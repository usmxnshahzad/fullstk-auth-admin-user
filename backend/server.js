const express = require("express")
const cors = require("cors")
require("dotenv").config({ path: ".env.local" })
const { connect } = require("./config/dbconfig")
const signup = require("./controllers/signupController")
const login = require("./controllers/loginController")
const adminLogin=require("./controllers/adminController")

const app = express()

app.use(cors({ origin: "http://localhost:5173", credentials: true }))
app.use(express.json())

connect()

app.post("/api/signup", signup)
app.post("/api/login", login)
app.post("/api/admin/login",adminLogin)

app.listen(5000, () => console.log("Server running on port 5000"))