import dotenv from "dotenv";
dotenv.config();          // 🔴 MUST BE FIRST

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";

//user list and create sprint #user001
import usersRoutes from "./routes/users.routes.js";


connectDB();              // AFTER dotenv.config()

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

//user list and create sprint #user001
app.use("/api/users", usersRoutes);


app.listen(5000, () => console.log("Backend running on port 5000"));
