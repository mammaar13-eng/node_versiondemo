const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

const entriesDir = path.join(__dirname, "entries");

async function loadEntries() {
  const files = await fs.readdir(entriesDir);

  const entries = await Promise.all(
    files
      .filter((file) => file.toLowerCase().endsWith(".json"))
      .map(async (file) => {
        const fullPath = path.join(entriesDir, file);
        const content = await fs.readFile(fullPath, "utf8");

        try {
          const parsed = JSON.parse(content);
          return {
            file,
            name: parsed.name || "Unknown",
            message: parsed.message || "No message"
          };
        } catch (error) {
          return {
            file,
            name: "Invalid JSON",
            message: `Could not parse this file: ${error.message}`
          };
        }
      })
  );

  return entries.sort((a, b) => a.file.localeCompare(b.file));
}

app.get("/", async (req, res) => {
  try {
    const entries = await loadEntries();
    res.render("index", {
      title: "Entry Board",
      entries,
      count: entries.length
    });
  } catch (error) {
    res.status(500).render("index", {
      title: "Entry Board",
      entries: [],
      count: 0,
      fatalError: `Failed to read entries folder: ${error.message}`
    });
  }
});

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

module.exports = app;
