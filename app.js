function addTask(tasks, title) {
  const value = title.trim();

  if (!value) {
    return tasks;
  }

  return [...tasks, { id: Date.now(), title: value, done: false }];
}

function toggleTask(tasks, id) {
  return tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

if (typeof module !== "undefined") {
  module.exports = { addTask, toggleTask, removeTask };
}

if (typeof document !== "undefined") {
  const form = document.querySelector("#task-form");
  const input = document.querySelector("#task-input");
  const list = document.querySelector("#task-list");
  const emptyMessage = document.querySelector("#empty-message");
  let tasks = [];

  function render() {
    list.innerHTML = "";

    tasks.forEach(task => {
      const item = document.createElement("li");
      const title = document.createElement("span");
      const toggle = document.createElement("button");
      const remove = document.createElement("button");

      item.className = task.done ? "done" : "";
      title.textContent = task.title;
      toggle.textContent = task.done ? "Undo" : "Done";
      remove.textContent = "Delete";
      remove.className = "delete";

      toggle.addEventListener("click", () => {
        tasks = toggleTask(tasks, task.id);
        render();
      });

      remove.addEventListener("click", () => {
        tasks = removeTask(tasks, task.id);
        render();
      });

      item.append(title, toggle, remove);
      list.append(item);
    });

    emptyMessage.hidden = tasks.length > 0;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    tasks = addTask(tasks, input.value);
    input.value = "";
    render();
  });

  render();
}
