import type React from "react";
import { Link, Outlet } from "react-router-dom";

const Dashboard: React.FC = () => {
	return (
		<>
			<h2>Dashboard page</h2>
			<nav style={{ display: "flex", justifyContent: "space-evenly" }}>
				<Link to='settings'>Settings</Link>
				<Link to='profile'>Profile</Link>
			</nav>
			<Outlet />
		</>
	);
};

export default Dashboard;
