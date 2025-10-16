import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

// ✅ Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Example GET endpoint
app.get("/user/1", (req, res) => {
  res.json({
    name: "Agamu Awinongya Joel",
    email: "jagamu79@gmail.com",
  });
});

// ✅ Example POST endpoint
app.post("/user", (req, res) => {
  res.send("Hello, Agamu Awinongya Joel!");
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
