const http = require('http');
const express = require('express');
const app = express();

app.set('port', 3000);   // 바인딩

// template 엔진의 원리
const html =  `
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Express CRUD project</title>
</head>
<body>
    <h1>Home page</h1>
    <form action="/hello" method="get">
        <input type="text" name="user" value="Kang">
        <input type="text" name="msg" value="I love you">
        <input type="submit" name="전송">
    </form>
</body>
</html>
`

app.get("/", function(req,res) {
    console.log("GET - / 요청 완료")
    res.send(html)
});

app.get("/hello", function(req, res) {
    console.log("GET - / 요청 완료");
    
    // 한글 처리를 위한 mime-type 헤더 설정
    // res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});

    var user = req.query.user || "홍길동";
    var msg = req.query.msg || "no-message";

    const html = `<h1>Hello World! ${user}, ${msg}</h1>`;
    res.send(html);
});

const server = http.createServer(app);
server.listen(app.get('port'), function() {
    console.log("Running on - http://127.0.0.1:" + app.get('port'));
});
