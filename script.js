document.querySelectorAll(".todo-container").forEach((container, index) => {
  const form = container.querySelector(".todo-form");
  const input = form.querySelector("input");
  const list = container.querySelector(".todo-list");
  const countSpan = container.querySelector(".task-count .count");
  const clearAllBtn = container.querySelector(".clearall");
  const taskCountTotal = container.querySelector(".task-done .count");

  const storageKey = "todo-list-" + index;

  // --- load saved tasks ---
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  saved.forEach((t) => list.appendChild(createTaskItem(t)));

  clearAllBtn.addEventListener("click", () => {
    list.innerHTML = "";
    updateTaskCount();
    taskCountTotal.textContent = "0";
    localStorage.setItem(storageKey, JSON.stringify([]));
  });

  function updateTaskCount() {
    const count = list.children.length;
    countSpan.textContent = count;
    // --- save tasks ---
    const tasks = [...list.querySelectorAll("span")].map((s) => s.textContent);
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }

  function updateTaskCountTotal() {
    taskCountTotal.textContent = +taskCountTotal.textContent + 1;
  }

  function createTaskItem(task) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.className = "clear-task-btn";
    removeBtn.addEventListener("click", () => {
      li.remove();
      updateTaskCount();
      updateTaskCountTotal();
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    return li;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const task = input.value.trim();
    if (task) {
      list.appendChild(createTaskItem(task));
      input.value = "";
      updateTaskCount();
    }
  });

  updateTaskCount();
});
