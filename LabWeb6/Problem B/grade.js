// ===== Part 1: Errors found and fixed =====
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" has no return, so the form still submits and the page reloads. Fixed: onsubmit="return checkMark()"
// Error 2 (grade.html, Line 17): showtable() is not defined; JavaScript is case-sensitive. Fixed: showTable()
// Error 3 (grade.html, Line 19): script file name grades.js does not exist. Fixed: grade.js
// Error 4 (grade.js, Line 5): name = "" assigns instead of comparing, so an empty name is accepted. Fixed: name == ""
// Error 5 (grade.js, Line 9): isNan is not a function. Fixed: isNaN
// Error 6 (grade.js, Line 14): mark < 0 && mark > 100 is never true, so 150 is accepted. Fixed: ||
// Error 7 (grade.js, Line 28): getElementByID is not a function. Fixed: getElementById
// Error 8 (grade.js, Line 30): style.colour is not a property. Fixed: style.color
// Error 9 (grade.js, Line 31): return true lets the form submit and the result disappears. Fixed: return false
// Error 10 (grade.js, Line 38): the loop starts at i = 1 so grade A is missing. Fixed: i = 0
// Error 11 (grade.js, Line 42): innerHtml is wrong. Fixed: innerHTML

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value;
  let mark = document.forms["gradeForm"]["mark"].value;

  // Check empty name (Error 4 fixed)
  if (name == "") {
    alert("Name must be filled out.");
    return false;
  }
  // Part 2 (step 5): check empty mark
  if (mark == "") {
    alert("Mark field cannot be empty.");
    return false;
  }
  // Check numeric value (Error 5 fixed)
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }
  mark = parseInt(mark);
  // Check range (Error 6 fixed)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }
  // Work out the grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }
  // Show the result (Error 7 fixed)
  document.getElementById("result").innerHTML =
    name + " got grade " + grade;

  // Part 2 (step 6): colour depends on the grade (Error 8 fixed)
  if (grade == "A" || grade == "B") {
    document.getElementById("result").style.color = "green";
  } else if (grade == "C") {
    document.getElementById("result").style.color = "orange";
  } else {
    document.getElementById("result").style.color = "red";
  }

  // Part 2 (step 8): show date and time of checking
  document.getElementById("checked").innerHTML = "Checked on: " + new Date();

  return false; // Error 9 fixed: stay on the page so the result is not lost
}

// Part 2 (step 7): put a random whole number 0-100 in the mark field
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

// Show the grade table (function name matches grade.html, Error 2)
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
  for (let i = 0; i < grades.length; i++) { // Error 10 fixed: start at 0
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] +
      "</td></tr>";
  }
  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML; // Error 11 fixed
}
