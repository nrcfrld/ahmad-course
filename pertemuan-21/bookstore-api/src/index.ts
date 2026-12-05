import express, {Request, Response} from "express";
import cors from "cors";
import mysql, { ResultSetHeader } from 'mysql2/promise';
import { Book } from "./types.ts";
import BookController from "./controllers/BookController.ts";

const app = express();

app.use(cors()); // Allow origin : *
app.use(express.json());

app.get('/', (request : Request, response : Response) => {
    response.send({
        message: "Hello from Express"
    });
})


app.get("/books", BookController.getAll);
app.post("/books", BookController.create)
app.put('/books/:id', BookController.update)
app.delete('/books/:id',BookController.delete)
app.get('/books/:id', BookController.get)


// TASK :
// 1. API Register User (POST /register)
        // Password jangan pernah simpan plain (harus bentuk hash)
// 2. API List Users (/users) (tampilan daftar user yang teregister semuanya)
// 3. API Create User
// 4. API Update User (PUT)
// 5. API Delete User
// 6. API Update Password User (PATCH) // Kalau mau update password, harus masukin password sebelumnya, dan password konfirmasi baru

// password lama
// password baru
// password confirmation
// password === password confirmation
// password lama akan diupdate jadi password baru

// Library mysql2

app.listen(4444, () => {
    console.log('Server berjalan di port 4444');
})