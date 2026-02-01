const http = require('http');
const express = require('express');
const app = express();

app.set('port', 3000);   // 바인딩

// Views 엔진의 종류롸 views 디렉토리 지정
app.set("views", __dirname + "/views");  // 위치 및 경로
app.set("view engine", "ejs");           // 확장자(종류)

app.get("/", function(req,res) {

    var user = "Hello";
    var msg = "World";

    // 응답 페이지를 ejs 페이지 내용으로 대체하기
    // render (경로, data객체, 콜백)
    req.app.render("index", {user:user, msg:msg}, function(err, html) {
        res.send(html);
    });
});

const server = http.createServer(app);
server.listen(app.get('port'), function() {
    console.log("Running on - http://127.0.0.1:" + app.get('port'));
});
