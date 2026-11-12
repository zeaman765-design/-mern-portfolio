import { Router } from 'express';
import { getProjectBySlug, getProjects } from '../controllers/projectController';
import { validateRequest } from '../middleware/validateRequest';
import { projectSlugParamsSchema } from '../schemas/projectSchema';

const router = Router();

router.get('/', getProjects);
router.get('/:slug', validateRequest(projectSlugParamsSchema, 'params'), getProjectBySlug);

export default router;

