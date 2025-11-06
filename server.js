// server.js
import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
const upload = multer({ dest: "uploads/" });
const VIDEOS_DIR = path.join(process.cwd(), "videos");
if (!fs.existsSync(VIDEOS_DIR)) fs.mkdirSync(VIDEOS_DIR);

let DB = { videos: [] };

app.use("/videos", express.static(VIDEOS_DIR));

app.get("/api/videos", (req, res) => {
  res.json(DB.videos);
});

app.post("/api/generate", upload.single("image"), async (req, res) => {
  try {
    const id = uuidv4();
    const productTitle = req.body.productTitle || "Untitled Product";
    const videoFile = `${id}.mp4`;
    const videoPath = path.join(VIDEOS_DIR, videoFile);

    // TODO: replace this simulation with real AI provider
    fs.writeFileSync(videoPath, Buffer.from("Fake video content"));

    const record = {
      id,
      productTitle,
      productUrl: req.body.productUrl || "#",
      videoUrl: `/videos/${videoFile}`,
      createdAt: new Date().toISOString(),
    };
    DB.videos.unshift(record);

    res.json({ success: true, record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Video generation failed." });
  }
});

app.get("/", (req, res) => {
  res.send("AI Video Server is running ✅");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

