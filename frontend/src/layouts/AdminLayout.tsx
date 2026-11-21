import {useEffect, useState} from "react";
import Caller, {type Result} from "../API/Caller.ts"
import {LoadingSpinner} from "../components/LoadingSpinner.tsx";
import {type NavigateFunction, Outlet, useNavigate} from "react-router-dom";
import {SideBar} from "../components/admin/SideBar.tsx";
import Auth from "../API/Auth.ts";
import {Roles} from "../enums/Roles.ts";

export default function AdminLayout()
{
    const [isLoading, setIsLoading] = useState<boolean>(true);
    let navigate: NavigateFunction = useNavigate();

    useEffect((): void =>
    {
        async function isAuthenticated(): Promise<void>
        {
            let response: Result<Roles | null> = await Auth.authenticate();
            if (!response.ok || response.fetchResult != Roles.Admin)
                navigate("/", {replace: true})

            setTimeout(() =>
            {
                setIsLoading(!response.ok);
            }, 500);
        }

        void isAuthenticated()
    }, []);
    if (isLoading)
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