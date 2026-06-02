const express = require("express");
//npm se express ko call kr diya 

//saari powers express function ki app variable mei daal denge
const app = express();

app.get("/", (req,res) => {
    res.send("or bhai");
})

app.get("/x", (req,res) => {
    res.send("x");
})

app.listen(5000);
