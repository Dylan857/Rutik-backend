import { Module } from '@nestjs/common';
import { StudentsController } from './infrastructure/api/controllers/student.controller';
import { StudentsService } from './application/student.service';
import { StudentsRepositoryImpl } from './infrastructure/repository/student.repository.impl';
import { SchoolModule } from '../school/school.module';
import { GoogleMapModule } from 'src/shared/google-map/google-map.module';

@Module({
  imports: [SchoolModule, GoogleMapModule],
  controllers: [StudentsController],
  providers: [
    StudentsService,
    {
      provide: 'STUDENTSREPOSITORY',
      useClass: StudentsRepositoryImpl,
    },
  ],
})
export class StudentsModule {}
