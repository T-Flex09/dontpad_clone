import { Router } from "express";
import { pool } from "../db";

const router = Router();

router.post("/", async (_req, res) => {
	try {
		const slug = Math.random().toString(36).substring(2, 8);

		const result = await pool.query(
			`
            INSERT INTO pads (slug)
            VALUES ($1)
            RETURNING id, slug, content, created_at, updated_at
            `,
			[slug],
		);

		res.status(201).json(result.rows[0]);
	} catch (error) {
		console.error("CREATE PAD ERROR:", error);

		res.status(500).json({
			error: "Failed to create pad",
		});
	}
});

export default router;
