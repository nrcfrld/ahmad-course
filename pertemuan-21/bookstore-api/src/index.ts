import express, {Request, Response} from "express";
import cors from "cors";
import BookRoutes from './routes/BookRoutes.ts';
import CategoryRoutes from './routes/CategoryRoutes.ts';
import AuthRoutes from './routes/AuthRoutes.ts';

const app = express();

app.use(cors()); // Allow origin : *
app.use(express.json());

app.get('/', (request : Request, response : Response) => {
    response.send("OK");
})

app.use('/auth', AuthRoutes);
app.use('/books',BookRoutes);
app.use('/categories', CategoryRoutes);


// Modul User management (CRUD User)

// Modul Auth (Login, Register, Forgot Password)



// 1 frontend dan 1 backend
// localhost:5500 dan localhost:4444

// localhost:5500/api => localhost:4444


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