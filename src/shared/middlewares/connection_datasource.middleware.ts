import {
  Injectable,
  NestMiddleware,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { School } from 'src/services/tenants/education/school/domain/school.entity';
import { Student } from 'src/services/tenants/education/students/domain/student.entity';
import { DriverSchool } from 'src/services/tenants/transport/driver/domain/entities/driver-school.entity';
import { Driver } from 'src/services/tenants/transport/driver/domain/entities/driver.entity';
import { Route } from 'src/services/tenants/transport/route/domain/route.entity';
import { RouteStop } from 'src/services/tenants/transport/route_stop/domain/route_stop.entity';
import { Vehicle } from 'src/services/tenants/transport/vehicle/domain/vehicle.entity';
import { VehicleType } from 'src/services/tenants/transport/vehicle_type/domain/vehicle_type.entity';
import { DataSource } from 'typeorm';

@Injectable()
export class ConnectionDatasourceMiddleware implements NestMiddleware {
  private connections = new Map<string, DataSource>();

  async use(req: Request, res: Response, next: NextFunction) {
    const config = req['connectionData'];

    if (!config || !config.dbName) return next();

    const key = `${config.dbHost}_${config.dbName}`;

    if (this.connections.has(key)) {
      req['tenantConnection'] = this.connections.get(key);
      return next();
    }

    const dataSource = new DataSource({
      type: 'postgres',
      host: config.dbHost,
      port: config.dbPort,
      username: config.dbUser,
      password: config.dbPass,
      database: config.dbName,
      entities: [Student, VehicleType, Vehicle, Driver, School, DriverSchool, Route, RouteStop],
      synchronize: true,
    });

    try {
      await dataSource.initialize();
      this.connections.set(key, dataSource);
      req['tenantConnection'] = dataSource;
      return next();
    } catch (error) {
      console.error('Error de conexión:', error);
      return next(
        new HttpException(
          'Failed to connect to client database',
          HttpStatus.INTERNAL_SERVER_ERROR,
        ),
      );
    }
  }
}
