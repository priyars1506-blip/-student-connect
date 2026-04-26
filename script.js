let subjects = ["Tamil", "English", "Maths", "Science", "Social", "Computer"];

let leaderboard = {};
let activityLog = [];

// Navigation
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById(page).style.display = "block";

  if (page === "assignment") loadAssignments();
  if (page === "test") loadTests();
  if (page === "activity") loadActivities();
  if (page === "leaderboard") updateLeaderboard();
  if (page === "home") updateActivityLog();
}

// Assignments
function loadAssignments() {
  let div = document.getElementById("assignmentList");
  div.innerHTML = "";

  subjects.forEach((sub, i) => {
    div.innerHTML += `
      <div class="card">
        <h3>${sub} Assignment</h3>
        <p>Marks: 100</p>

        <input id="a_name${i}" placeholder="Your Name">
        <select id="status${i}">
          <option value="complete">Completed</option>
          <option value="not">Not Completed</option>
        </select>

        <button class="submit" onclick="submitAssignment(${i})">Submit</button>
      </div>
    `;
  });
}

function submitAssignment(i) {
  let name = document.getElementById(`a_name${i}`).value;
  let status = document.getElementById(`status${i}`).value;

  if (!name) return alert("Enter name");

  if (status === "complete") {
    addPoints(name, 100);
    activityLog.push(`✅ ${name} completed ${subjects[i]} assignment`);
    alert("Super! Assignment Completed 🎉");
  } else {
    alert("Try again later!");
  }
}

// Quiz
let questions = [
  { q: "2+2?", ans: "4", pts: 5 },
  { q: "5x2?", ans: "10", pts: 5 }
];

function loadTests() {
  let div = document.getElementById("testList");
  div.innerHTML = "";

  questions.forEach((q, i) => {
    div.innerHTML += `
      <div class="card">
        <p>${q.q}</p>
        <input id="ans${i}" placeholder="Answer">
      </div>
    `;
  });

  div.innerHTML += `
    <input id="testName" placeholder="Your Name">
    <button class="submit" onclick="submitTest()">Submit Quiz</button>
  `;
}

function submitTest() {
  let name = document.getElementById("testName").value;
  if (!name) return alert("Enter name");

  let score = 0;

  questions.forEach((q, i) => {
    let ans = document.getElementById(`ans${i}`).value;
    if (ans == q.ans) score += q.pts;
  });

  addPoints(name, score);
  activityLog.push(`🧠 ${name} completed quiz (${score} marks)`);
  alert("Super! Quiz Completed 🎉");
}

// Activities
let activities = [
  { name: "Sports", pts: 10 },
  { name: "Handwriting", pts: 8 },
  { name: "Drawing", pts: 6 }
];

function loadActivities() {
  let div = document.getElementById("activityList");
  div.innerHTML = "";

  activities.forEach((a, i) => {
    div.innerHTML += `
      <div class="card">
        <h3>${a.name}</h3>
        <p>Points: ${a.pts}</p>

        <input id="ac_name${i}" placeholder="Your Name">
        <button class="submit" onclick="submitActivity(${i})">Participate</button>
      </div>
    `;
  });
}

function submitActivity(i) {
  let name = document.getElementById(`ac_name${i}`).value;
  if (!name) return alert("Enter name");

  addPoints(name, activities[i].pts);
  activityLog.push(`🎯 ${name} joined ${activities[i].name}`);
  alert("Great! Activity Added 🎉");
}

// Points
function addPoints(name, points) {
  if (!leaderboard[name]) leaderboard[name] = 0;
  leaderboard[name] += points;
}

// Dashboard Activity
function updateActivityLog() {
  let div = document.getElementById("activityLog");
  div.innerHTML = "";

  activityLog.slice(-5).forEach(item => {
    div.innerHTML += `<p>${item}</p>`;
  });
}

// Leaderboard
function updateLeaderboard() {
  let div = document.getElementById("leaderboardData");
  div.innerHTML = "";

  Object.entries(leaderboard)
    .sort((a, b) => b[1] - a[1])
    .forEach(([name, pts]) => {
      div.innerHTML += `<p>🏆 ${name}: ${pts} marks</p>`;
    });
}