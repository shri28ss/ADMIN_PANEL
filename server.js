const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

// ============================
// MIDDLEWARE
// ============================
app.use(cors());
app.use(bodyParser.json());

// Serve static files from project folder
app.use(express.static(path.join(__dirname, "project")));

// ============================
// ROOT ROUTE (Fix Cannot GET /)
// ============================
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "project", "login.html"));
});

// ============================
// DATABASE CONNECTION
// ============================
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@123",   // ← your MySQL password
    database: "ledgerAI_db"
});

db.connect(err => {
    if (err) {
        console.error("❌ Database connection failed:", err);
        return;
    }
    console.log("✅ Connected to MySQL");
});

// ============================
// LOGIN API
// ============================
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ? AND password_hash = ? AND status = 'ACTIVE'",
        [email, password],
        (err, results) => {

            if (err) {
                console.error(err);
                return res.status(500).json({ success: false });
            }

            if (results.length > 0) {
                res.json({ success: true });
            } else {
                res.json({ success: false, message: "Invalid credentials" });
            }
        }
    );
});

// ============================
// GET ALL STATEMENTS
// ============================
app.get("/statements", (req, res) => {

    db.query("SELECT * FROM statement_categories", (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json(results);
    });

});

// ============================
// UPDATE STATUS
// ============================
app.put("/update-status/:id", (req, res) => {

    const { status } = req.body;
    const { id } = req.params;

    db.query(
        "UPDATE statement_categories SET status = ? WHERE statement_id = ?",
        [status, id],
        (err) => {

            if (err) {
                console.error(err);
                return res.status(500).json({ success: false });
            }

            res.json({ success: true });
        }
    );

});

// ============================
// START SERVER
// ============================
app.listen(5000, () => {
    console.log("🚀 Server running at http://localhost:5000");
});