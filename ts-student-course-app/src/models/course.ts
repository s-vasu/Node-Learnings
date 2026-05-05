import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../util/database';

interface CourseAttributes {
  id: number;
  courseCode: string;
  courseName: string;
  instructor: string;
  credits: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CourseCreationAttributes extends Optional<CourseAttributes, 'id'> {}

class Course
  extends Model<CourseAttributes, CourseCreationAttributes>
  implements CourseAttributes
{
  public id!: number;
  public courseCode!: string;
  public courseName!: string;
  public instructor!: string;
  public credits!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Association placeholder
  public students?: any[];
}

Course.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    courseCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    courseName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    instructor: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    credits: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 3,
    },
  },
  {
    sequelize,
    modelName: 'course',
    timestamps: true,
  }
);

export default Course;
