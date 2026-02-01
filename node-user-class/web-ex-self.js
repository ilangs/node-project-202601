const http = require("http");
const express = require("express");
const app = express();

app.get("/", function(req, res) {
    console.log("GET 요청 완료");
    res.send("GET - / ")
});

app.get("/Hello", function(req, res) {
    console.log("GET 요청 완료");
    res.send("GET - / ")
});

const server = http.createServer(app);
server.listen(3000, function() {
    console.log("Running on - http://127.0.0.1:3000");
});

