import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes'; // <-- Tambahkan ini
import permissionRoutes from './routers/permissionRoutes'; // <-- Tambahkan ini

dotenv.config({ path: './.env' });

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

// SIMULASI AKUN AUTH LOGIN (Halaman 8 Modul)
app.use((req: any, res, next) => {
  // role_id: 1 adalah Admin (bisa buka /users, /roles, /permissions)
  // Coba ganti ke role_id: 3 (Viewer), lalu buka menu /roles, pasti akan muncul tulisan "Forbidden"
  req.user = { id: 1, role_id: 1 };
  next();
});

// Daftarkan semua grup routing dari modul
app.use('/users', userRoutes);
app.use('/roles', roleRoutes); // <-- Tambahkan ini
app.use('/permissions', permissionRoutes); // <-- Tambahkan ini

app.get('/', (req, res) => {
  res.redirect('/users');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});