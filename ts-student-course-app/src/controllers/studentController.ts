import { Request, Response, NextFunction } from 'express';
import Student from '../models/student';
import Course from '../models/course';

// GET /students
export const getStudents = (req: Request, res: Response, next: NextFunction): void => {
  Student.findAll()
    .then((students) => {
      res.render('students/list', {
        pageTitle: 'Students',
        students,
        path: '/students',
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.status(500).render('error', {
        pageTitle: 'Error',
        message: 'Error fetching students',
      });
    });
};

// GET /students/add
export const getAddStudent = (req: Request, res: Response, next: NextFunction): void => {
  res.render('students/add', {
    pageTitle: 'Add Student',
    path: '/students/add',
    editing: false,
  });
};

// POST /students/add
export const postAddStudent = (req: Request, res: Response, next: NextFunction): void => {
  const { firstName, lastName, email } = req.body as {
    firstName: string;
    lastName: string;
    email: string;
  };

  Student.create({ firstName, lastName, email })
    .then(() => {
      console.log('Student created');
      res.redirect('/students');
    })
    .catch((err: Error) => {
      console.error(err);
      res.status(500).render('error', {
        pageTitle: 'Error',
        message: 'Error creating student',
      });
    });
};

// GET /students/:id/edit
export const getEditStudent = (req: Request, res: Response, next: NextFunction): void => {
  const studentId = req.params.id;

  Student.findByPk(studentId)
    .then((student) => {
      if (!student) return res.redirect('/students');
      res.render('students/edit', {
        pageTitle: 'Edit Student',
        student,
        path: '/students/edit',
        editing: true,
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/students');
    });
};

// POST /students/:id/edit
export const postEditStudent = (req: Request, res: Response, next: NextFunction): void => {
  const { id, firstName, lastName, email } = req.body as {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };

  Student.findByPk(id)
    .then((student) => {
      if (!student) return res.redirect('/students');
      student.firstName = firstName;
      student.lastName = lastName;
      student.email = email;
      return student.save();
    })
    .then(() => {
      console.log('Student updated');
      res.redirect('/students');
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/students');
    });
};

// POST /students/:id/delete
export const postDeleteStudent = (req: Request, res: Response, next: NextFunction): void => {
  const studentId = req.body.id as string;

  Student.findByPk(studentId)
    .then((student) => {
      if (!student) return res.redirect('/students');
      return student.destroy();
    })
    .then(() => {
      console.log('Student deleted');
      res.redirect('/students');
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/students');
    });
};

// GET /students/:id
export const getStudentDetail = (req: Request, res: Response, next: NextFunction): void => {
  const studentId = req.params.id;

  Student.findByPk(studentId, {
    include: [
      {
        model: Course,
        through: { attributes: [] },
      },
    ],
  })
    .then((student) => {
      if (!student) return res.redirect('/students');
      res.render('students/detail', {
        pageTitle: 'Student Details',
        student,
        path: '/students',
      });
    })
    .catch((err: Error) => {
      console.error(err);
      res.redirect('/students');
    });
};
