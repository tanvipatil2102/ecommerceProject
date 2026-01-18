export interface Ilogin {
    userRole : "admin" | "buyer" | "super-admin";
    email : string;
    password : string;
}

export interface IsignUp{
    email : string;
    password : string;
}