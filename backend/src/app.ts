import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pinoHttp from "pino-http";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(pinoHttp());

app.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Vehicle Lead Capture API is running."
    });
});

export default app;