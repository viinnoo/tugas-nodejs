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
// SOAL NOMOR 2 //
//================================//
app.get("/convert/celcius/:value", (req, res) => {
    let celcius = Number(req.params.value) // 
    let fahrenheit = (celcius * 9/5) + 32 
    let kelvin = celcius + 273.15 
    let reamur = celcius * 4/5

    let response = {
        celcius: celcius,
        fahrenheit: fahrenheit,
        kelvin: kelvin,
        reamur: reamur
    }
    res.json(response)
})
//================================//
app.get("/convert/fahrenheit/:value", (req, res) => {
    let fahrenheit = Number(req.params.value) //
    let celcius = (fahrenheit - 32) * 5/9 
    let kelvin = (fahrenheit - 32) * 5/9 + 273.15 
    let reamur = (fahrenheit - 32) * 4/9

    let response = {
        fahrenheit: fahrenheit,
        celcius: celcius,
        kelvin: kelvin,
        reamur: reamur
    }
    res.json(response)
})
//================================//
app.get("/convert/kelvin/:value", (req, res) => {
    let kelvin = Number(req.params.value) //
    let celcius = kelvin - 273.15 
    let fahrenheit = (kelvin - 273.15) * 9/5 + 32 
    let reamur = (kelvin - 273.15) * 4/5
    let response = {
        kelvin: kelvin,
        celcius: celcius,
        fahrenheit: fahrenheit,
        reamur: reamur
    }
    res.json(response)
})
//================================//
app.get("/convert/reamur/:value", (req, res) => {
    let reamur = Number(req.params.value) //
    let celcius = reamur * 5/4 
    let fahrenheit = (reamur * 9/4) + 32 
    let kelvin = (reamur * 5/4) + 273.15
    let response = {
        reamur: reamur,
        celcius: celcius,
        fahrenheit: fahrenheit,
        kelvin: kelvin
    }   
    res.json(response)
})
//================================//