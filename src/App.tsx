import React, { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import User from "./pages/User";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./pages/ProtectedRoute";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

const App: React.FC = () => {
	const [loggedIn, setLoggedIn] = useState(false);
	return (
		<>
			<h1>Routing Concepts</h1>
			<button
				onClick={() => {
					setLoggedIn(!loggedIn);
				}}>
				{loggedIn ? "Log out" : "Login"}
			</button>
			<p>Logged in: {loggedIn ? "true" : "false"}</p>
			<Router>
				<nav style={{ display: "flex", justifyContent: "space-evenly" }}>
					<Link to='/'>Home</Link>
					<Link to='/about'>About</Link>
					<Link to='/contact'>Contact</Link>
					<Link to='/user/23'>User</Link>
					<Link to='/dashboard'>Dashboard</Link>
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
					<Route
						path='/dashboard'
						element={
							<ProtectedRoute isloggedIn={loggedIn}>
								<Dashboard />
							</ProtectedRoute>
						}>
						<Route
							path='profile'
							element={<Profile />}
						/>
						<Route
							path='settings'
							element={<Settings />}
						/>
					</Route>
				</Routes>
			</Router>
		</>
	);
};

export default App;
