const mongoose = require('mongoose')
require("dotenv").config();
mongoose.connect(process.env.MONGO_URI)

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
})

module.exports = mongoose.model("User", UserSchema)