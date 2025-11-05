import { StudentService } from './student.service';
import { Student } from './student.Schema';
export declare class StudentController {
    private readonly studentService;
    constructor(studentService: StudentService);
    addStudent(data: Partial<Student>): Promise<Student>;
    getStudents(): Promise<Student[]>;
    getStudent(id: string): Promise<Student | null>;
    updateStudent(id: string, data: Partial<Student>): Promise<Student | null>;
    patchStudent(id: string, data: Partial<Student>): Promise<Student | null>;
    deleteStudent(id: string): Promise<Student | null>;
}
