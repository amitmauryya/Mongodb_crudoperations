const express = require('express');
const app = express();
const user = require('./usermodel')

app.get("/",( req, res)=> {
    res.send("hello amit ");
})

// create

app.get("/create", async ( req, res)=> {
    let user1 =  await user.create({ name: "amit", email: "mauryaamit@gmail.com", phone: 9871629929 });
    res.send(user1);
})

// update

app.get("/update", async (req, res) => {
    let updateuser = await user.findOneAndUpdate({ name: "amit" }, { name: "harsh" } ,{new:true})
    res.send(updateuser)
});

// read

app.get("/read", async (req, res) => {
    let readeduser = await user.findOne({name:"amit"});
    res.send(readeduser);
})

app.get("/delete", async (req, res)=>{
    let deleteduser = await user.findOneAndDelete({ name: "amit" });
    res.send(deleteduser)
})


app.listen(3000);
