const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const User = require('./models/user')
const cookieParser = require("cookie-parser");

const app = express()
const port = 3000

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
// app.use(express.json())
app.set("view engine", "ejs");

app.get('/', (req, res) => {
  res.render('create')
})

app.post('/create',async (req, res)=>{
    const {name , email, password} = req.body

    const user = await User.findOne({email})

    if(user){
      return res.send('User Already Registered')
    }

    const newPassword = await bcrypt.hash(password, 10);

    const newuser = await User.create({
        name,
        email,
        password:newPassword
    })
    
    const token = jwt.sign({email: email}, "abc@123", { expiresIn: "1h" });

    res.cookie("token", token)
    res.redirect('/profile')
})

app.get('/login', (req, res)=>{
  const token = req.cookies.token;
  if (!token){
    return res.render("login");
  }
  res.redirect('/profile')
})

app.post('/login', async (req, res)=>{
  const {email, password} = req.body

  const user = await User.findOne({email})

  if(!user){
    return res.send('user not registered')
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.send("Incorrect password");
  }

  const token = jwt.sign({email: email}, "abc@123", { expiresIn: "1h" });

  res.cookie("token", token)
  res.redirect('/profile')
})

app.get('/profile', auth ,async(req, res)=>{
  const user = await User.findOne({email: req.user.email})
   res.render("profile", { user: user });
})

app.get('/logout',  (req, res)=>{
  res.clearCookie("token");
  res.redirect('/login')
})

function auth (req, res, next){
  const token = req.cookies.token
  if(!token) return res.send("user not logged in");
  const decoded = jwt.verify(token, "abc@123")
  req.user = decoded
  next()
}

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
