const http = require('http');
const express = require('express');
const app = express();

// Set the view engine to EJS
app.set('view engine', 'ejs');
// Set the directory where templates are located
app.set('views', './views');

app.get("/", function(req, res) {
    console.log("GET - / 요청");
    res.render("home");
});

var userArr = [];
var cnt = 1;

app.get("/list", function(req, res) {
    console.log("GET - /list 요청");
    res.render("list", {userArr: userArr});
});

app.get("/input", function(req, res) {
    console.log("GET - /input 요청");
    var userData = {
        no: cnt++,
        user: req.query.user,
        email: req.query.email
    }
    userArr.push(userData);  // 입력 후 /list 페이지로 redirect
    res.redirect("list");
});

app.get("/detail", function() {
    console.log("GET - /detail 호출")
    var userData = null;
    var no = Number(req.query.no);
    var idx = userArr.findIndex(function(item, i) {
        return no == item.no;
    });
    if (idx == -1) {
        console.log("찾을 수 없습니다.")
        userData = {
            no:1, user: "no", email: "no"}
    } else {
        userData = userArr[idx];
    };
    res.render("detail", {userData});
})

const server = http.createServer(app);
server.listen(3000, function() {
    console.log(">>>>>>>>> http://127.0.0.1:3000");
})