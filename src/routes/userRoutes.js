import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { updateAvatar } from '../controllers/userController.js';
import { uploud } from '../middleware/multer.js';

const router = new Router();
router.patch(
  '/users/me/avatar',
  authenticate,
  uploud.single('photo'),
  updateAvatar,
);
export default router;
