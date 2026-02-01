const http = require("http");
const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

let todos = [];
let seq = 1;

// 한 페이지: 입력 + 목록 + (선택) 수정 폼
app.get("/", (req, res) => {
  const editId = Number(req.query.editId || 0);
  const editTodo = todos.find((t) => t.id === editId) || null;
  res.render("todo", { todos, editTodo });
});

app.get("/add", (req, res) => {
  const title = (req.query.title || "").trim();
  if (title) {
    todos.push({ id: seq++, title, done: false });
  }
  res.redirect("/");
});

app.get("/toggle", (req, res) => {
  const id = Number(req.query.id);
  const idx = todos.findIndex((t) => t.id === id);
  if (idx !== -1) {
    todos[idx].done = !todos[idx].done;
  }
  res.redirect("/");
});

app.get("/update", (req, res) => {
  const id = Number(req.query.id);
  const title = (req.query.title || "").trim();
  const idx = todos.findIndex((t) => t.id === id);
  if (idx !== -1 && title) {
    todos[idx].title = title;
  }
  res.redirect("/");
});

app.get("/delete", (req, res) => {
  const id = Number(req.query.id);
  const idx = todos.findIndex((t) => t.id === id);
  if (idx !== -1) {
    todos.splice(idx, 1);
  }
  res.redirect("/");
});

const server = http.createServer(app);
server.listen(3000, () => {
  console.log("Running on - http://127.0.0.1:3000");
});