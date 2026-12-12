const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("notes");

let notes = JSON.parse(localStorage.getItem("notes") || "[]");

function save() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function render() {
  list.innerHTML = "";
  notes.forEach((text, i) => {
    const li = document.createElement("li");
    li.textContent = text;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";
    del.onclick = () => {
      notes.splice(i, 1);
      save();
      render();
    };
    li.appendChild(del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  notes.push(input.value); // note: empty notes are allowed right now
  input.value = "";
  save();
  render();
});

render();
