import NavBar from "../components/NavBar.tsx";
import {Outlet, useNavigate} from "react-router-dom";
import Footer from "../components/Footer.tsx";
import {Role} from "../enums/Role.ts";
import useAuth from "../auth/useAuth.ts";

export default function FrontLayout()
{
    const navigate = useNavigate();
    const {user} = useAuth();

    if (user?.role == Role.Admin)
        navigate("/dashboard", {replace: true});

    return (
        <>
            <NavBar
                style={{
                    background: "rgba(248, 246, 240, 0.6)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    borderBottom: "1px solid rgba(230, 233, 242, 1)",
                }}
            />
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}