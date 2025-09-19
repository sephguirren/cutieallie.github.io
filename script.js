// --- Helper to safely read localStorage ---
function safeGet(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    console.warn(`Corrupted data in localStorage for "${key}", resetting...`);
    localStorage.removeItem(key); // clear bad data
    return [];
  }
}

// --- To-Do List ---
function loadTasks() {
  let tasks = safeGet("tasks");
  let list = document.getElementById("todoList");
  let congrats = document.getElementById("congratsMessage");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span>${task}</span>
      <button onclick="deleteTask(${index})">❌</button>
    `;
    list.appendChild(li);
  });

  if (tasks.length === 0 && localStorage.getItem("tasksChecked")) {
    congrats.classList.remove("hidden");
    launchConfetti();

    // Hide after 3 seconds
    setTimeout(() => {
      congrats.classList.add("hidden");
    }, 3000);
  } else {
    congrats.classList.add("hidden");
  }
}

function addTask() {
  let input = document.getElementById("todoInput");
  let task = input.value.trim();
  if (task !== "") {
    let tasks = safeGet("tasks");
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("tasksChecked", true);
    input.value = "";
    loadTasks();
  }
}

function deleteTask(index) {
  let tasks = safeGet("tasks");
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function launchConfetti() {
  var duration = 2 * 1000;
  var end = Date.now() + duration;
  (function frame() {
    confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

// --- Quotes ---
const quotes = [
  "Believe in yourself.",
  "Stay positive, work hard, make it happen.",
  "Every day is a second chance.",
  "Do something today that your future self will thank you for.",
  "Happiness depends upon ourselves.",
  "Little by little, day by day, what is meant for you will find its way."
];

function showDailyQuote() {
  let today = new Date();
  let dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  let index = dayOfYear % quotes.length;
  document.getElementById("quoteText").textContent = quotes[index];
}

function newQuote() {
  let random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quoteText").textContent = quotes[random];
}

// --- Sticky Notes ---
const noteColors = ["#FFFA90", "#FFD6E0", "#C1E1FF", "#D1FFD6", "#FFF3B0", "#FFDAC1"];

function loadNotes() {
  let notes = safeGet("notes");
  let board = document.getElementById("notesBoard");
  board.innerHTML = "";

  notes.forEach((note, index) => {
    let div = document.createElement("div");
    div.className = "note";
    div.style.background = note.color;
    div.innerHTML = `
      <p>${note.text}</p>
      <button onclick="editNote(${index})">Edit</button>
      <button onclick="deleteNote(${index})">Delete</button>
    `;
    // Popup if clicking the note itself
    div.onclick = function (e) {
      if (e.target.tagName !== "BUTTON") {
        openPopup(note);
      }
    };
    board.appendChild(div);
  });
}

function addNote() {
  let input = document.getElementById("noteInput");
  let text = input.value.trim();
  if (text !== "") {
    let notes = safeGet("notes");
    let color = noteColors[Math.floor(Math.random() * noteColors.length)];
    let timestamp = new Date().toLocaleString();
    notes.push({ text, color, timestamp });
    localStorage.setItem("notes", JSON.stringify(notes));
    input.value = "";
    loadNotes();
  }
}

function deleteNote(index) {
  let notes = safeGet("notes");
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
}

function editNote(index) {
  let notes = safeGet("notes");
  let newText = prompt("Edit your note:", notes[index].text);
  if (newText !== null && newText.trim() !== "") {
    notes[index].text = newText.trim();
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
  }
}

// --- Note Popup ---
function openPopup(note) {
  document.getElementById("popupText").textContent = note.text;
  document.getElementById("popupDate").textContent = "Added on: " + note.timestamp;
  document.getElementById("notePopup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("notePopup").classList.add("hidden");
}

// --- Initialize ---
window.onload = function() {
  loadTasks();
  loadNotes();
  showDailyQuote();
};
