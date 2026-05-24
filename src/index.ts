import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes';       // <-- Pastikan ini ada
import permissionRoutes from './routers/permissionRoutes'; // <-- Pastikan ini ada

dotenv.config({ path: './.env' });

const app = express();
const PORT = process.env.PORT || 3000;

// Atur template engine EJS secara absolut
app.set('view engine', 'ejs');
app.set('views', path.resolve(__dirname, 'views'));

// Middleware untuk membaca data dari form HTML (PENTING!)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// SIMULASI USER LOGIN (Sesuai Halaman 8 Modul)
app.use((req: any, res, next) => {
  // Kita set sebagai Admin (id: 1, role_id: 1) agar bisa menembus semua checkPermission
  req.user = { id: 1, role_id: 1 };
  next();
});

// DAFTARKAN SEMUA ROUTE KE EXPRESS
app.use('/users', userRoutes);
app.use('/roles', roleRoutes);             // <-- Jalur untuk /roles
app.use('/permissions', permissionRoutes); // <-- Jalur untuk /permissions

// Jika buka halaman utama, langsung oper ke /users
app.get('/', (req, res) => {
  res.redirect('/users');
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan mulus di http://localhost:${PORT}`);
});