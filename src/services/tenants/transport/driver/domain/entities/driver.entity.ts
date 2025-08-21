import { Column, Entity, ManyToOne, OneToMany, PrimaryColumn } from 'typeorm';
import { Vehicle } from '../../../vehicle/domain/vehicle.entity';
import { DriverSchool } from './driver-school.entity';
import { Route } from '../../../route/domain/route.entity';

@Entity('drivers')
export class Driver {
  @PrimaryColumn('uuid')
  userId: string;

  @Column({ length: 12, nullable: false })
  phone: string;

  @Column()
  email: string;

  @Column({ name: 'license_category', length: '3', nullable: false })
  licenseCategory: string;

  @Column({ name: 'license_expiration', type: 'date', nullable: false })
  licenseExpiration: Date;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.drivers)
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
