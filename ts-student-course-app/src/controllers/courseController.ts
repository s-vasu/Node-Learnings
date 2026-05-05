import { Request, Response, NextFunction } from 'express';
import Course from '../models/course';
import Student from '../models/student';

// GET /courses
export const getCourses = (req: Request, res: Response, next: NextFunction): void => {
  Course.findAll()
    .then((courses) => {
      res.render('courses/list', {
        pageTitle: 'Courses',
        courses,
        path: '/courses',
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.status(500).render('error', {
        pageTitle: 'Error',
        message: 'Error fetching courses',
      });
    });
};

// GET /courses/add
export const getAddCourse = (req: Request, res: Response, next: NextFunction): void => {
  res.render('courses/add', {
    pageTitle: 'Add Course',
    path: '/courses/add',
    editing: false,
  });
};

// POST /courses/add
export const postAddCourse = (req: Request, res: Response, next: NextFunction): void => {
  const { courseCode, courseName, instructor, credits } = req.body as {
    courseCode: string;
    courseName: string;
    instructor: string;
    credits: number;
  };

  Course.create({ courseCode, courseName, instructor, credits: credits || 3 })
    .then(() => {
      console.log('Course created');
      res.redirect('/courses');
    })
    .catch((err: Error) => {
      console.error(err);
      res.status(500).render('error', {
        pageTitle: 'Error',
        message: 'Error creating course',
      });
    });
};

// GET /courses/:id/edit
export const getEditCourse = (req: Request, res: Response, next: NextFunction): void => {
  const courseId = req.params.id;

  Course.findByPk(courseId)
    .then((course) => {
      if (!course) return res.redirect('/courses');
      res.render('courses/edit', {
        pageTitle: 'Edit Course',
        course,
        path: '/courses/edit',
        editing: true,
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/courses');
    });
};

// POST /courses/:id/edit
export const postEditCourse = (req: Request, res: Response, next: NextFunction): void => {
  const { id, courseCode, courseName, instructor, credits } = req.body as {
    id: string;
    courseCode: string;
    courseName: string;
    instructor: string;
    credits: number;
  };

  Course.findByPk(id)
    .then((course) => {
      if (!course) return res.redirect('/courses');
      course.courseCode = courseCode;
      course.courseName = courseName;
      course.instructor = instructor;
      course.credits = credits;
      return course.save();
    })
    .then(() => {
      console.log('Course updated');
      res.redirect('/courses');
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/courses');
    });
};

// POST /courses/:id/delete
export const postDeleteCourse = (req: Request, res: Response, next: NextFunction): void => {
  const courseId = req.body.id as string;

  Course.findByPk(courseId)
    .then((course) => {
      if (!course) return res.redirect('/courses');
      return course.destroy();
    })
    .then(() => {
      console.log('Course deleted');
      res.redirect('/courses');
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/courses');
    });
};

// GET /courses/:id
export const getCourseDetail = (req: Request, res: Response, next: NextFunction): void => {
  const courseId = req.params.id;

  Course.findByPk(courseId, {
    include: [
      {
        model: Student,
        through: { attributes: [] },
      },
    ],
  })
    .then((course) => {
      if (!course) return res.redirect('/courses');
      res.render('courses/detail', {
        pageTitle: 'Course Details',
        course,
        path: '/courses',
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/courses');
    });
};

// GET /courses/:id/enroll
export const getEnrollPage = (req: Request, res: Response, next: NextFunction): void => {
  const courseId = req.params.id;

  Promise.all([Course.findByPk(courseId), Student.findAll()])
    .then(([course, students]) => {
      if (!course) return res.redirect('/courses');
      res.render('courses/enroll', {
        pageTitle: 'Enroll Students',
        course,
        students,
        path: '/courses',
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/courses');
    });
};

// POST /courses/:id/enroll
export const postEnrollStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    console.log('Full req.body:', req.body);
    
    const rawCourseId = req.body.courseId as string || req.params.id || '';
    const rawStudentId = req.body.studentId as string || '';
    
    const courseId = parseInt(rawCourseId, 10);
    const studentId = parseInt(rawStudentId, 10);
    
    console.log('Enroll attempt:', { courseId, studentId, raw: { rawCourseId, rawStudentId } });

    if (isNaN(courseId) || isNaN(studentId)) {
      console.log('Invalid ID formats');
      if (!res.headersSent) res.redirect('/courses');
      return;
    }

    const [course, student] = await Promise.all([Course.findByPk(courseId), Student.findByPk(studentId)]);
    if (!course || !student) {
      console.log('Course or Student not found:', { courseId, studentId });
      if (!res.headersSent) res.redirect('/courses');
      return;
    }

    await (course as any).addStudent(student);
    console.log('Student enrolled successfully:', { courseId, studentId });
    if (!res.headersSent) res.redirect(`/courses/${courseId}`);
  } catch (err) {
    console.error('Enrollment error:', err);
    if (!res.headersSent) res.status(500).render('error', {
      pageTitle: 'Error',
      message: 'Error enrolling student',
    });
  }
};

// POST /courses/:id/unenroll
export const postUnenrollStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    console.log('Full req.body:', req.body);
    
    const rawCourseId = req.body.courseId as string || req.params.id || '';
    const rawStudentId = req.body.studentId as string || '';
    
    const courseId = parseInt(rawCourseId, 10);
    const studentId = parseInt(rawStudentId, 10);
    
    console.log('Unenroll attempt:', { courseId, studentId, raw: { rawCourseId, rawStudentId } });

    if (isNaN(courseId) || isNaN(studentId)) {
      console.log('Invalid ID formats');
      if (!res.headersSent) res.redirect('/courses');
      return;
    }

    const [course, student] = await Promise.all([Course.findByPk(courseId), Student.findByPk(studentId)]);
    if (!course || !student) {
      console.log('Course or Student not found:', { courseId, studentId });
      if (!res.headersSent) res.redirect('/courses');
      return;
    }

    await (course as any).removeStudent(student);
    console.log('Student unenrolled successfully:', { courseId, studentId });
    if (!res.headersSent) res.redirect(`/courses/${courseId}`);
  } catch (err) {
    console.error('Unenroll error:', err);
    if (!res.headersSent) res.status(500).render('error', {
      pageTitle: 'Error',
      message: 'Error unenrolling student',
    });
  }
};
