const path = require("path");
const Database = require("better-sqlite3");

const DB_FILE = path.join(__dirname, "artiklar.db");

function openDatabase() {
  return new Database(DB_FILE);
}

function createTable() {
  const db = openDatabase();

  db.exec(`
        CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price INTEGER NOT NULL,
            days INTEGER NOT NULL,
            color TEXT NOT NULL,
            image TEXT NOT NULL DEFAULT '',
            description TEXT NOT NULL DEFAULT ''
        )
    `);

  const count = db.prepare("SELECT COUNT(*) AS total FROM articles").get();

  if (count.total === 0) {
    const insert = db.prepare(`
            INSERT INTO articles
            (name, category, price, days, color, image, description)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

    insert.run(
      "Lägga upp byxor",
      "Lagning",
      180,
      3,
      "vit",
      "",
      "Vanlig fåll, jeans eller kostymbyxor.",
    );
    insert.run(
      "Byta dragkedja i jacka",
      "Lagning",
      450,
      7,
      "grafit",
      "",
      "Ny dragkedja ingår i priset.",
    );
    insert.run(
      "Sy in kavaj",
      "Ändring",
      550,
      10,
      "sten",
      "",
      "Tas in i sidorna efter provning.",
    );
    insert.run(
      "Korta klänning",
      "Ändring",
      390,
      7,
      "sand",
      "",
      "Även klänning med foder.",
    );
    insert.run(
      "Kemtvätt kostym",
      "Kemtvätt",
      320,
      4,
      "grafit",
      "",
      "Kavaj och byxor.",
    );
    insert.run(
      "Sy gardiner",
      "Sömnad",
      700,
      14,
      "linne",
      "",
      "Gardiner sys efter mått.",
    );
  }

  db.close();
}

module.exports = { openDatabase, createTable };
