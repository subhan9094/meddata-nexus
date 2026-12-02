// Function 1: calculates BMI and shows the category
function calculateBMI() {
  var weight = parseFloat(document.getElementById("weight").value);
  var heightCm = parseFloat(document.getElementById("height").value);
  var result = document.getElementById("result");

  if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  var heightM = heightCm / 100;
  var bmi = weight / (heightM * heightM);
  var category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  result.textContent = "Your BMI is " + bmi.toFixed(1) + " (" + category + ")";
}

// Function 2: switches between light and dark mode and remembers the choice
function toggleTheme() {
  document.body.classList.toggle("dark");
  var isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateButton();
}

// Updates the button text to match the current theme
function updateButton() {
  var btn = document.getElementById("themeBtn");
  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️ Light Mode";
  } else {
    btn.textContent = "🌙 Dark Mode";
  }
}

// This runs every time a page loads: restore the saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateButton();
// Function 3: shows a random health tip
function newTip() {
  var tips = [
    "Drink at least 8 glasses of water every day.",
    "Sleep 7 to 8 hours to help your body recover.",
    "Walk for 30 minutes daily to keep your heart healthy.",
    "Wash your hands often to prevent infections.",
    "Eat fruits and vegetables with every meal.",
    "Take short breaks from your screen to rest your eyes."
  ];
  var index = Math.floor(Math.random() * tips.length);
  document.getElementById("tipText").textContent = tips[index];
}