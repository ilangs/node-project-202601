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
    userArr.push(userData);
    // 모든 입력 처리 후 /list 페이지로 redirect 한다. 
    res.redirect("/list");
});

app.get("/detail", function(req, res) {
    console.log("GET - /detail 호출")
    var userData = null;
    // no 파라미터와 같은 no를 가진 데이터를 userArr에서 찾기
    var no = Number(req.query.no);
    var idx = userArr.findIndex(function(item, i) {
        return no == item.no;
    });
    if (idx == -1) {
        console.log("찾을 수 없습니다!")
        userData = {no: -1,user: "no",email: "no"}
    } else {
        userData = userArr[idx];
    }
    res.render("detail", {userData});
});

app.get("/modify", function(req, res) {
    console.log("GET - /modify 호출")
    var userData = null;
    var no = Number(req.query.no);
    var idx = userArr.findIndex(function(item, i) {
        return no == item.no;
    });
    if (idx == -1) {
        userData = {no: -1,user: "no",email: "no"}
    } else {
        userData = userArr[idx];
    }
    res.render("modify", {userData});
});

app.get("/modify_ok", function(req, res) {
    console.log("GET - /modify_ok 호출")
    var no = Number(req.query.no);
    var idx = userArr.findIndex(function(item, i) {
        console.log(item, i, no);
        return no == item.no;
    });
    if (idx == -1) {
        console.log("찾을 수 없습니다!")
    } else {
        userArr[idx] = {
            no,
            user: req.query.user,
            email: req.query.email
        }
    }
    res.redirect("/list");
});

app.get("/delete", function(req, res) {
    console.log("GET - /delete 호출")
    var no = Number(req.query.no);
    var idx = userArr.findIndex(function(item, i) {
        console.log(item, i, no);
        return no == item.no;
    });
    if (idx == -1) {
        console.log("찾을 수 없습니다!")
    } else {
        userArr.splice(idx, 1);
        console.log("삭제 완료");
    }
    res.redirect("/list");
});

const server = http.createServer(app);
server.listen(3000, function() {
    console.log(">>>>>>>>> http://127.0.0.1:3000");
});