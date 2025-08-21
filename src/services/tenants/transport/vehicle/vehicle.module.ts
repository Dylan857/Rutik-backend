import { Module } from '@nestjs/common';
import { VehicleTypeModule } from '../vehicle_type/vehicle_type.module';
import { VehicleController } from './infrastructure/api/controllers/vehicle.controller';
import { VehicleService } from './application/vehicle.service';
import { VehicleRepositoryImpl } from './infrastructure/repository/vehicle.repository.impl';

@Module({
  imports: [VehicleTypeModule],
  controllers: [VehicleController],
  providers: [
    VehicleService,
    {
      provide: 'VEHICLEREPOSITORY',
      useClass: VehicleRepositoryImpl,
    },
  ],
  exports: [VehicleService],
})
export class VehicleModule {}
