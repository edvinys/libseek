import {Role} from "../enums/Role.ts";
import AdminDashboard from "./admin/AdminDashboard.tsx";
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import useAuth from "../auth/useAuth.ts";

export default function RoleDashboard()
{
    const {user, loading} = useAuth();

    if (loading)
        return <LoadingSpinner/>

    switch (user?.role)
    {
        case Role.Admin:
            return <AdminDashboard/>;
        case Role.User:
            return <AdminDashboard/>
        default:
            throw new Error("Could not find role in RoleDashboard");
    }
}