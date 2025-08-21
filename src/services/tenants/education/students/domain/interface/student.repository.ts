import { Student } from '../student.entity';
import { CreateStudentsDto } from '../../infrastructure/api/dto/create-student.dto';
import { UpdateStudentsDto } from '../../infrastructure/api/dto/update-student.dto';

export interface IStudentsRepository {
    findAll(): Promise<Student[]>;
    findById(id: string): Promise<Student | null>;
    create(students: CreateStudentsDto): Promise<void>;
    update(id: string, students: UpdateStudentsDto): Promise<void>;
    delete(id: string): Promise<void>;
}