/* ===== EDIT THIS SECTION: your content lives here ===== */
const SUBJECTS = [
  { name: "C Programming", link: "subjects/c-programming/index.html" },
  { name: "Java Programming", link: "subjects/java/index.html" },
  { name: "Database Management Systems (DBMS)", link: "subjects/dbms/index.html" },
  { name: "Software Engineering", link: "subjects/software-engineering/index.html" },
  { name: "Data Mining", link: "subjects/data-mining/index.html" },
  { name: "Python Programming", link: "subjects/python/index.html" }
];
const ANNOUNCEMENTS = [
  { date: "2026-12-07", text: "Welcome to the new academic portal. [Replace with your first announcement.]" },
  { date: "2026-12-01", text: "Assignment 1 details will be posted on the Assignments page. [Edit or delete.]" }
];
/* ===== End of editable section ===== */

function esc(s){const d=document.createElement("div");d.textContent=s;return d.innerHTML}

const subjectList = document.getElementById("subject-list");
if (subjectList) {
  subjectList.innerHTML = SUBJECTS.map(s => `<li><a href="${esc(s.link)}">${esc(s.name)}</a></li>`).join("");
}
const newsList = document.getElementById("news-list");
if (newsList) {
  newsList.innerHTML = ANNOUNCEMENTS.map(a => {
    const nice = new Date(a.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    return `<li><time datetime="${esc(a.date)}">${nice}</time>${esc(a.text)}</li>`;
  }).join("");
}

const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}
