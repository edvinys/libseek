import {Roles} from "../enums/Roles.ts";
import AdminDashboard from "./admin/AdminDashboard.tsx";
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import useAuth from "../auth/useAuth.ts";

export default function RoleDashboard()
{
    const {role, loading} = useAuth();

    if (loading)
        return <LoadingSpinner/>

    switch (role)
    {
        case Roles.Admin:
            return <AdminDashboard/>;
        case Roles.User:
            return <AdminDashboard/>
        default:
            throw new Error("Could not find role in RoleDashboard");
    }
}