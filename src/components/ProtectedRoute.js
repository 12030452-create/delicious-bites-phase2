import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const location = useLocation();

    // Get stored login information
    const token = localStorage.getItem("token");

    let user;

    try {
        user = JSON.parse(localStorage.getItem("user"));
    } catch {
        user = null;
    }

    // Redirect visitors who are not logged in
    if (!token || !user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location.pathname }}
                replace
            />
        );
    }

    // Prevent users from accessing unauthorized pages
    if (role && user.role !== role) {
        return <Navigate to="/" replace />;
    }

    // Allow access to the requested page
    return children;
}

export default ProtectedRoute;