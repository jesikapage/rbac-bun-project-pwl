import { type Request, type Response } from 'express';
import prisma from '../config/prisma';

export const listPermissions = async (req: Request, res: Response) => {
  try {
    const permissions = await prisma.permission.findMany();

    res.render('layouts/main', {
      title: 'Permission Management',
      body: '../permissions/list', 
      permissions,
      userRole: req.user ? (req as any).user.role_id : null
    });
  } catch (error) {
    res.status(500).send('Error mengambil data permission');
  }
};