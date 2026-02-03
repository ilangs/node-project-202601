// 1. 필요한 외부 모듈(도구) 불러오기
const express = require('express');
const app = express();

// 2. 서버 설정 (View Engine) - 리액트에서는 API 서버 역할로 변경
app.set("view engine", "ejs");
app.set("views", "./views");

// 3. 미들웨어 설정 (통로 관리)
app.use(express.urlencoded({ extended: true })); // Form 데이터 설정
app.use(express.static("./public"));             // 정적 파일(CSS 등) 경로 지정

// 4. 가상 데이터 (메모리에 임시 저장) - 실무에서는 MongoDB나 MySQL 같은 DB 연결.
let boardList = [
    {id: 1, title:"첫번째 할일", content: "Node.js 기초 공부하기", done:false},
    {id: 2, title:"리액트 준비", content: "컴포넌트 개념 이해하기", done:false}
]
let nextId =3;

// 5. 라우팅 (CRUD 로직)

// [READ] 목록 조회 - 메인 화면
app.get("/", (req, res) => {
    res.render("index", {list: boardList, editItem: null});
});

// [CREATE] 데이터 추가
app.post("/add", (req, res) => {
    const { title, content } = req.body;
    boardList.push({id: nextId++, title, content, done:false})
    res.redirect("/");
});

// [UPDATE] 상태 토글 (진행 <-> 완료)
app.get("/toggle/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = boardList.find(i => i.id == id);
    if (item) item.done = !item.done;
    res.redirect("/");
});

// [DELETE] 데이터 삭제
app.get("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id);
    boardList = boardList.filter(i => i.id !== id);
    res.redirect("/");
});

// 6. 서버 실행
app.listen(3000, () => {
    console.log("서버 실행 중 - http://localhost:3000");
});