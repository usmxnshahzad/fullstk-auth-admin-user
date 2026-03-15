const User = require("../models/userModel")
const bcryptjs = require("bcryptjs")
const jwt = require("jsonwebtoken")

module.exports = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user)
      return res.status(400).json({ error: "No account found with that email." })

    const validPassword = await bcryptjs.compare(password, user.password) // fixed typo
    if (!validPassword)
      return res.status(400).json({ error: "Incorrect password." })

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.TOKEN_SECRET,
      { expiresIn: "1d" }
    )

    res.cookie("token", token, { httpOnly: true })
    res.json({
      dashboard: {
        greeting: `Welcome back, ${user.username}!`,
        name: user.username,
        email: user.email,
        role: "Customer",
        lastLogin: new Date().toLocaleString(),
      },
      success: true
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}