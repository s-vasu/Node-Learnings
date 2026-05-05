import path from 'path';
import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
// const swaggerUi: any = require('swagger-ui-express');
import * as fs from 'fs';
// const YAML: any = require('yaml');

import sequelize from './util/database';
import Student from './models/student';
import Course from './models/course';
import StudentCourse from './models/studentCourse';

import studentRoutes from './routes/studentRoutes';
import courseRoutes from './routes/courseRoutes';

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Routes
app.get('/', async (req: Request, res: Response) => {
  try {
    const [totalStudents, totalCourses, totalEnrollments] = await Promise.all([
      Student.count(),
      Course.count(),
      StudentCourse.count()
    ]);
    res.render('index', {
      pageTitle: 'Dashboard',
      totalStudents,
      totalCourses,
      totalEnrollments,
      path: '/',
    });
  } catch (err) {
    console.error(err);
    res.render('index', {
      pageTitle: 'Dashboard',
      totalStudents: 0,
      totalCourses: 0,
      totalEnrollments: 0,
      path: '/',
    });
  }
});

app.use('/students', studentRoutes);
app.use('/courses', courseRoutes);

// const swaggerDoc = YAML.parse(fs.readFileSync('./swagger.yaml', 'utf8'));
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));


// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).render('404', {
    pageTitle: 'Page Not Found',
    path: req.url,
  });
});

// Define associations
Student.belongsToMany(Course, { through: StudentCourse });
Course.belongsToMany(Student, { through: StudentCourse });

// Sync DB and start server
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log('Database synced successfully');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error('Error syncing database:', err);
  });
