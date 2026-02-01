let http = require('http');
// npm install -S express
const express = require('express');
// 함수이름: 함수이름 + ()
const app = express();

// RestAPI 처리 - get, post, put, delete ...

app.get('/hello', function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('GET - Hello JS AI World!');
});

app.post('/hello', function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('POST - Hello JS AI World!');
});


// express 프레임워크의 app로 대체
const server = http.createServer(app);

// 자바스크립트 콜백함수에서 실행결과 표시
server.listen(3000, function() {
    //정상 실행 후 콜백 호출 - 터미널에서 결과 확인
    console.log('Nodejs server - http://127.0.0.1:3000');
});
