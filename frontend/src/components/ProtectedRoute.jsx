import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Navigate } from "react-router-dom";

import { logout } from "../features/auth/authSlice";


function isTokenExpired(token) {
    try {
        const payload = JSON.parse(
            atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
        );
        return typeof payload.exp === "number" && payload.exp * 1000 <= Date.now();
    } catch {
        return true;
    }
}


function ProtectedRoute({ children }) {

    const dispatch = useDispatch();
    const { access, sessionExpired } = useSelector(
        (state) => state.auth
    );

    const expired = Boolean(access) && isTokenExpired(access);

    useEffect(() => {
        if (expired) {
            dispatch(logout({ expired: true }));
        }
    }, [expired, dispatch]);

    if (!access || expired) {

        return (
            <Navigate
                to="/login"
                replace
                state={{ sessionExpired: sessionExpired || expired }}
            />
        );

    }

    return children;

}

export default ProtectedRoute;