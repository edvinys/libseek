import {Roles} from "../enums/Roles.ts";
import {type NavigateFunction, useNavigate} from "react-router-dom";
import AdminLayout from "./AdminLayout.tsx";
import FrontLayout from "./FrontLayout.tsx";
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import useAuth from "../auth/useAuth.ts";
import {useEffect} from "react";

export default function RoleLayout()
{
    const navigate: NavigateFunction = useNavigate();
    const {role, loading} = useAuth();

    useEffect(() =>
    {
        if (!loading && role === null)
            navigate("/", {replace: true});
    }, [loading, role, navigate])

    if (loading)
        return <LoadingSpinner/>
    if (role === null)
        return null;
    else
    {
        switch (role)
        {
            case Roles.Admin:
                return <AdminLayout/>;
            case Roles.User:
                return <FrontLayout/>
            default:
                return <FrontLayout/>
        }
    }
}