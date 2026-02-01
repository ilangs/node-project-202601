const http = require("http");
const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

var listBoard = [];
var cnt = 1;

app.get("/", function(req, res) {
    console.log("GET / 요청");
    res.render("todo", { listBoard });
});

app.get("/add", function(req, res) {
    console.log("GET /add 요청");

    var title = req.query.title;
    if (title && title.trim() !== "") {
    listBoard.push({id: cnt++, title, done: false});
    };
    
    res.redirect("/");
});

var server = http.createServer(app);
server.listen(3000, function() {
    console.log("Running on - http://127.0.0.1:3000");
});