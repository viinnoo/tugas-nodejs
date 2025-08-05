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
// SOAL NOMOR 4 //
//================================//
app.post("/BMI", (req, res) => {
    let beratBadan = Number(req.body.beratBadan) 
    let tinggiBadan = Number(req.body.tinggiBadan) 
    let tinggiBadanMeter = tinggiBadan / 100
    let BMI = beratBadan / (tinggiBadanMeter * tinggiBadanMeter) 
    let kategori = ""

    if (BMI < 18.5) {
        kategori = "Kekurangan berat badan"
    } else if (BMI >= 18.5 && BMI < 24.9) {
        kategori = "Normal (ideal)"
    } else if (BMI >= 25 && BMI < 29.9) {
        kategori = "Kelebihan berat badan"
    } else {
        kategori = "Kegemukan (Obesitas)"
    }
    let response = {
        beratBadan: beratBadan,
        tinggiBadan: tinggiBadan,
        BMI: BMI.toFixed(2),
        kategori: kategori
    }
    res.json(response)
})
//================================//