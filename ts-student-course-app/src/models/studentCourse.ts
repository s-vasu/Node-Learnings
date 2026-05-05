import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../util/database';

interface StudentCourseAttributes {
  id: number;
  enrollmentDate?: Date;
}

interface StudentCourseCreationAttributes
  extends Optional<StudentCourseAttributes, 'id'> {}

class StudentCourse
  extends Model<StudentCourseAttributes, StudentCourseCreationAttributes>
  implements StudentCourseAttributes
{
  public id!: number;
  public enrollmentDate!: Date;
}

StudentCourse.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    enrollmentDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'studentCourse',
    timestamps: false,
  }
);

export default StudentCourse;
