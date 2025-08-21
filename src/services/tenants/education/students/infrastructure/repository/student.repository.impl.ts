import { Injectable } from '@nestjs/common';
import { IStudentsRepository } from '../../domain/interface/student.repository';
import { Student } from '../../domain/student.entity';
import { CreateStudentsDto } from '../api/dto/create-student.dto';
import { UpdateStudentsDto } from '../api/dto/update-student.dto';
import { TenantContext } from 'src/shared/tenants/tenant-context';

@Injectable()
export class StudentsRepositoryImpl implements IStudentsRepository {
  async findAll(): Promise<Student[]> {
    const repo = TenantContext.getDataSource().getRepository(Student);
    return await repo.find({
      where: { isActive: true },
    });
  }

  async findById(id: string): Promise<Student | null> {
    const repo = TenantContext.getDataSource().getRepository(Student);
    return await repo.findOne({
      where: { id, isActive: true },
    });
  }

  async create(student: CreateStudentsDto): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Student);
    const newSchool = await repo.create({
      ...student,
      school: { id: student.schoolId },
    });
    await repo.save(newSchool);
  }

  async update(id: string, student: UpdateStudentsDto): Promise<void> {}

  async delete(id: string): Promise<void> {}
}
