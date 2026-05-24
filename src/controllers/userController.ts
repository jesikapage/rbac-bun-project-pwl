import { type Request, type Response } from 'express';
import prisma from '../config/prisma';

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      include: { role: true }
    });
    const roles = await prisma.role.findMany();

    // SESUAIKAN DENGAN HALAMAN 5 MODUL:
    res.render('layouts/main', {
      title: 'User Management',
      body: '../users/list', // Mengarahkan isi body ke file src/views/users/list.ejs
      users,
      roles, // Kita ikut sertakan master roles untuk dropdown input tambah user
      userRole: req.user ? (req as any).user.role_id : null
    });
  } catch (error) {
    res.status(500).send('Error mengambil data user');
  }
};

// Fungsi storeUser dan removeUser di bawahnya biarkan tetap sama...
export const storeUser = async (req: Request, res: Response) => {
  try {
    const { username, password, roleId } = req.body;
    await prisma.user.create({
      data: {
        username,
        password,
        roleId: parseInt(roleId)
      }
    });
    res.redirect('/users');
  } catch (error) {
    res.status(500).send('Error menyimpan user baru');
  }
};

export const removeUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: parseInt(id) }
    });
    res.redirect('/users');
  } catch (error) {
    res.status(500).send('Error menghapus user');
  }
};