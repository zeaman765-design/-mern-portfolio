import { Router } from 'express';
import { submitContactMessage } from '../controllers/contactController';
import { contactLimiter } from '../middleware/rateLimiter';
import { validateRequest } from '../middleware/validateRequest';
import { contactBodySchema } from '../schemas/contactSchema';

const router = Router();

router.post('/', contactLimiter, validateRequest(contactBodySchema, 'body'), submitContactMessage);

export default router;

