function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  const btn = document.getElementById("themeBtn");

  if (document.body.classList.contains("dark-mode")) {
    btn.innerText = "Light";
  } else {
    btn.innerText = "Dark";
  }
}

/* ---------- Attendance System ---------- */

const students = [
  "Arjun",
  "Kiran",
  "Rahul",
  "Sneha",
  "Priya",
  "Vikram",
  "Anjali",
  "Rohit",
  "Meena",
  "Sanjay"
];

function loadStudents() {
  const container = document.getElementById("studentList");
  if (!container) return;

  students.forEach(name => {
    const div = document.createElement("div");
    div.className = "student";

    div.innerHTML = `
      <span>${name}</span>
      <div>
        <button class="btn" onclick="markAttendance('${name}', 'Present')">Present</button>
        <button class="btn" onclick="markAttendance('${name}', 'Absent')">Absent</button>
      </div>
    `;
    container.appendChild(div);
  });
}

let attendanceData = {};

function markAttendance(name, status) {
  attendanceData[name] = status;
}

function saveAttendance() {
  localStorage.setItem("attendance", JSON.stringify(attendanceData));
  alert("Attendance Saved!");
}

document.addEventListener("DOMContentLoaded", loadStudents);

/* ---------- Dashboard Update ---------- */

function updateDashboard() {
  const data = JSON.parse(localStorage.getItem("attendance"));
  if (!data) return;

  const total = students.length;
  const present = Object.values(data).filter(v => v === "Present").length;
  const absent = total - present;
  const percentage = Math.round((present / total) * 100);

  document.getElementById("totalStudents").innerText = total;
  document.getElementById("presentCount").innerText = present;
  document.getElementById("absentCount").innerText = absent;
  document.getElementById("attendancePercent").innerText = percentage + "%";
}
document.addEventListener("DOMContentLoaded", updateDashboard);