require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { Pool } = require("pg");

const app = express();

/* ===============================
   DATABASE
================================ */
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

/* ===============================
   MIDDLEWARE
================================ */
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* ===============================
   ROUTES
================================ */

// SAVE BUILTY
app.post("/api/save-builty", async (req, res) => {
  try {
    const d = req.body;

    const result = await pool.query(
      `INSERT INTO builty 
      (sale_order_no, builty_no, cnic_no, date, driver_mobile, driver_name, gaari_no, sender, receiver, table_data)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING id`,
      [
        d.sale_order_no,
        d.builty_no,
        d.cnic_no,
        d.date,
        d.driver_mobile,
        d.driver_name,
        d.gaari_no,
        d.sender,
        d.receiver,
        JSON.stringify(d.table_data),
      ]
    );

    res.json({ message: "Saved", id: result.rows[0].id });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Save failed" });
  }
});

// SEARCH
app.get("/api/search", async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ error: "Date required" });
    }

    const result = await pool.query(
      `SELECT * FROM builty 
       WHERE DATE(date) = $1 
       ORDER BY id DESC`,
      [date]
    );

    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Search failed" });
  }
});

// GET ALL
app.get("/api/all-builty", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM builty ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Fetch failed" });
  }
});

// DELETE
app.delete("/api/builty/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM builty WHERE id = $1", [
      req.params.id,
    ]);

    res.json({ message: "Deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Delete failed" });
  }
});

/* ===============================
   START SERVER
================================ */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
