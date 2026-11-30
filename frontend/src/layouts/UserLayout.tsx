import {Outlet, useNavigate} from "react-router-dom";
import useAuth from "../auth/useAuth.ts";
import {Role} from "../enums/Role.ts";
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import {SideBar} from "../components/admin/SideBar.tsx";
import NavBar from "../components/NavBar.tsx";

export default function UserLayout()
{
    const navigate = useNavigate();
    const {user, loading} = useAuth();

    if (user?.role != Role.User)
        navigate("/", {replace: true});

    if (loading)
        return <LoadingSpinner />
    else
    {
        return(<div>
            <NavBar/>
            <main>
                <Outlet/>
            </main>
        </div>)
    }

}