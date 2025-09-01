// src/routes.js
const express = require("express");
const router = express.Router();
const db = require("./firebase");

const todosRef = db.collection("todos");

// GET all todos
router.get("/", async (req, res) => {
  try {
    const snapshot = await todosRef.get();
    const todos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create todo
router.post("/", async (req, res) => {
  try {
    const { title, completed } = req.body;
    const docRef = await todosRef.add({ title, completed: completed || false });
    res.json({ id: docRef.id, title, completed: false });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update todo
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;
    await todosRef.doc(id).update({ title, completed });
    res.json({ id, title, completed });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE todo
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await todosRef.doc(id).delete();
    res.json({ id, message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
