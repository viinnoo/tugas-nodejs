const express = require("express") // memanggil library express js
const bodyParser = require("body-parser") // memanggil library body-parser
const cors = require("cors") // memanggil library cors
const app = express() //implementasi express// penggunaan body-parser untuk ekstrak data request berformat JSON
app.use(bodyParser.json())

// penggunaan body-parser untuk ekstrak data request dari body
app.use(bodyParser.urlencoded({extended: true}))
// penggunaan cors agar end point dapat diakses oleh cross platform
app.use(cors())

app.listen(8000, () => {
    console.log("Server run on port 8000");
})

app.post("/persegi", (req, res) => {
    let sisi = Number(req.body.sisi)
    let luasPermukaan = sisi * sisi
    let volume = sisi * sisi * sisi

    let response = {
        sisi: sisi,
        luasPermukaan: luasPermukaan,
        volume: volume
    }
    res.json(response)

})

app.post("/persegiPanjang", (req, res) => {
    let panjang = Number(req.body.panjang)
    let lebar = Number(req.body.lebar)
    let tinggi = Number(req.body.tinggi)
    let luasPermukaan = panjang * lebar
    let volume = panjang * lebar * tinggi

    let response = {
        panjang: panjang,
        lebar: lebar,
        tinggi: tinggi,
        luasPermukaan: luasPermukaan,
        volume: volume
    }
    res.json(response)

})

app.post("/prismaSegitiga", (req, res) => {
    let sisi = Number(req.body.sisi)
    let tinggi = Number(req.body.tinggi)
    let alas = Number(req.body.alas)
    let luasAlas = 0.5 * alas * tinggi
    let luasPermukaan = (2 * luasAlas) + (3 * sisi * tinggi)
    let volume = luasAlas * tinggi 

    let response = {
        sisi: sisi,
        tinggi: tinggi,
        alas: alas,
        luasAlas: luasAlas,
        luasPermukaan: luasPermukaan,
        volume: volume  
    }
    res.json(response)

})

app.post("/jajarGenjang", (req, res) => {
    let tinggi = Number(req.body.tinggi)
    let alas = Number(req.body.alas)
    let luasPermukaan = alas * tinggi
    let volume = luasPermukaan * tinggi 

    let response = {
        tinggi: tinggi,
        alas: alas,
        luasPermukaan: luasPermukaan,
        volume: volume  
    }
    res.json(response)

})
