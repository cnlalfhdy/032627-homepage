function sayHello() {
  alert("반가워요! 🎉");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

window.addEventListener("scroll", function() {
  const element = document.querySelector(".fade-in");
  const position = element.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (position < screenHeight - 100) {
    element.classList.add("show");
  }
});

let count = localStorage.getItem("visitCount");

if (!count) {
  count = 0;
}

count++;
localStorage.setItem("visitCount", count);

document.addEventListener("DOMContentLoaded", () => {
  const counter = document.getElementById("counter");
  counter.innerText = "방문자 수: " + count;
});

function addComment() {
  const input = document.getElementById("commentInput");
  const list = document.getElementById("commentList");

  if (input.value.trim() === "") return;

  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.push(input.value);
  localStorage.setItem("comments", JSON.stringify(comments));

  displayComments();
  input.value = "";
}

function displayComments() {
  const list = document.getElementById("commentList");
  list.innerHTML = "";

  let comments = JSON.parse(localStorage.getItem("comments")) || [];

  comments.forEach(comment => {
    const li = document.createElement("li");
    li.innerText = comment;
    list.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", displayComments);

// script.js

let comments = []; // 임시 배열 (서버 fetch 시 덮어씀)
const apiUrl = "http://localhost:8081/comments"; // 서버 포트 확인

// 댓글 불러오기
async function loadComments() {
    const res = await fetch(apiUrl);
    comments = await res.json();

    const list = document.getElementById("commentList");
    list.innerHTML = "";

    comments.forEach((comment, index) => {
        const li = document.createElement("li");

        // 댓글 내용
        const span = document.createElement("span");
        span.innerText = comment;
        li.appendChild(span);

        // 수정 버튼
        const editBtn = document.createElement("button");
        editBtn.innerText = "수정";
        editBtn.onclick = () => editComment(index);
        li.appendChild(editBtn);

        // 삭제 버튼
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "삭제";
        deleteBtn.onclick = () => deleteComment(index);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
}

// 댓글 추가
async function addComment() {
    const input = document.getElementById("commentInput");
    if(input.value.trim() === "") return;

    await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input.value)
    });

    input.value = "";
    loadComments();
}

// 댓글 수정
function editComment(index) {
    const newComment = prompt("댓글을 수정하세요:", comments[index]);
    if(newComment !== null && newComment.trim() !== "") {
        comments[index] = newComment;
        updateServerComments();
    }
}

// 댓글 삭제
function deleteComment(index) {
    comments.splice(index, 1);
    updateServerComments();
}

// 서버에 전체 댓글 덮어쓰기
async function updateServerComments() {
    await fetch(apiUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(comments)
    });
    loadComments();
}

// 페이지 로드 시 댓글 불러오기
document.addEventListener("DOMContentLoaded", loadComments);

const commentSection = document.getElementById('comments');

window.addEventListener('scroll', () => {
    const rect = commentSection.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100) {
        commentSection.classList.add('show');
    }
});
