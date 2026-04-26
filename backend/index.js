import "dotenv/config"; // טעינה מוקדמת של המשתנים
import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

// RAG imports
import { addDocument } from "./rag/ingestion.js";
import { askQuestion } from "./rag/query.js";

const app = express();
app.use(cors());
app.use(express.json());

// יצירת תיקיית העלאות אם לא קיימת
if (!fs.existsSync("uploads/")) {
    fs.mkdirSync("uploads/");
}
const upload = multer({ dest: "uploads/" });

/**
 * 📌 Upload route
 */
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    let text;

    if (req.file.mimetype === "application/pdf") {
      const dataBuffer = fs.readFileSync(req.file.path);
      const data = await pdf(dataBuffer);
      text = data.text;
    } else {
      text = fs.readFileSync(req.file.path, "utf-8");
    }

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "File has no readable text" });
    }

    await addDocument(text, req.file.originalname);
    
    // מחיקת הקובץ הזמני
    fs.unlinkSync(req.file.path);

    res.json({ message: "File processed successfully ✅" });

  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

/**
 * ❓ Ask route (RAG)
 */
app.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const answer = await askQuestion(question);
    res.json({ answer });

  } catch (err) {
    console.error("Ask error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});