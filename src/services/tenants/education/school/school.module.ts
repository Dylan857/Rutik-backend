import { Module } from '@nestjs/common';
import { SchoolController } from './infrastructure/api/controllers/school.controller';
import { SchoolService } from './application/school.service';
import { SchoolRepositoryImpl } from './infrastructure/repository/school.repository.impl';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [SchoolController],
  providers: [
    SchoolService,
    {
      provide: 'SCHOOLREPOSITORY',
      useClass: SchoolRepositoryImpl,
    },
  ],
  exports: [SchoolService],
})
export class SchoolModule {}
