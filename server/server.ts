import cors from "cors";
import "dotenv/config";
import express, { Request, Response } from "express";
import connectToDatabase from "./config/database.js";

const app = express();

//Connect to MongoDB
await connectToDatabase();

// Middlewares
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5001;

app.get("/", (req: Request, res: Response) => {
  res.send("Server is Live!");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
