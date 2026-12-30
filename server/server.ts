import cors from "cors";
import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";

import connectToDatabase from "./config/database.js";

import authRouter from "./routes/authRoutes.js";
import restaurantRouter from "./routes/restaurantRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import adminRouter from "./routes/adminRoutes.js";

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

app.use("/api/auth", authRouter);
app.use("/api/restaurants", restaurantRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/owner", ownerRouter);
app.use("/api/admin", adminRouter);

//Global Error Handler
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandle error: ", error);
  res.status(500).json({
    message: error.message || "Internal server error",
    stack: process.env.NODE_ENV === "production" ? undefined : error.stack
  })
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
