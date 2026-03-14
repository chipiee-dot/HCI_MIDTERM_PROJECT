const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Wrap around the canvas to keep particles consistent
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.fillStyle = "#d26002";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 3);
    ctx.fill();
  }
}

function init() {
  particlesArray = [];
  for (let i = 0; i < 120; i++) {
    particlesArray.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particlesArray.forEach((p) => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animate);
}

init();
animate();

// Custom function to show home section
function showHome() {
  const container = document.querySelector(".container");
  const navbar = document.getElementById("navbar");
  const content = document.getElementById("content");

  // Hide the initial content
  container.style.display = "none";

  // Show the navbar and content
  navbar.style.display = "flex";
  content.style.display = "block";

  // Default to Input/Output
  showTopic("io");
}

// Function to show a specific topic
function showTopic(topic) {
  // Hide all sections
  const sections = document.querySelectorAll(".topic-section");
  sections.forEach((section) => section.classList.remove("active"));

  // Remove active class from nav links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => link.classList.remove("active"));

  // Show the selected section
  const selectedSection = document.getElementById(topic + "-section");
  selectedSection.classList.add("active");

  // Add active class to the corresponding nav link
  const selectedLink = document.querySelector(
    `[onclick="showTopic('${topic}')"]`,
  );
  selectedLink.classList.add("active");
}

// Input/Output functions
function runIO1() {
  const name = document.getElementById("io1-input").value.trim();
  const output = document.getElementById("io1-output");
  if (!name) {
    output.textContent = "Please enter a name.";
    return;
  }
  output.textContent = `Hello, ${name}!`;
}

function runIO2() {
  const input = document.getElementById("io2-input").value.trim();
  const output = document.getElementById("io2-output");
  const num = parseFloat(input);
  if (!input || isNaN(num) || num <= 0) {
    output.textContent = "Please enter a valid positive number.";
    return;
  }
  output.textContent = `Doubled: ${num * 2}`;
}

function runIO3() {
  const str1 = document.getElementById("io3-input1").value.trim();
  const str2 = document.getElementById("io3-input2").value.trim();
  const output = document.getElementById("io3-output");
  if (!str1 || !str2) {
    output.textContent = "Input a value in both input boxes.";
    return;
  }
  output.textContent = `Combined: ${str1 + str2}`;
}

function runIO4() {
  const input = document.getElementById("io4-input").value.trim();
  const output = document.getElementById("io4-output");
  const birthYear = parseInt(input);
  if (!input || isNaN(birthYear) || birthYear <= 0 || birthYear > 2026) {
    output.textContent = "Please enter a valid birth year (1-2026).";
    return;
  }
  const age = 2026 - birthYear;
  if (age > 120) {
    output.textContent = "Age must be between 1 and 120.";
    return;
  }
  output.textContent = `Age: ${age}`;
}

function runIO5() {
  const name = document.getElementById("io5-name").value.trim();
  const ageInput = document.getElementById("io5-age").value.trim();
  const output = document.getElementById("io5-output");
  if (!name || !ageInput) {
    output.textContent = "Please fill in both name and age.";
    return;
  }
  const age = parseInt(ageInput);
  if (isNaN(age) || age <= 0 || age > 120) {
    output.textContent = "Please enter a valid age (1-120).";
    return;
  }
  output.textContent = `Name: ${name}, Age: ${age}`;
}

// Variables functions
function runVar1() {
  const output = document.getElementById("var1-output");
  output.innerHTML = 'name: "John"<br>age: 25<br>isStudent: true';
}

function runVar2() {
  const str = document.getElementById("var2-input").value.trim();
  const output = document.getElementById("var2-output");
  if (!str) {
    output.textContent = "Please enter a value to convert.";
    return;
  }
  const num = parseInt(str);
  if (isNaN(num)) {
    output.textContent = "Please enter a valid number string.";
    return;
  }
  output.textContent = `Converted: ${num} (type: ${typeof num})`;
}

function runVar3() {
  const output = document.getElementById("var3-output");
  output.innerHTML = "Array: [1, 2, 3]<br>First element: 1";
}

function runVar4() {
  const output = document.getElementById("var4-output");
  output.innerHTML =
    'Object: {name: "John", age: 25}<br>Access: obj.name → "John"';
}

function runVar5() {
  const output = document.getElementById("var5-output");
  output.textContent = "PI = 3.14 (cannot be changed)";
}

// Conditionals functions
function runCond1() {
  const input = document.getElementById("cond1-input").value.trim();
  const output = document.getElementById("cond1-output");
  const num = parseInt(input);
  if (!input || isNaN(num)) {
    output.textContent = "Please enter a valid number.";
    return;
  }
  output.textContent = num % 2 === 0 ? "Even" : "Odd";
}

function runCond2() {
  const input = document.getElementById("cond2-input").value.trim();
  const output = document.getElementById("cond2-output");
  const day = parseInt(input);
  if (!input || isNaN(day) || day < 1 || day > 7) {
    output.textContent = "Please enter a number between 1 and 7.";
    return;
  }
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  output.textContent = days[day - 1];
}

function runCond3() {
  const input = document.getElementById("cond3-input").value.trim();
  const output = document.getElementById("cond3-output");
  const age = parseInt(input);
  if (!input || isNaN(age) || age <= 0 || age > 120) {
    output.textContent = "Please enter a valid age (1-120).";
    return;
  }
  output.textContent = age >= 18 ? "Adult" : "Minor";
}

function runCond4() {
  const input = document.getElementById("cond4-input").value.trim();
  const output = document.getElementById("cond4-output");
  const score = parseInt(input);
  if (!input || isNaN(score) || score < 0 || score > 100) {
    output.textContent = "Grades must be between 0 and 100.";
    return;
  }
  let grade;
  if (score >= 90) grade = "A";
  else if (score >= 80) grade = "B";
  else if (score >= 70) grade = "C";
  else if (score >= 60) grade = "D";
  else grade = "F";
  output.textContent = `Grade: ${grade}`;
}

function runCond5() {
  const ageInput = document.getElementById("cond5-age").value.trim();
  const scoreInput = document.getElementById("cond5-score").value.trim();
  const output = document.getElementById("cond5-output");
  if (!ageInput || !scoreInput) {
    output.textContent = "Please fill in both age and score.";
    return;
  }
  const age = parseInt(ageInput);
  const score = parseInt(scoreInput);
  if (isNaN(age) || age <= 0 || age > 120) {
    output.textContent = "Please enter a valid age (1-120).";
    return;
  }
  if (isNaN(score) || score < 0 || score > 100) {
    output.textContent = "Please enter a valid score (0-100).";
    return;
  }
  output.textContent = age >= 18 && score >= 50 ? "Eligible" : "Not Eligible";
}

// Loops functions
function runLoop1() {
  const output = document.getElementById("loop1-output");
  let sum = 0;
  for (let i = 1; i <= 5; i++) sum += i;
  output.textContent = `Sum: ${sum}`;
}

function runLoop2() {
  const output = document.getElementById("loop2-output");
  let result = "";
  let i = 5;
  while (i > 0) {
    result += i + " ";
    i--;
  }
  output.textContent = result.trim();
}

function runLoop3() {
  const input = document.getElementById("loop3-input").value.trim();
  const output = document.getElementById("loop3-output");
  const guess = parseInt(input);
  if (!input || isNaN(guess) || guess <= 0) {
    output.textContent = "Please enter a positive number.";
    return;
  }
  const target = 7; // Fixed target for demo
  output.textContent =
    guess === target ? "Correct!" : `Wrong! Try again. (Target: ${target})`;
}

function runLoop4() {
  const output = document.getElementById("loop4-output");
  const obj = { name: "John", age: 25, city: "NYC" };
  let result = "";
  for (let key in obj) {
    result += `${key}: ${obj[key]}\n`;
  }
  output.textContent = result;
}

function runLoop5() {
  const output = document.getElementById("loop5-output");
  const arr = ["Apple", "Banana", "Cherry"];
  let result = "";
  for (let item of arr) {
    result += item + "\n";
  }
  output.textContent = result;
}

// Clear functions
function clearIO1() {
  document.getElementById("io1-input").value = "";
  document.getElementById("io1-output").textContent = "";
}

function clearIO2() {
  document.getElementById("io2-input").value = "";
  document.getElementById("io2-output").textContent = "";
}

function clearIO3() {
  document.getElementById("io3-input1").value = "";
  document.getElementById("io3-input2").value = "";
  document.getElementById("io3-output").textContent = "";
}

function clearIO4() {
  document.getElementById("io4-input").value = "";
  document.getElementById("io4-output").textContent = "";
}

function clearIO5() {
  document.getElementById("io5-name").value = "";
  document.getElementById("io5-age").value = "";
  document.getElementById("io5-output").textContent = "";
}

function clearVar1() {
  document.getElementById("var1-output").textContent = "";
}

function clearVar2() {
  document.getElementById("var2-input").value = "";
  document.getElementById("var2-output").textContent = "";
}

function clearVar3() {
  document.getElementById("var3-output").textContent = "";
}

function clearVar4() {
  document.getElementById("var4-output").textContent = "";
}

function clearVar5() {
  document.getElementById("var5-output").textContent = "";
}

function clearCond1() {
  document.getElementById("cond1-input").value = "";
  document.getElementById("cond1-output").textContent = "";
}

function clearCond2() {
  document.getElementById("cond2-input").value = "";
  document.getElementById("cond2-output").textContent = "";
}

function clearCond3() {
  document.getElementById("cond3-input").value = "";
  document.getElementById("cond3-output").textContent = "";
}

function clearCond4() {
  document.getElementById("cond4-input").value = "";
  document.getElementById("cond4-output").textContent = "";
}

function clearCond5() {
  document.getElementById("cond5-age").value = "";
  document.getElementById("cond5-score").value = "";
  document.getElementById("cond5-output").textContent = "";
}

function clearLoop1() {
  document.getElementById("loop1-output").textContent = "";
}

function clearLoop2() {
  document.getElementById("loop2-output").textContent = "";
}

function clearLoop3() {
  document.getElementById("loop3-input").value = "";
  document.getElementById("loop3-output").textContent = "";
}

function clearLoop4() {
  document.getElementById("loop4-output").textContent = "";
}

function clearLoop5() {
  document.getElementById("loop5-output").textContent = "";
}
