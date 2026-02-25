import { Navigate } from 'react-router-dom';
import authService from '../services/authService';

const RoleBasedRoute = ({ children, allowedRoles }) => {
    const user = authService.getCurrentUser();

    if (!user) {
        return <Navigate to="/login" />;
    }



    if (!allowedRoles.includes(user.role) && !allowedRoles.includes(user.role?.toUpperCase())) {
        // Redirect to appropriate dashboard based on their actual role
        const role = user.role?.toUpperCase();
        if (role === 'ADMIN') return <Navigate to="/admin" />;
        if (role === 'VENDOR') return <Navigate to="/vendor" />;
        return <Navigate to="/" />;
    }

    return children;
};

export default RoleBasedRoute;
