import express from "express";
import { books, tasks } from "./dataStore.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Writer Todo API is running",
  });
});

app.get("/api/books", (req, res) => {
  res.status(200).json(books);
});

app.get("/api/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((currentBook) => currentBook.id === bookId);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  res.status(200).json(book);
});

app.patch("/api/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((currentBook) => currentBook.id === bookId);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  const { status, wordCount, chapterCount } = req.body;

  const allowedStatuses = [
    "Not started",
    "On Hold",
    "In progress",
    "Done",
  ];

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid book status",
    });
  }

  if (
    wordCount !== undefined &&
    (!Number.isInteger(wordCount) || wordCount < 0)
  ) {
    return res.status(400).json({
      message: "Word count must be a non-negative integer",
    });
  }

  if (
    chapterCount !== undefined &&
    (!Number.isInteger(chapterCount) || chapterCount < 0)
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

app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { text } = req.body;

  if (typeof text !== "string" || text.trim() === "") {
    return res.status(400).json({
      message: "Task text is required",
    });
  }

  const newTask = {
    id: tasks.length + 1,
    bookId: 1,
    text: text.trim(),
    completed: false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

export default app;