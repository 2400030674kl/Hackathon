// Mock database
let users = [];
let courses = [];
let submissions = [];

// Register
function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("pass").value;
  let role = document.getElementById("role").value;

  users.push({ name, email, pass, role });
  alert("Registered Successfully!");
  window.location.href = "login.html";
}

// Login
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("pass").value;

  let user = users.find(u => u.email === email && u.pass === pass);

  if (!user) {
    alert("Invalid Credentials");
    return;
  }

  localStorage.setItem("user", JSON.stringify(user));

  if (user.role === "educator") window.location.href = "educator_dashboard.html";
  else window.location.href = "student_dashboard.html";
}

// Create Course
function createCourse() {
  let title = document.getElementById("course_title").value;
  let desc = document.getElementById("course_desc").value;

  courses.push({ id: Date.now(), title, desc });
  alert("Course Created!");

  loadEducatorCourses();
}

// Load Courses for Educator
function loadEducatorCourses() {
  let box = document.getElementById("course_list");
  if (!box) return;

  box.innerHTML = "";
  courses.forEach(c => {
    box.innerHTML += `
      <div class="card">
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <a class="btn" href="course.html?id=${c.id}">Open Course</a>
      </div>`;
  });
}

// Load Courses for Students
function loadStudentCourses() {
  let box = document.getElementById("student_courses");
  if (!box) return;

  box.innerHTML = "";
  courses.forEach(c => {
    box.innerHTML += `
      <div class="card">
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <a class="btn" href="course.html?id=${c.id}">View</a>
      </div>`;
  });
}

// Submit Assignment
function submitAssignment() {
  let text = document.getElementById("assign_text").value;
  let user = JSON.parse(localStorage.getItem("user"));
  let courseId = new URLSearchParams(window.location.search).get("id");

  submissions.push({ courseId, student: user.name, text });

  alert("Assignment Submitted!");
}
