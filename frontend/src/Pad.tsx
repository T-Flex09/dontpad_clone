import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Pad() {
	const { slug } = useParams();
	const [content, setContent] = useState("");
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	// const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		async function loadPad() {
			try {
				setIsLoading(true);
				setError(null);

				const response = await fetch(`http://localhost:3000/api/pads/${slug}`);

				if (!response.ok) {
					throw new Error("Failed to load pad");
				}

				const data = await response.json();

				setContent(data.content);
			} catch (error) {
				console.error(error);
				setError("Could not connect to the database.");
			} finally {
				setIsLoading(false);
			}
		}

		loadPad();
	}, [slug]);

	async function savePad() {
		await fetch(`http://localhost:3000/api/pads/${slug}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				content,
			}),
		});
	}

	if (isLoading) {
		return (
			<div>
				<h1>Syncing with the database, please wait...</h1>
			</div>
		);
	}

	if (error) {
		return (
			<div>
				<h1>{error}</h1>
			</div>
		);
	}

	return (
		<div>
			<h1>{slug}</h1>
			<textarea value={content} onChange={(event) => setContent(event.target.value)} />
			<button onClick={savePad}>Save</button>
		</div>
	);
}

export default Pad;
