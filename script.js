// ---------- Variables ----------
// ---------- Variables ----------
var notes = [];        // list that stores all notes
var editingIndex = -1; // -1 means "not editing any note"

// ---------- HTML elements ----------
function $(id) {
  return document.getElementById(id);
}

var titleBox = $("title");
var textBox = $("text");
var colorPick = $("colorPick");
var msg = $("msg");
var list = $("notes");
var empty = $("empty");
var saveBtn = $("saveBtn");
var count = $("count");
var themeBtn = $("themeBtn");

// ---------- Helpers ----------
function updateCount() {
  count.textContent = textBox.value.length + " characters";
}

function clearForm() {
  titleBox.value = "";
  textBox.value = "";
  colorPick.value = "plain";
  editingIndex = -1;
  saveBtn.textContent = "Save note";
  updateCount();
}

// ---------- Show all notes on the page ----------
function showNotes() {
  var html = "";

  for (var i = 0; i < notes.length; i++) {
    var n = notes[i];
    var tag = n.pinned ? '<span class="pinTag">Pinned</span>' : "";
    var pinText = n.pinned ? "Unpin" : "Pin";

    html +=
      '<div class="note ' + n.color + '">' +
        tag +
        "<h3>" + n.title + "</h3>" +
        "<p>" + n.text + "</p>" +
        "<small>" + n.date + "</small>" +
        '<div class="actions">' +
          '<button class="small" onclick="editNote(' + i + ')">Edit</button>' +
          '<button class="small" onclick="pinNote(' + i + ')">' + pinText + "</button>" +
          '<button class="small" onclick="deleteNote(' + i + ')">Delete</button>' +
        "</div>" +
      "</div>";
  }

  list.innerHTML = html;
  empty.style.display = notes.length === 0 ? "block" : "none";
}

// ---------- Edit a note ----------
function editNote(i) {
  titleBox.value = notes[i].title;
  textBox.value = notes[i].text;
  colorPick.value = notes[i].color;
  editingIndex = i;
  saveBtn.textContent = "Update note";
  updateCount();
  msg.textContent = "Editing note. Change it and tap Update note.";
  window.scrollTo(0, 0);
}

// ---------- Pin or unpin a note ----------
function pinNote(i) {
  if (notes[i].pinned) {
    notes[i].pinned = false; // stays where it is
    msg.textContent = "Note unpinned.";
  } else {
    var note = notes.splice(i, 1)[0];
    note.pinned = true;
    notes.unshift(note); // add to the START of the list
    msg.textContent = "Note pinned to the top.";
  }
  clearForm(); // positions changed, so stop any edit in progress
  showNotes();
}

// ---------- Delete a note ----------
function deleteNote(i) {
  if (confirm("Delete this note?")) {
    notes.splice(i, 1);
    clearForm();
    showNotes();
    msg.textContent = "Note deleted.";
  }
}

// ---------- Save button ----------
saveBtn.onclick = function () {
  var title = titleBox.value;
  var text = textBox.value;

  if (title === "" && text === "") {
    msg.textContent = "Write a title or some text first.";
    return;
  }
  if (title === "") title = "Untitled";

  var today = new Date().toLocaleDateString();
  var color = colorPick.value;

  if (editingIndex === -1) {
    notes.push({ title: title, text: text, date: "Saved " + today, color: color, pinned: false });
    msg.textContent = "Note saved.";
  } else {
    // keep the old pinned value, change everything else
    var wasPinned = notes[editingIndex].pinned;
    notes[editingIndex] = { title: title, text: text, date: "Edited " + today, color: color, pinned: wasPinned };
    msg.textContent = "Note updated.";
  }

  clearForm();
  showNotes();
};

// ---------- Clear button ----------
$("clearBtn").onclick = function () {
  clearForm();
  msg.textContent = "";
};

// ---------- Character counter ----------
textBox.oninput = updateCount;

// ---------- Dark mode button ----------
themeBtn.onclick = function () {
  var isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
};

// ---------- Show notes when the page opens ----------
showNotes();