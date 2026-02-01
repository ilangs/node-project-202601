const http = require("http");
const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

var listBoard = [];
var cnt = 1;

app.get("/", function(req, res) {
    console.log("GET / 요청");
    // URL 쿼리스트링에서 editId가 넘어왔는지 확인한다.
    const editId = req.query.editId ? Number(req.query.editId) : null;
    // 만약 수정 모드라면, 해당 ID의 항목을 찾는다.
    const editTodo = editId ? listBoard.find(item => item.id === editId) : null;
    // 기존 listBoard와 함께 '현재 수정 중인 데이터'를 템플릿에 보낸다.
    res.render("todo", { listBoard, editTodo });
});

app.get("/add", function(req, res) {
    console.log("GET /add 요청");

    var title = req.query.title;
    if (title && title.trim() !== "") {
    listBoard.push({id: cnt++, title, done: false, edit: true, delete: true});
    };

    res.redirect("/");
});

app.get("/toggle", function(req, res) {
    console.log("GET /toggle 요청");
    // list에서 해당 id가 일치하는 항목을 찾는다.
    var toggleId = Number(req.query.id);
    // 항목이 있으면 done값을 반전 (true<->false) 시킨다.
    var task = listBoard.find(item => item.id === toggleId);
    if (task) {task.done = !task.done};
    
    res.redirect("/");
});

app.get("/update", function(req, res) {  
    // list에서 해당 id가 일치하는 항목을 찾는다.
    var id = Number(req.query.id);
    var newTitle = req.query.title;
    
    var task = listBoard.find(item => item.id === id);
    if (task && newTitle) {
        task.title = newTitle;
    }
    res.redirect("/");
});

app.get("/delete", function(req, res) {
    console.log("GET /delete 요청");
    // list에서 해당 id가 일치하는 항목을 찾는다.
    var delId = Number(req.query.id);
    // 항해당 ID를 제외한 나머지로 배열을 재구성(Filtering)
    // 기존 데이터는 자바스크립트의 Garbage Collector가 메모리에서 지운다.
    listBoard = listBoard.filter(item => item.id !== delId)

    res.redirect("/");
});

var server = http.createServer(app);
server.listen(3000, function() {
    console.log("Running on - http://127.0.0.1:3000");
});