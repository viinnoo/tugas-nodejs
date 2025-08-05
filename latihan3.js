const express = require("express") 
const bodyParser = require("body-parser") 
const cors = require("cors") 
const app = express() 
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use(cors())

app.listen(8000, () => {
    console.log("Server run on port 8000");
})
// SOAL NOMOR 3 //
//================================//
app.post("/decimal", (req, res) => {
    let decimal = Number(req.body.decimal) 
    let binary = decimal.toString(2) 
    let octal = decimal.toString(8) 
    let hexadecimal = decimal.toString(16).toUpperCase() 
    let response = {
        decimal: decimal,
        binary: binary,
        octal: octal,
        hexadecimal: hexadecimal
    }
    res.json(response)

})
//================================//
app.post("/binary", (req, res) => {
    let binary = req.body.binary
    let decimal = parseInt(binary, 2)
    let octal = decimal.toString(8)
    let hexadecimal = decimal.toString(16).toUpperCase()
    let response = {
        binary: binary,
        decimal: decimal,
        octal: octal,
        hexadecimal: hexadecimal
    }
    res.json(response)
})
//================================//
app.post("/octal", (req, res) => {
    let octal = req.body.octal
    let decimal = parseInt(octal, 8)
    let binary = decimal.toString(2)
    let hexadecimal = decimal.toString(16).toUpperCase()
    let response = {
        octal: octal,
        decimal: decimal,
        binary: binary,
        hexadecimal: hexadecimal
    }
    res.json(response)
})
//================================//
app.post("/hexadecimal", (req, res) => {
    let hexadecimal = req.body.hexadecimal
    let decimal = parseInt(hexadecimal, 16)
    let binary = decimal.toString(2)    
    let octal = decimal.toString(8)
    let response = {
        hexadecimal: hexadecimal,
        decimal: decimal,
        binary: binary,
        octal: octal
    }
    res.json(response)
})
//================================//