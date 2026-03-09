import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { Vehicle } from '../../../vehicle/domain/vehicle.entity';
import { DriverSchool } from './driver-school.entity';
import { Route } from '../../../route/domain/route.entity';

@Entity('drivers')
export class Driver {
  @PrimaryColumn('uuid')
  userId: string;

  @Column({ name: 'license_category', length: '3', nullable: false })
  licenseCategory: string;

  @Column({ name: 'license_expiration', type: 'date', nullable: false })
  licenseExpiration: Date;

  @Column({ name: 'image_url', nullable: true })
  imageUrl: string;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.drivers)
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;

  @Column({ name: 'is_active', nullable: false, default: true })
  isActive: boolean;

  @Column({ default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
  createdAt: Date;

  @Column({
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
    name: 'updated_at',
  })
  updatedAt: Date;

  @OneToMany(() => DriverSchool, (driverSchool) => driverSchool.driver)
  driverSchools: DriverSchool[];

  @OneToMany(() => Route, (route) => route.driver)
  routes: Route[];
}
