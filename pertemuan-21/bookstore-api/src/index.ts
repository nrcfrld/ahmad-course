import express, {Request, Response} from "express";
import cors from "cors";
import mysql from 'mysql2/promise';

const app = express();

app.use(cors()); // Allow origin : *
app.use(express.json());


// Database Connection
const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "bookstore"
});


app.get('/', (request : Request, response : Response) => {
    response.send({
        message: "Hello from Express"
    });
})


app.get("/books", async (request : Request, response : Response) => {
    const query = "SELECT title, isbn FROM books"

    const [results] = await connection.query(query);

    response.json({
        message: "Successfully get books",
        data : results
    });
})

app.post("/books", async(request : Request, response : Response) => {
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
})


// TASK :
// 1. API Register User (POST /register)
        // Password jangan pernah simpan plain (harus bentuk hash)
// 2. API List Users (/users) (tampilan daftar user yang teregister semuanya)

// Library mysql2

app.listen(4444, () => {
    console.log('Server berjalan di port 4444');
})