const test = require("node:test");
const assert = require("node:assert/strict");
const { addTask, toggleTask, removeTask } = require("../app.js");

test("adds a task", () => {
  const tasks = addTask([], "Read a book");
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].title, "Read a book");
  assert.equal(tasks[0].done, false);
});

test("does not add an empty task", () => {
  assert.deepEqual(addTask([], "   "), []);
});

test("toggles a task", () => {
  const tasks = [{ id: 1, title: "Study", done: false }];
  assert.equal(toggleTask(tasks, 1)[0].done, true);
});

test("removes a task", () => {
  const tasks = [{ id: 1, title: "Study", done: false }];
  assert.deepEqual(removeTask(tasks, 1), []);
});
