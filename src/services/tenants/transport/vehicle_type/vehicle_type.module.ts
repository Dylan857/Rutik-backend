import { Module } from '@nestjs/common';
import { VehicleTypeController } from './infrastructure/api/controllers/vehicle_type.controller';
import { VehicleTypeService } from './application/vehicle_type.service';
import { VehicleTypeRepositoryImpl } from './infrastructure/repository/vehicle_type.repository.impl';

@Module({
  controllers: [VehicleTypeController],
  providers: [
    VehicleTypeService,
    {
      provide: 'VEHICLETYPEREPOSITORY',
      useClass: VehicleTypeRepositoryImpl,
    },
  ],
  exports: [VehicleTypeService],
})
export class VehicleTypeModule {}
