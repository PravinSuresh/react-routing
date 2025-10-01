import type React from "react";
import { Navigate } from "react-router-dom";

type Props = {
	isloggedIn: boolean;
	children: React.ReactNode;
};

const ProtectedRoute: React.FC<Props> = ({ isloggedIn, children }) => {
	if (isloggedIn) {
		return <>{children}</>;
	} else {
		return (
			<Navigate
				to='/'
				replace
			/>
		);
	}
};

export default ProtectedRoute;
