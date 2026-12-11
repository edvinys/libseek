import NavBar from "../components/NavBar.tsx";
import {Outlet, useNavigate} from "react-router-dom";
import Footer from "../components/Footer.tsx";
import {Role} from "../enums/Role.ts";
import useAuth from "../auth/useAuth.ts";
import {useEffect} from "react";

export default function FrontLayout()
{
    const navigate = useNavigate();
    const {user} = useAuth();

    useEffect(() =>
    {
        if (user?.role == Role.Admin || user?.role == Role.User)
            navigate("/dashboard", {replace: true});
    })


    return (
        <>
            <NavBar/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}