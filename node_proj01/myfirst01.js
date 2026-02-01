let http = require('http');

// function app (req, res) {}
// 함수를 변수에 참조하여 사용
function app (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('Hello JS AI World!');
};

const server = http.createServer(app);

// 자바스크립트 콜백함수에서 실행결과 표시
server.listen(3000, function() {
    //정상 실행 후 콜백 호출 - 터미널에서 결과 확인
    console.log('Nodejs server - http://127.0.0.1:3000');
});
