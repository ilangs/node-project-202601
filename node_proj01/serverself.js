let http = require('http');

// function app (req, res) {
//   res.writeHead(200, {'Content-Type': 'text/html'});
//   res.end('Hello JS World!');
// };
const express = require('express');
const app = express();

// 쿼리스트링 /?user=I&msg=love you!
app.get("/", function (req, res) {
    var message = 'get - Hello JS AI World!'
    var user = req.query.user;
    var msg = req.query.msg;
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`${message}, ${user}, ${msg}`);
});

// POST 데이터를 읽기 위한 미들웨어 설정 (필수!)
app.use(express.json()); // JSON 형태의 데이터 해석
app.use(express.urlencoded({ extended: true })); // HTML form 데이터 해석

app.post("/", function (req, res) {
    var message = 'post - Hello JS AI World!'
    var user = req.body.user;
    var msg = req.body.msg;
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`${message}, ${user}, ${msg}`);
});

const server = http.createServer(app)

server.listen(3000, function() {
    console.log ('Nodejs server - http://127.0.0.1:3000');
});
  