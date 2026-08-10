import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
	const [slug, setSlug] = useState("");
	const [error, setError] = useState("");
	const navigate = useNavigate();

	function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
		event.preventDefault();

		const trimmedSlug = slug.trim();

		if (!trimmedSlug) {
			setError("Please enter a pad name.");
			return;
		}

		if (trimmedSlug.length > 50) {
			setError("Pad names must be 50 characters or fewer.");
			return;
		}

		if (!/^[a-zA-Z0-9_-]+$/.test(trimmedSlug)) {
			setError("Pad names can only contain letters, numbers, hyphens, and underscores.");
			return;
		}

		setError("");

		navigate(`/${trimmedSlug}`);
	}

	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
		setSlug(event.target.value);

		if (error) {
			setError("");
		}
	}

	return (
		<div>
			<h1>Dontpad clone</h1>

			<form onSubmit={handleSubmit}>
				<input
					type="text"
					value={slug}
					onChange={handleChange}
					placeholder="Enter a pad name"
				/>

				<button type="submit">Go</button>
				{error && <p>{error}</p>}
			</form>
		</div>
	);
}

export default Home;
