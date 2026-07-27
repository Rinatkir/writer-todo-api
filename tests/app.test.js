import { test } from "node:test";
import assert from "node:assert";
import app from "../src/app.js";

test("GET / returns the API status", async (t) => {
  const server = app.listen(0);

  t.after(() => {
    server.close();
  });

  const port = server.address().port;
  const response = await fetch(`http://localhost:${port}/`);
  const body = await response.json();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(
    body.message,
    "Writer Todo API is running"
  );
});


test("GET /api/books returns all books", async (t) => {
  const server = app.listen(0);

  t.after(() => {
    server.close();
  });

  const port = server.address().port;

  const response = await fetch(
    `http://localhost:${port}/api/books`
  );

  const body = await response.json();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(Array.isArray(body), true);
  assert.strictEqual(body.length > 0, true);
});


test("GET /api/books/1 returns one book", async (t) => {
  const server = app.listen(0);

  t.after(() => {
    server.close();
  });

  const port = server.address().port;

  const response = await fetch(
    `http://localhost:${port}/api/books/1`
  );

  const body = await response.json();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(body.id, 1);
  assert.strictEqual(typeof body.title, "string");
});


test("GET /api/books/999 returns 404", async (t) => {
  const server = app.listen(0);

  t.after(() => {
    server.close();
  });

  const port = server.address().port;

  const response = await fetch(
    `http://localhost:${port}/api/books/999`
  );

  const body = await response.json();

  assert.strictEqual(response.status, 404);
  assert.strictEqual(body.message, "Book not found");
});