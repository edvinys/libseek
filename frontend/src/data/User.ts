import {Role} from "../enums/Role.ts";

export default class User
{
    public email: string;
    public name: string;
    public surname: string;
    public role?: string | null;

    constructor(email: string, name: string, surname: string, role : Role | null = null)
    {
        this.email = email;
        this.name = name;
        this.surname = surname;

        if (role != null)
        {
            const roles : Role[] = Object.values(Role);
            // if the role is not appropriate
            if (!roles.includes(role))
                throw new Error("Invalid role received in the User constructor.")
        }

        this.role = role;
    }
}