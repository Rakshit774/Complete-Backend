//yaha server ka instance create hoga

// yaha se ek request bhejenge server ko client se uske liye post use karenge...
const express = require('express');
const app = express();

app.use(express.json()); //ye middleware hai jo client se aayi hui json data ko parse karne ke liye use hota hai



//ab yaha humne array of objects banaya hai to store different objects in an array
const notes = []


//yaha api create kiya hai aur iss api ka method post hai aur url /notes hai to jab bhi koi client iss url pe post request bhejega to yaha ye function chalega
app.post('/notes', (req, res) => {
    console.log(req.body); //req.body me client se aayi hui data hoti hai to usko console me print karenge
    notes.push(req.body); //ab humne jo data client se aayi hai usko notes array me push kar diya hai


    res.status(201).json({
        message: "Note created successfully", 
        note: req.body
    }); //ab hum client ko response bhejenge ki note create ho gaya hai aur usme jo data aayi hai usko bhi bhejenge
})

app.get('/notes',(req,res)=>{
    res.status(200).json({
        message: "Notes retrieved successfully",
        notes: notes
    })
})

app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index;
    notes.splice(index,1);

    res.status(200).json({
        message:"deleted successfully",
        notes: notes
    })
})

app.patch('/notes/:index',(req,res) => {
    const index = req.params.index;

    notes[index] = req.body;

    res.status(200).json({
        message:"updated",
        notes: notes,
    })
})



module.exports = app;