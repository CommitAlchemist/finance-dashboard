import express from "express";
import "dotenv/config";
import cors from "cors";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/authroutes.js";
// import { authenticateUser } from "./src/middlewares/authmiddleware.js";
import recordRoutes from "./src/routes/recordroutes.js";
import dashboardroutes from "./src/routes/dashboardroutes.js";

const app = express();
app.use(cors());
connectDB();

app.use(express.json());

app.use("/api/auth", authRoutes);
// app.get("/protected", authenticateUser, (req, res) => {
//   res.json({ message: "Authorized", user: req.user });
// });
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardroutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
