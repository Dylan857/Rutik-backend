import { Module } from '@nestjs/common';
import { StudentsModule } from './students/student.module';
import { SchoolModule } from './school/school.module';

@Module({
  imports: [StudentsModule, SchoolModule],
  exports: [StudentsModule, SchoolModule],
})
export class EducationModule {}
