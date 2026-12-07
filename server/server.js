import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "TMDB backend is running",
    port: PORT
  });
});

app.get("/api/collection", async (req, res) => {
  try {
    const token = process.env.TMDB_READ_ACCESS_TOKEN;

    if (!token || token === "YOUR_TMDB_READ_ACCESS_TOKEN") {
      return res.status(500).json({
        success: false,
        message: "TMDB token is missing in server/.env"
      });
    }

    const collectionId =
      req.query.id ||
      process.env.TMDB_COLLECTION_ID ||
      "10";

    console.log(
      `Fetching TMDB collection: ${collectionId}`
    );

    const response = await axios.get(
      `${TMDB_BASE_URL}/collection/${collectionId}`,
      {
        params: {
          language: "en-US"
        },
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json"
        },
        timeout: 30000
      }
    );

    console.log(
      `TMDB success: ${response.data.name}`
    );

    res.json(response.data);

  } catch (error) {

    console.error("TMDB ERROR:");

    if (error.response) {
      console.error(
        "Status:",
        error.response.status
      );

      console.error(
        "Data:",
        error.response.data
      );

      return res.status(error.response.status).json({
        success: false,
        message:
          error.response.data?.status_message ||
          "TMDB API request failed",
        status: error.response.status
      });
    }

    console.error(
      "Message:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log("");
  console.log("======================================");
  console.log(`TMDB SERVER: http://localhost:${PORT}`);
  console.log(`HEALTH:      http://localhost:${PORT}/api/health`);
  console.log(`COLLECTION:  http://localhost:${PORT}/api/collection`);
  console.log("======================================");
  console.log("");
});