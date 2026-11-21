import NavBar from "../components/NavBar.tsx";
import {Outlet, useNavigate} from "react-router-dom";
import {useEffect} from "react";
import {type Result} from "../API/Caller.ts";
import Footer from "../components/Footer.tsx";
import Auth from "../API/Auth.ts";
import {Roles} from "../enums/Roles.ts";

export default function FrontLayout()
{
    const navigate = useNavigate();

    useEffect((): void =>
    {
        async function isAuthenticated(): Promise<void>
        {
            let response: Result<Roles | null> = await Auth.authenticate();
            if (response.ok && response.fetchResult == Roles.Admin)
                navigate("/dashboard", {replace: true})
        }

        void isAuthenticated()
    }, []);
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