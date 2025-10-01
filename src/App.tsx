import React from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import User from "./pages/User";

const App: React.FC = () => {
	return (
		<>
			<h1>Routing Concepts</h1>
			<Router>
				<nav style={{ display: "flex", justifyContent: "space-evenly" }}>
					<Link to='/'>Home</Link>
					<Link to='/about'>About</Link>
					<Link to='/contact'>Contact</Link>
					<Link to='/user/23'>User</Link>
				</nav>
				<Routes>
					<Route
						path='/'
						element={<Home />}
					/>
					<Route
						path='/about'
						element={<About />}
					/>
					<Route
						path='/contact'
						element={<Contact />}
					/>
					<Route
						path='/user/:id'
						element={<User />}
					/>
				</Routes>
			</Router>
		</>
	);
};

export default App;
