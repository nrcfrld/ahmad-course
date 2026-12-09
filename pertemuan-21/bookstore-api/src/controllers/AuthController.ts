import { Request, Response } from "express";
import * as z from "zod";
import connection from "../database/connection.ts";
import argon2 from "argon2";
import { ResultSetHeader } from "mysql2";
import {User} from '../types.ts'
import jwt from "jsonwebtoken";

const userSchema = z.object({
    email : z.email(),
    name: z.string(),
    password: z.string().min(8)
});

const loginSchema = z.object({
    email : z.email(),
    password: z.string()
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
    login: async (req: Request, res: Response) => {
        try{
            const data = loginSchema.parse(req.body);

            // 1. Check is email exist
            const queryCheck = "SELECT * FROM users WHERE email = ? LIMIT 1";
            const [checkResult] = await connection.query<User[]>(queryCheck, [data.email]);

            const user = checkResult[0];

            // 2. Check apakah ada ?
            if(!user){
                res.status(401).json({
                    message: "Email atau password salah"
                });
            }

            // 3. Check apakah passwordnya sama atau betul
            if(!(await argon2.verify(user.password, data.password))){
                res.status(401).json({
                    message: "Email atau password salah"
                });
            }

            const token = jwt.sign({
                email: user.email
            }, "SECRETKEYRAHASIABANGETNIH");

            res.json({
                message : "Login berhasil",
                data : {
                    token
                }
            });
        }catch(error){
            if(error instanceof z.ZodError){
                res.status(422).json({
                    message: "Periksa data yang anda kirim",
                    data : error.issues
                })
            }

            res.status(500).json({
                message: "Terjadi kesalahan"
            })
        }
    }
}

export default AuthController;