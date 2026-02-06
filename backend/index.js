import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectdb.js";
import router from "./routes/authRoutes.js";
import songRouter from "./routes/songRoutes.js";

dotenv.config({path:"./.env"});



const app = express();




app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

//connect Database
const connection= await connectDB();

const PORT = process.env.PORT || 3000;

app.use("/api/songs",songRouter);
app.use("/api/auth/",router);

app.listen(PORT, () => console.log(`Server started on port: ${PORT}`));
