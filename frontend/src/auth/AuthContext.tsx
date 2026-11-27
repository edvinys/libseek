import {type Dispatch, type ReactNode, type SetStateAction, useEffect, useMemo, useState} from "react";
import {Role} from "../enums/Role.ts";
import Auth from "../API/Auth.ts";
import {AuthContext} from "./useAuth.ts";
import type User from "../data/User.ts";
import type {Result} from "../API/Caller.ts";

export type AuthContextValues =
    {
        user: User | null | undefined,
        loading: boolean,
        refreshRole: () => Promise<void>,
        setUser: Dispatch<SetStateAction<User | null | undefined>>,
        logout: () => Promise<void>,
    }

export default function AuthProvider({children}: { children: ReactNode })
{
    // undefined == loading
    const [user, setUser] = useState<User | null | undefined>(undefined);

    useEffect((): void =>
    {
        Auth.authenticate().then((result) =>
        {
            setUser(result.ok ? result.fetchResult : null);
        });
    }, [])

    // refresh role

    async function refreshRole(): Promise<void>
    {
        const result : Result<User | null> = await Auth.authenticate();
        setUser(result.ok ? result.fetchResult : null);
    }

    // logout logic

    async function handleLogout(): Promise<void>
    {
        await Auth.logout();
        setUser(null);
    }

    // cache the role

    const value = useMemo(() =>
        ({
            user: user,
            setUser: setUser,
            loading: user === undefined,
            refreshRole: refreshRole,
            logout: handleLogout,
        }), [user])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

