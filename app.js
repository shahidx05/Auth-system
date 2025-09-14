const express = require('express')
const User = require('./models/user')
const app = express()
const port = 3000

app.use(express.urlencoded({ extended: true }));
// app.use(express.json())
app.set("view engine", "ejs");

app.get('/', (req, res) => {
  res.render('create')
})

app.post('/create',async (req, res)=>{
    const {name , email, password} = req.body

    const user = await User.create({
        name,
        email,
        password
    })
    
    res.send(user)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
