const http = require('http');
const express = require('express');
const app = express();

app.get("/", function(req, res) {
    console.log("GET - / 요청");
    res.writeHead(200, {"Content-Type":"text/html; charset=utf-8"});
    res.write("<a href='/hello'>hello 페이지 이동</a><br>")
    res.end("GET /");
});

app.get("/hello", function(req, res) {
    console.log("GET - /hello 요청");
    res.writeHead(200, {"Content-Type":"text/html; charset=utf-8"});
    res.write("<h1>Welcome to hello page</h1>")
    res.end("GET /hello");
});

const server = http.createServer(app);
server.listen(3000, function() {
    console.log(">>>>>>>>> http://127.0.0.1:3000");
})