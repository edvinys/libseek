import {createContext, useContext} from "react";
import type {AuthContextValues} from "./AuthContext.tsx";

export const AuthContext = createContext<AuthContextValues | null>(null)

export default function useAuth()
{
    const context = useContext(AuthContext);
    if (!context)
        throw new Error('useAuth must be used inside <AuthProvider>');
    return context;
}