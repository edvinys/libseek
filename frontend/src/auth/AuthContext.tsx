import {type Dispatch, type ReactNode, type SetStateAction, useEffect, useMemo, useState} from "react";
import {Roles} from "../enums/Roles.ts";
import Auth from "../API/Auth.ts";
import {AuthContext} from "./useAuth.ts";

export type AuthContextValues =
    {
        role: Roles | null | undefined,
        loading: boolean,
        refreshRole: () => Promise<void>,
        setRole: Dispatch<SetStateAction<Roles | null | undefined>>,
        logout: () => Promise<void>,
    }

export default function AuthProvider({children}: { children: ReactNode })
{
    // undefined == loading
    const [role, setRole] = useState<Roles | null | undefined>(undefined);

    useEffect((): void =>
    {
        Auth.authenticate().then((result) =>
        {
            setRole(result.ok ? result.fetchResult : null);
        });
    }, [])

    // refresh role

    async function refreshRole(): Promise<void>
    {
        Auth.authenticate().then((result) =>
        {
            setRole(result.ok ? result.fetchResult : null);
        });
    }

    // logout logic

    async function handleLogout(): Promise<void>
    {
        await Auth.logout();
        setRole(null);
    }

    // cache the role

    const value = useMemo(() =>
        ({
            role,
            setRole,
            loading: role === undefined,
            refreshRole: refreshRole,
            logout: handleLogout,
        }), [role])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

