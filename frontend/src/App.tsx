import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Pad from "./Pad";
import "./App.css";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/:slug" element={<Pad />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
