const http = require("http");
const express = require("express");
const app = express();
const cors = require("cors");

// 크로스 오리진 처리
app.use(cors());

// 사용자 정의 미들웨어 선언
app.use("/", function(req, res, next) {
    console.log("첫번째 사용자 정의 미들웨어 호출");
    // 미들웨어 처리 후 다음 기능 호출(중요)
    res.writeHead(200, {"Content-Type":"text/html; charset=utf-8"});
    next();
});


// index.html 홈페이지를 바로 접근 가능하게 한다.
// 정적 (static) 폴더 - express
app.use("/public", express.static("./public"));


app.get("/", function(req, res) {
    res.end("GET - / 요청");
});


const server = http.createServer(app);
server.listen(3000, function() {
    console.log("Running on - http://127.0.0.1:3000/car/list");
});