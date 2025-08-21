import { Module } from '@nestjs/common';
import { VehicleTypeModule } from './vehicle_type/vehicle_type.module';
import { VehicleModule } from './vehicle/vehicle.module';
import { DriverModule } from './driver/driver.module';
import { RouteModule } from './route/route.module';
import { RouteStopModule } from './route_stop/route_stop.module';

@Module({
  imports: [
    VehicleTypeModule,
    VehicleModule,
    DriverModule,
    RouteModule,
    RouteStopModule,
  ],
  exports: [
    VehicleTypeModule,
    VehicleModule,
    DriverModule,
    RouteModule,
    RouteStopModule,
  ],
})
export class TransportModule {}
