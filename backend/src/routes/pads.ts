import { Router } from "express";
import { pool } from "../db";
import { isValidSlug } from "../utils/validation";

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

		if (!isValidSlug(slug)) {
			return res.status(400).json({
				error: "Invalid pad name",
			});
		}

		const result = await pool.query(
			`
            SELECT id, slug, content, created_at, updated_at
            FROM pads
            WHERE slug = $1
            `,
			[slug],
		);

		if (result.rows.length === 0) {
			return res.json({
				slug,
				content: "",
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

		if (!isValidSlug(slug)) {
			return res.status(400).json({
				error: "Invalid pad name",
			});
		}

		if (typeof content !== "string") {
			return res.status(400).json({
				error: "Content must be a string",
			});
		}

		const result = await pool.query(
			`
            INSERT INTO pads (slug, content)
            VALUES ($1, $2)
            ON CONFLICT (slug)
            DO UPDATE SET
                content = EXCLUDED.content,
                updated_at = NOW()
            RETURNING id, slug, content, created_at, updated_at
            `,
			[slug, content],
		);

		res.json(result.rows[0]);
	} catch (error) {
		console.error("SAVE PAD ERROR:", error);

		res.status(500).json({
			error: "Failed to save pad",
		});
	}
});

export default router;
