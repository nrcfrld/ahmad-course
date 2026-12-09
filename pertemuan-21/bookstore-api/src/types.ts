import { RowDataPacket } from "mysql2";

export interface User extends RowDataPacket {
    readonly id: number;
    name: string;
    password: string;
    email: string;
}

export interface Book extends RowDataPacket {
    readonly id: number;
    title: string;
    isbn: string;
    price: number;
    stock: number;
    category_id: number;
}
export interface Category extends RowDataPacket {
    readonly id : number;
    name : string;
}