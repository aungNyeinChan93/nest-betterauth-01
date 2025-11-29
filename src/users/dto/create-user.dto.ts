/* eslint-disable prettier/prettier */
import { CreateUser } from "../types/users.types";



export class CreateUserDto implements CreateUser {
    name: string;
    email: string;
    password: string;
    id?: string | undefined;
    role?: "guest" | "user" | "admin" | undefined;
    timestamp?: Date | undefined;
}


