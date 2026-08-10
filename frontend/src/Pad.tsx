import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Pad.css";

function Pad() {
	const { slug } = useParams();
	const [content, setContent] = useState("");
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [isSaving, setIsSaving] = useState(false);
	const [saveError, setSaveError] = useState<string | null>(null);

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

	async function savePad(contentToSave: string) {
		if (!slug) {
			return;
		}

		try {
			setIsSaving(true);
			setSaveError(null);

			const response = await fetch(`http://localhost:3000/api/pads/${slug}`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					content: contentToSave,
				}),
			});

			if (!response.ok) {
				throw new Error("Failed to save pad");
			}
		} catch (error) {
			console.error(error);
			setSaveError("Could not save your changes.");
		} finally {
			setIsSaving(false);
		}
	}

	useEffect(() => {
		if (isLoading) {
			return;
		}

		const timeout = setTimeout(() => {
			savePad(content);
		}, 500);

		return () => {
			clearTimeout(timeout);
		};
	}, [content]);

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
		<div id="Pad">
			<div id="title">
				<h1>{slug}</h1>
				{isSaving && <p>Saving...</p>}
				{saveError && <p>{saveError}</p>}
			</div>
			<textarea
				autoFocus
				value={content}
				onChange={(event) => setContent(event.target.value)}
			/>
		</div>
	);
}

export default Pad;
