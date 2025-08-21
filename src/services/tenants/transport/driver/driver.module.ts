import { Module } from '@nestjs/common';
import { UserModule } from 'src/services/core/user/user.module';
import { DriverController } from './infrastructure/api/controllers/driver.controller';
import { DriverService } from './application/driver.service';
import { DriverRepositoryImpl } from './infrastructure/repository/driver.repository.impl';
import { SchoolModule } from '../../education/school/school.module';

@Module({
  imports: [UserModule, SchoolModule],
  controllers: [DriverController],
  providers: [
    DriverService,
    {
      provide: 'DRIVERREPOSITORY',
      useClass: DriverRepositoryImpl,
    },
  ],
  exports: [DriverService],
})
export class DriverModule {}
