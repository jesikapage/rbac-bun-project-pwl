import { type Request, type Response, type NextFunction } from 'express';
import prisma from '../config/prisma';

interface AuthRequest extends Request {
  user?: { id: number; role_id: number };
}

export const checkPermission = (requiredPermission: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const roleId = req.user?.role_id;
    
    if (!userId) return res.status(401).send('Unauthorized');

    // JIKA USER ADALAH ADMIN (ROLE_ID = 1), LANGSUNG LOLOSKAN!
    if (roleId === 1) {
      return next();
    }

    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          role: {
            include: {
              rolePermissions: {
                include: { permission: true }
              }
            }
          }
        }
      });

      if (!user || !user.role) {
        return res.status(403).send('Forbidden: User or role not found');
      }

      const permissions = user.role.rolePermissions.map(rp => rp.permission.name);

      if (permissions.includes(requiredPermission)) {
        next();
      } else {
        res.status(403).send('Forbidden: insufficient permissions');
      }
    } catch (error) {
      res.status(500).send('Internal Server Error');
    }
  };
};