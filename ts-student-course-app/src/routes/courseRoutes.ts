import { Router } from 'express';
import * as courseController from '../controllers/courseController';

const router = Router();

// GET /courses
router.get('/', courseController.getCourses);

// GET /courses/add
router.get('/add', courseController.getAddCourse);

// POST /courses/add
router.post('/add', courseController.postAddCourse);

// GET /courses/:id/edit
router.get('/:id/edit', courseController.getEditCourse);

// POST /courses/:id/edit
router.post('/:id/edit', courseController.postEditCourse);

// POST /courses/:id/delete
router.post('/:id/delete', courseController.postDeleteCourse);

// GET /courses/:id/enroll
router.get('/:id/enroll', courseController.getEnrollPage);

// POST /courses/:id/enroll
router.post('/:id/enroll', courseController.postEnrollStudent);

// POST /courses/:id/unenroll
router.post('/:id/unenroll', courseController.postUnenrollStudent);

// GET /courses/:id  (must be last to avoid shadowing named routes)
router.get('/:id', courseController.getCourseDetail);

export default router;
