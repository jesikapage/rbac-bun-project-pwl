import { Router } from 'express';
import { listRoles, attachPermission } from '../controllers/roleController';
import { checkPermission } from '../middleware/rbacMiddleware';

const router = Router();

// Ketika diakses ke /roles, ini yang dijalankan
router.get('/', checkPermission('role:view'), listRoles);
router.post('/assign', checkPermission('user:edit'), attachPermission);

export default router;