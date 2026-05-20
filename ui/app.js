const greetingEl = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const countValueEl = document.getElementById("countValue");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

function renderCount() {
  countValueEl.textContent = count;
}

function renderGreeting() {
  const name = nameInput.value.trim();
  greetingEl.textContent = name ? `Hello, ${name}!` : "Hello, friend!";
}

nameInput.addEventListener("input", renderGreeting);
incrementBtn.addEventListener("click", () => {
  count += 1;
  renderCount();
});
decrementBtn.addEventListener("click", () => {
  count -= 1;
  renderCount();
});
resetBtn.addEventListener("click", () => {
  count = 0;
  nameInput.value = "";
  renderCount();
  renderGreeting();
});
