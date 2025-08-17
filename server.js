const express = require('express');
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const cors = require ('cors')
dotenv.config();
const app = express();
const port = process.env.PORT;
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log(`Database connect successfully ${mongoose.connection.host}`)
}).catch((err)=>{
    console.log('Database error',err)
})
const userSchema = new mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    password:String,
    avatar:String,
    IsAccepted:Boolean,
})

const userModel = mongoose.model('user', userSchema);
app.use(express.json())
app.use(cors( ))
app.post('/create',async(req,res)=>{
    const register = new userModel({
        firstName: req.body.firstName,
        lastName :req.body.lastName,
        email:req.body.email,
        password:req.body.password,
        avatar:req.body.avatar,

    })
    await register.save()
    res.send(register  )
})
app.get('/',async(req,res)=>{
    const data = await userModel.find({});
    res.send(data)
})
app.get('/user/:id',async(req,res)=>{
    const {id} = req.params;
    const data = await userModel.findById(id);
    res.send(data)
})
app.delete('/users/:id',async(req,res)=>{
    // console.log(req.params.id)
    const {id}=  req.params 
    console.log(id)
    await userModel.findByIdAndDelete(id);
    res.send(`user with id this ${id} has been deleted`)

})
app.patch('/users/:id',async(req,res)=>{
    const {id} = req.params;
    const body = req.body;
    const data = await userModel.findByIdAndUpdate(id,body,{new:true})
    res.send(id)
})
app.listen(port,()=>{
    console.log(`Server is up and listening on port${port}`)
}


)
