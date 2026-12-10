// Fields that count towards the progress bar (4 fields x 25% = 100%)
const fields = ["name", "email", "phone", "activity"].map(function (id) {
  return document.getElementById(id);
});
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const msg = document.getElementById("msg");

// Count filled fields and update bar, percentage text and message
function updateProgress() {
  let filled = 0;
  fields.forEach(function (f) {
    if (f.value.trim() !== "") { filled++; }
  });
  const pct = filled * 25;
  bar.style.width = pct + "%";
  percent.textContent = pct + "%";
  msg.textContent = (pct === 100) ? "Ready to submit!" : "";
}

// Update when a field is typed in, cleared or changed
fields.forEach(function (f) {
  f.addEventListener("input", updateProgress);
  f.addEventListener("change", updateProgress);
});