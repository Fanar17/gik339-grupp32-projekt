const express = require("express");
const router = express.Router();

const { openDatabase } = require("../database");
const { validateArticle } = require("../validation");

// Hämta alla artiklar
router.get("/", (req, res) => {
  const db = openDatabase();

  try {
    const articles = db.prepare("SELECT * FROM articles").all();
    res.json(articles);
  } finally {
    db.close();
  }
});

// Hämta en artikel
router.get("/:id", (req, res) => {
  const db = openDatabase();

  try {
    const article = db
      .prepare("SELECT * FROM articles WHERE id = ?")
      .get(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: "Artikeln hittades inte.",
      });
    }

    res.json(article);
  } finally {
    db.close();
  }
});

// Skapa en artikel
router.post("/", (req, res) => {
  const errors = validateArticle(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, category, price, days, color, image, description } = req.body;
  const db = openDatabase();

  try {
    const result = db
      .prepare(
        `
            INSERT INTO articles
            (name, category, price, days, color, image, description)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
      )
      .run(
        name.trim(),
        category.trim(),
        Number(price),
        Number(days),
        color.trim(),
        image || "",
        description || "",
      );

    const article = db
      .prepare("SELECT * FROM articles WHERE id = ?")
      .get(result.lastInsertRowid);

    res.status(201).json(article);
  } finally {
    db.close();
  }
});

// Uppdatera en artikel
router.put("/", (req, res) => {
  const errors = validateArticle(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, category, price, days, color, image, description } = req.body;
  const db = openDatabase();

  try {
    const result = db
      .prepare(
        `
            UPDATE articles
            SET name = ?, category = ?, price = ?, days = ?,
                color = ?, image = ?, description = ?
            WHERE id = ?
        `,
      )
      .run(
        name.trim(),
        category.trim(),
        Number(price),
        Number(days),
        color.trim(),
        image || "",
        description || "",
        req.body.id,
      );

    if (result.changes === 0) {
      return res.status(404).json({
        message: "Artikeln hittades inte.",
      });
    }

    const article = db
      .prepare("SELECT * FROM articles WHERE id = ?")
      .get(req.body.id);

    res.json(article);
  } finally {
    db.close();
  }
});

// Ta bort en artikel
router.delete("/:id", (req, res) => {
  const db = openDatabase();

  try {
    const result = db
      .prepare("DELETE FROM articles WHERE id = ?")
      .run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({
        message: "Artikeln hittades inte.",
      });
    }

    res.json({
      message: "Artikeln har tagits bort.",
    });
  } finally {
    db.close();
  }
});

module.exports = router;
