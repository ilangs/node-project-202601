const http = require('http');
const express = require('express');
const app = express();

app.set('port', 3000); 
app.set("views", __dirname + "/views");
app.set("view engine", "ejs");

const userList = [];

app.get("/", function(req, res) {
    req.app.render("form", {}, function(err, html) {
        res.send(html);
    });
});

app.get("/result", function(req, res) {

    var newUser = req.query.user || "이름 없음";
    var newEmail = req.query.email || "이메일 없음";

    userList.push({name: newUser, email: newEmail});

    req.app.render("result", {list:userList}, function(err, html) {
        res.send(html);
    });
});

const server = http.createServer(app);
server.listen(app.get('port'), function() {
    console.log("Running on - http://127.0.0.1:" + app.get('port'));
});
