import React from "react";
import { useParams, useNavigate } from "react-router-dom";

type UserParams = {
	id: string;
};
const User: React.FC = () => {
	const { id } = useParams<UserParams>();
	const navigate = useNavigate();
	return (
		<>
			<h3>User ID: {id}</h3>
			<button
				onClick={() => {
					navigate("/");
				}}>
				Go Home
			</button>
		</>
	);
};

export default User;
