const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

app.post("/submit-form", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const dataPath = path.join(__dirname, "db.json");
  let contacts = [];

  // ✅ Safe file reading
  if (fs.existsSync(dataPath)) {
    const fileData = fs.readFileSync(dataPath, "utf-8").trim();
    if (fileData) {
      try {
        contacts = JSON.parse(fileData);
      } catch (err) {
        console.error("⚠️ Error parsing db.json:", err.message);
        contacts = [];
      }
    }
  }

  const newContact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    date: new Date().toISOString(),
  };

  contacts.push(newContact);

  fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));

  res.status(200).json({ success: true, message: "Form submitted successfully!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
