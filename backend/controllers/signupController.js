const User = require("../models/userModel")
const bcryptjs = require("bcryptjs")

module.exports = async (req, res) => {
  try {
    const { firstName, email, password } = req.body
    const existingUser = await User.findOne({ email })
    if (existingUser)
      return res.status(400).json({ error: "An account already exists." })

    const salt = await bcryptjs.genSalt(10)
    const hashedPassword = await bcryptjs.hash(password, salt)

    const newUser = new User({ username: firstName, email, password: hashedPassword })
    await newUser.save()

    res.json({ message: `Welcome, ${firstName}! Your account has been created.`, success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}