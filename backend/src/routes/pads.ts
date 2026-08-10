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

router.get("/:slug", async (req, res) => {
	try {
		const { slug } = req.params;

		const result = await pool.query(
			`
            SELECT id, slug, content, created_at, updated_at
            FROM pads
            WHERE slug = $1
            `,
			[slug],
		);

		if (result.rows.length === 0) {
			return res.status(404).json({
				error: "Pad not found",
			});
		}

		res.json(result.rows[0]);
	} catch (error) {
		console.error("GET PAD ERROR:", error);

		res.status(500).json({
			error: "Failed to retrieve pad",
		});
	}
});

router.put("/:slug", async (req, res) => {
	try {
		const { slug } = req.params;
		const { content } = req.body;

		if (typeof content !== "string") {
			return res.status(400).json({
				error: "Content must be a string",
			});
		}

		const result = await pool.query(
			`
            UPDATE pads
            SET content = $1,
                updated_at = NOW()
            WHERE slug = $2
            RETURNING id, slug, content, created_at, updated_at
            `,
			[content, slug],
		);

		if (result.rows.length === 0) {
			return res.status(404).json({
				error: "Pad not found",
			});
		}

		res.json(result.rows[0]);
	} catch (error) {
		console.error("UPDATE PAD ERROR:", error);

		res.status(500).json({
			error: "Failed to update pad",
		});
	}
});

export default router;
