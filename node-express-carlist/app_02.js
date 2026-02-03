const http = require("http");
const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(cors());


app.get("/", function(req, res) {
    res.end("GET - / 요청");
});

const carList = [
    {_id:1001, name:"GRANDEUR", price:3500, company:"HYUNDAI", year:2019},
    {_id:1002, name:"SONATA2", price:2500, company:"HYUNDAI", year:2022},
    {_id:1003, name:"BMW", price:5500, company:"BMW", year:2018},
    {_id:1004, name:"S80", price:4500, company:"VOLVO", year:2023}
]

// car list 처리
app.get("/car/list", function(req, res) {
    res.render('car/list',{carList});
});


const server = http.createServer(app);
server.listen(3000, function() {
    console.log("Running on - http://127.0.0.1:3000/car/list");
});