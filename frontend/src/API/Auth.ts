import Caller, {type Result} from "./Caller.ts";
import {Role} from "../enums/Role.ts";
import type User from "../data/User.ts";

export default class Auth
{
    private static urlForApi: string = Caller.urlForApi;
    private static baseUrl: string = "http://localhost:5173/";

    private constructor()
    {
    }

    static async authenticate(): Promise<Result<User | null>>
    {
        try
        {
            const response: Response = await fetch(
                this.urlForApi + "api/auth",
                {
                    credentials: "include",
                    method: "GET",
                }
            );

            const user: User = await response.json();

            if (response.status == 200)
                return {ok: true, fetchResult: user};
            else if (response.status == 401)
                return {ok: false, error: "Unauthorized"};
            else if (!response.ok)
                return {ok: false, error: "Error trying to fetch user."};
        }
        catch (e)
        {
            console.log("Error trying to authenticate user. " + e);
        }

        return {ok: false, error: "It is likely that the server is offline."};
    }

    static async login(email: string, password: string): Promise<Response>
    {
        console.log("Fetching backend for login...");
        try
        {
            console.log("Sent:", JSON.stringify({Email: email, Password: password}));
            let response: Response = await fetch(
                "https://localhost:7151/api/auth/login",
                {
                    method: "POST",
                    credentials: "include",
                    headers:
                        {
                            "Content-Type": "application/json",
                        },
                    body: JSON.stringify({Email: email, Password: password}),
                }
            )
            console.log("Done fetching backend for login" + response.status)

            return response;
        }
        catch (error)
        {
            console.log("Could not fetch backend for login, it is likely that the server is offline.");
        }

        return new Response(null, {status: 500})
    }

    static async logout(): Promise<void>
    {
        await fetch(
            "https://localhost:7151/api/auth/logout",
            {
                method: "POST",
                credentials: "include",
            }
        );
    }
}