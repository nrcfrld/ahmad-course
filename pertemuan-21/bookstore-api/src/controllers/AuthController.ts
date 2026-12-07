import { Request, Response } from "express";
import * as z from "zod";
import connection from "../database/connection.ts";
import argon2 from "argon2";
import { ResultSetHeader } from "mysql2";

const userSchema = z.object({
    email : z.email(),
    name: z.string(),
    password: z.string().min(8)
});

const AuthController = {
    register : async (req: Request, res: Response) => {
        try{
            const data = userSchema.parse(req.body);

            const query = `INSERT INTO users(name, email, password)
            VALUES(?, ?, ?)`;

            const hashedPassword = await argon2.hash(data.password);

            // 3 : mereplace semua statent yang ada "?" dan langsung eksekusi query
            const [results] = await connection.execute<ResultSetHeader>(query, [data.name, data.email, hashedPassword]);

            if(results.affectedRows < 1){
                throw Error("Terjadi kesalahan")
            }

            res.status(201).json({
                message: "Successsfully register new user"
            })
        }catch(error){
            if(error instanceof z.ZodError){
                res.status(422).json({
                    message: "Check your payload",
                    data : error.issues
                });
            }

            res.status(500).json({
                message: "Terjadi kesalahan"
            })
        }
    },
}

export default AuthController;