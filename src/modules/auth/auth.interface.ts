import { Role } from "../../types/roletype";


export interface IUser{
    id:number;
    name: string;
    email:string;
    password:string;
    role: Role;
}