import {Request, Response} from "express"
import connection from "../database/connection.ts";
import { Category } from "../types.ts";

const CategoryController = {
    getAll : async (req: Request, res: Response) => {

        const { name } = req.query;

        let results : Category[] = [];

        if(name){
            const query = `SELECT * FROM categories WHERE name LIKE ?`;
            const [rows] = await connection.query<Category[]>(query, [`%${name}%`]);
            results = rows;
        }else{
            const query = `SELECT * FROM categories`;
            const [rows] = await connection.query<Category[]>(query);
            results = rows;
        }

        res.json({
            message: "Successfully get categories",
            data : results
        });
    },
    get : () => {

    },
    create : () => {

    },
    update : () => {

    },
    delete: () => {

    }
}

export default CategoryController;