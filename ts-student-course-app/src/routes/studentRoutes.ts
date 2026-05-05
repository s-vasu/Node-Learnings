import { Router } from 'express';
import * as studentController from '../controllers/studentController';

const router = Router();

// GET /students
router.get('/', studentController.getStudents);

// GET /students/add
router.get('/add', studentController.getAddStudent);

// POST /students/add
router.post('/add', studentController.postAddStudent);

// GET /students/:id/edit
router.get('/:id/edit', studentController.getEditStudent);

// POST /students/:id/edit
router.post('/:id/edit', studentController.postEditStudent);

// POST /students/:id/delete
router.post('/:id/delete', studentController.postDeleteStudent);

// GET /students/:id
router.get('/:id', studentController.getStudentDetail);

export default router;
