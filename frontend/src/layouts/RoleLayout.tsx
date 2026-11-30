import {Role} from "../enums/Role.ts";
import {type NavigateFunction, useNavigate} from "react-router-dom";
import AdminLayout from "./AdminLayout.tsx";
import FrontLayout from "./FrontLayout.tsx";
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import useAuth from "../auth/useAuth.ts";
import {useEffect} from "react";
import UserLayout from "./UserLayout.tsx";

export default function RoleLayout()
{
    const navigate: NavigateFunction = useNavigate();
    const {user, loading} = useAuth();

    useEffect(() =>
    {
        if (!loading && user?.role === null)
            navigate("/", {replace: true});
    }, [loading, user?.role, navigate])

    if (loading)
        return <LoadingSpinner/>
    if (user?.role === null)
        return null;
    else
    {
        switch (user?.role)
        {
            case Role.Admin:
                return <AdminLayout/>;
            case Role.User:
                return <UserLayout/>
            default:
                return <FrontLayout/>
        }
    }
}