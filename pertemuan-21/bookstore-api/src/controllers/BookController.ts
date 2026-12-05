import {Request, Response} from "express";
import connection from "../database/connection.ts";
import { ResultSetHeader } from "mysql2/promise";
import {Book} from "../types.ts";

const BookController = {
    getAll : async (request : Request, response : Response) => {
        const {title, category_id} = request.query;

        let results : Book[] = [];

        if(title && category_id){
            const query = `SELECT * FROM books WHERE title LIKE ? AND category_id = ?`;
            const [rows] = await connection.query<Book[]>(query, [`%${title}%`, category_id]);
            results = rows;
        }else if(title){
            const query = `SELECT * FROM books WHERE title LIKE ?`;
            const [rows] = await connection.query<Book[]>(query, [`%${title}%`]);
            results = rows;
        }else if(category_id){
            const query = `SELECT * FROM books WHERE category_id = ?`;
            const [rows] = await connection.query<Book[]>(query, [category_id]);
            results = rows;
        }else{
            const query = `SELECT * FROM books`;
            const [rows] = await connection.query<Book[]>(query);
            results = rows;
        }

        response.json({
            message: "Successfully get books",
            data : results
        });
    },
    create :  async(request : Request, response : Response) => {
        try{
            // 1 : Ambil data/body dari client request
            const {title, isbn, price, stock, category_id} = request.body

            // 2 : rangkai query menggunakan prepared statement
            const query = `INSERT INTO books(title, isbn, price, stock, category_id)
            VALUES(?, ?, ?, ?, ?)`

            // 3 : mereplace semua statent yang ada "?" dan langsung eksekusi query
            const [results] = await connection.execute(query, [title, isbn, price, stock, category_id]);

            console.log(results);

            // 4 : memberikan response ke client
            response.json({
                message: "Successfully create book"
            })
        }catch(error){
            response.status(500).json({
                message: "Terjadi kesalahan"
            });
        }
    },
    update: async(request : Request, response : Response) => {
        const {title, isbn, price, stock, category_id} = request.body
        const {id} = request.params;

        // Jalanin Query Select
        const queryCheck = "SELECT * FROM books WHERE id = ? LIMIT 1";
        const [result] = await connection.query<Book[]>(queryCheck, [id]);

        // Cek apakah hasilnya ada
        if(!result[0]){
            response.status(404).json({
                message: "Book is not found"
            })
        }

        const query = "UPDATE books SET title = ?, isbn = ?, price = ?, stock = ?, category_id = ? WHERE id = ?";
        const [updateResult] = await connection.query<ResultSetHeader>(query, [title, isbn, price, stock, category_id, id]);

        if(updateResult.affectedRows < 1){
            response.status(500).json({
                message: "Failed update book"
            });
        }

        response.json({
            message: "Successfully update book",
            data: {
                id,
                title,
                isbn,
                stock,
                price,
                category_id
            }
        })
    },
    delete:  async(request : Request, response : Response) => {
        const {id} = request.params;
    
        // Jalanin Query Select
        const queryCheck = "SELECT * FROM books WHERE id = ? LIMIT 1";
        const [deleteResult] = await connection.query<Book[]>(queryCheck, [id]);
    
        // Cek apakah hasilnya ada
        if(!deleteResult[0]){
            response.status(404).json({
                message: "Book is not found"
            })
        }
    
        const query = "DELETE FROM books WHERE id = ?";
        const [result] = await connection.query<ResultSetHeader>(query, [id]);
    
        if(result.affectedRows < 1){
            response.status(400).json({
                message: "Failed delete book"
            });
        };
    
        response.json({
            message: "Sucessfully delete book"
        })
    },
    get: async (request: Request, response : Response) => {
        const {id} = request.params;

        // Jalanin Query Select
        const queryCheck = "SELECT * FROM books WHERE id = ? LIMIT 1";
        const [result] = await connection.query<Book[]>(queryCheck, [id]);

        // Cek apakah hasilnya ada
        if(!result[0]){
            response.status(404).json({
                message: "Book is not found"
            })
        }

        response.json({
            message: "Successfully get data",
            data : result[0]
        })
    }
}

export default BookController;