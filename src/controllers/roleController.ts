import { type Request, type Response } from 'express';
import prisma from '../config/prisma';

// Menampilkan semua role
export const listRoles = async (req: Request, res: Response) => {
  try {
    const roles = await prisma.role.findMany({
      include: {
        rolePermissions: {
          include: { permission: true }
        }
      }
    });
    const permissions = await prisma.permission.findMany();

    res.render('layouts/main', {
      title: 'Role Management',
      body: '../roles/list',
      roles,
      permissions,
      userRole: req.user ? (req as any).user.role_id : null
    });
  } catch (error) {
    res.status(500).send('Error mengambil data role');
  }
};

// Mengaitkan Permission ke dalam Role (Assign Permission)
export const attachPermission = async (req: Request, res: Response) => {
  try {
    const { roleId, permissionId } = req.body;

    await prisma.rolePermission.create({
      data: {
        roleId: parseInt(roleId),
        permissionId: parseInt(permissionId)
      }
    });

    res.redirect('/roles');
  } catch (error) {
    res.status(500).send('Error mengaitkan permission ke role (mungkin sudah ada)');
  }
};