import { useSelector } from "react-redux";

import { Navigate } from "react-router-dom";


function ProtectedRoute({ children }) {

    const access = useSelector(
        (state) => state.auth.access
    );

    if (!access) {

        return <Navigate to="/login" replace />;

    }

    return children;

}

export default ProtectedRoute;