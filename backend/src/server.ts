import express from "express";
import cors from "cors";
import { pool } from "./db";
import padsRouter from "./routes/pads";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res) => {
	try {
		const result = await pool.query("SELECT NOW()");

		res.json({
			status: "ok",
			databaseTime: result.rows[0].now,
		});
	} catch (error) {
		console.error(error);

		res.status(500).json({
			status: "error",
		});
	}
});

app.use("/api/pads", padsRouter);

app.listen(3000, () => {
	console.log("Backend running on http://localhost:3000");
});
