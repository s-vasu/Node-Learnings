import { Router } from 'express';
import * as userCtrl from '../controllers/userController';

const router = Router();

router.get('/', userCtrl.index);
router.get('/new', userCtrl.newUser);
router.get('/:id', userCtrl.show);
router.get('/:id/edit', userCtrl.edit);

router.post('/', userCtrl.create);
router.post('/:id', userCtrl.update); // Using POST for update (simple form)
router.post('/:id/delete', userCtrl.destroy); // POST for delete

export default router;

