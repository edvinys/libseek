import {Role} from "../enums/Role.ts";
import AdminDashboard from "./admin/AdminDashboard.tsx";
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import useAuth from "../auth/useAuth.ts";
import UserDashboard from "./user/UserDashboard.tsx";
import {useNavigate} from "react-router-dom";

export default function RoleDashboard()
{
    const {user, loading} = useAuth();
    const navigate = useNavigate();

    if (loading)
        return <LoadingSpinner/>

    switch (user?.role)
    {
        case Role.Admin:
            return <AdminDashboard/>;
        case Role.User:
            return <UserDashboard/>
        default:
            navigate("/");
    }
}