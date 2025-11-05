import { Student, StudentDocument } from './student.Schema';
import { Model } from 'mongoose';
export declare class StudentService {
    private studentModel;
    constructor(studentModel: Model<StudentDocument>);
    createStudent(data: Partial<Student>): Promise<Student>;
    getAllStudents(): Promise<Student[]>;
    getStudentById(id: string): Promise<Student | null>;
    updateStudent(id: string, data: Partial<Student>): Promise<Student | null>;
    patchStudent(id: string, data: Partial<Student>): Promise<Student | null>;
    deleteStudent(id: string): Promise<Student | null>;
}
