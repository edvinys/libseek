import Caller, {type Result} from "./Caller.ts";
import {useNavigate} from "react-router-dom";
import {Roles} from "../enums/Roles.ts";

export default class Auth
{
    private static urlForApi: string = Caller.urlForApi;
    private static baseUrl: string = "http://localhost:5173/";

    private constructor()
    {
    }

    static async authenticate(): Promise<Result<Roles | null>>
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

            const responseText: string = await response.text();
            let fetchResult : Roles | null = null;
            let errorMessage : string = "";

            switch (responseText)
            {
                case Roles.Admin:
                    fetchResult = Roles.Admin;
                    break;
                case Roles.User:
                    fetchResult = Roles.User;
                    break;
                default:
                    errorMessage = "Unrecognized role.";
            }

            if (errorMessage != "")
                return {ok: false, error: errorMessage};

            if (response.status == 200)
                return {ok: true, fetchResult: fetchResult};

            else if (response.status == 401)
                return {ok: false, error: "Unauthorized"};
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
        const isBaseUrl: boolean = document.baseURI == this.baseUrl;

        if (isBaseUrl)
            window.location.reload();
        else
            window.location.replace("");
    }
}