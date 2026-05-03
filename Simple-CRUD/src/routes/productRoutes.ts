import { Router } from 'express';
import * as productCtrl from '../controllers/productController';

const router = Router();

router.get('/', productCtrl.index);
router.get('/new', productCtrl.newProduct);
router.get('/:id', productCtrl.show);
router.get('/:id/edit', productCtrl.edit);

router.post('/', productCtrl.create);
router.post('/:id', productCtrl.update); // POST for update
router.post('/:id/delete', productCtrl.destroy); // POST for delete

export default router;

