import { Router } from 'express';
import contactRoutes from './contactRoutes';
import healthRoutes from './healthRoutes';
import projectRoutes from './projectRoutes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/projects', projectRoutes);
router.use('/contact', contactRoutes);

export default router;

