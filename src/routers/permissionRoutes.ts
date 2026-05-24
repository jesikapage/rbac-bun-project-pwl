import { Router } from 'express';
import { listPermissions } from '../controllers/permissionController';
import { checkPermission } from '../middleware/rbacMiddleware';

const router = Router();

// Hanya yang punya akses 'role:view' atau custom permission yang bisa melihat menu ini
router.get('/', checkPermission('role:view'), listPermissions);

export default router;