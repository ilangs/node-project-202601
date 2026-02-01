let http = require('http');
// npm install -S express
const express = require('express');
// 함수이름: 함수이름 + ()
const app = express();

// 파라미터 전달
// queryString, body, params ...
// 요청파라미터:request, 응답파라미터:reponse
app.get('/', function (req, res) {
  var message = 'GET - / JS AI World!'
  console.log(message)

  // 쿼리스트링 파라미터 전달 받기: /?user=kim&msg=HELLO
  var user = req.query.user;
  var msg = req.query.msg;
  console.log("user", user);

  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`${message}, ${user}, ${msg}`);
});

// POST 데이터를 읽기 위한 미들웨어 설정 (필수!)
app.use(express.json()); // JSON 형태의 데이터 해석
app.use(express.urlencoded({ extended: true })); // HTML form 데이터 해석

app.post('/', function (req, res) {
  var message = 'POST - Hello JS AI World!'

  // GET의 req.query 대신 POST는 req.body를 사용
  var user = req.body.user;
  var msg = req.body.msg;
  console.log(message)
  
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`${message}, ${user}, ${msg}`);
});

// express 프레임워크의 app로 대체
const server = http.createServer(app);

// 자바스크립트 콜백함수에서 실행결과 표시
server.listen(3000, function() {
    //정상 실행 후 콜백 호출 - 터미널에서 결과 확인
    console.log('Nodejs server - http://127.0.0.1:3000');
});
