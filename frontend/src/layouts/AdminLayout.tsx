import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import {type NavigateFunction, Outlet, useNavigate} from "react-router-dom";
import {SideBar} from "../components/admin/SideBar.tsx";
import {Roles} from "../enums/Roles.ts";
import useAuth from "../auth/useAuth.ts";

export default function AdminLayout()
{
    let navigate: NavigateFunction = useNavigate();
    const {role, loading} = useAuth();

    if (role != Roles.Admin)
        navigate("/", {replace: true})

    if (loading)
        return <LoadingSpinner/>
    else
        return (
            <div className="d-flex min-vh-100">
                <SideBar/>
                <main className="flex-grow-1 p-4" style={{backgroundColor: "#F8F6F0"}}>
                    <Outlet/>
                </main>
            </div>)
}