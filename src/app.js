import express from "express";
import { books, tasks } from "./dataStore.js";
import { log } from "./logger.js";

import {
  isValidStatus,
  isNonNegativeInteger,
  isValidTaskText,
} from "./validators.js";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.on("finish", () => {
    const level = res.statusCode >= 400 ? "ERROR" : "INFO";

    log(level, "HTTP request completed", {
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
    });
  });

  next();
});

// API status
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Writer Todo API is running",
  });
});

// Get all books
app.get("/api/books", (req, res) => {
  res.status(200).json(books);
});

// Get one book
app.get("/api/books/:id", (req, res) => {
  const bookId = Number(req.params.id);

  const book = books.find(
    (currentBook) => currentBook.id === bookId
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.status(200).json(book);
});

// Update one book
app.patch("/api/books/:id", (req, res) => {
  const bookId = Number(req.params.id);

  const book = books.find(
    (currentBook) => currentBook.id === bookId
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  const { status, wordCount, chapterCount } = req.body;

  if (status !== undefined && !isValidStatus(status)) {
    return res.status(400).json({
      message: "Invalid book status",
    });
  }

  if (
    wordCount !== undefined &&
    !isNonNegativeInteger(wordCount)
  ) {
    return res.status(400).json({
      message: "Word count must be a non-negative integer",
    });
  }

  if (
    chapterCount !== undefined &&
    !isNonNegativeInteger(chapterCount)
  ) {
    return res.status(400).json({
      message: "Chapter count must be a non-negative integer",
    });
  }

  if (status !== undefined) {
    book.status = status;
  }

  if (wordCount !== undefined) {
    book.wordCount = wordCount;
  }

  if (chapterCount !== undefined) {
    book.chapterCount = chapterCount;
  }

  res.status(200).json(book);
});

// Get all writing tasks
app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// Create a writing task
app.post("/api/tasks", (req, res) => {
  const { text } = req.body;

  if (!isValidTaskText(text)) {
    return res.status(400).json({
      message: "Task text is required",
    });
  }

  const newTaskId =
    tasks.reduce(
      (largestId, task) => Math.max(largestId, task.id),
      0
    ) + 1;

  const newTask = {
    id: newTaskId,
    bookId: 1,
    text: text.trim(),
    completed: false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// Mark a writing task as completed
app.patch("/api/tasks/:id/complete", (req, res) => {
  const taskId = Number(req.params.id);

  const task = tasks.find(
    (currentTask) => currentTask.id === taskId
  );

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  task.completed = true;

  res.status(200).json(task);
});

// Delete a writing task
app.delete("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  const taskIndex = tasks.findIndex(
    (currentTask) => currentTask.id === taskId
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1);

  res.status(200).json(deletedTask[0]);
});

// Handle unexpected server errors
app.use((err, req, res, next) => {
  log("ERROR", "Unexpected server error", {
    method: req.method,
    path: req.originalUrl,
  });

  res.status(500).json({
    message: "An unexpected error occurred",
  });
});
export default app;