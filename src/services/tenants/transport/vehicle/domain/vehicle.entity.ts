import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { VehicleType } from '../../vehicle_type/domain/vehicle_type.entity';
import { Driver } from '../../driver/domain/entities/driver.entity';
import { Route } from '../../route/domain/route.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ name: 'license_plate', nullable: false, unique: true })
  licensePlate: string;

  @Column({ nullable: false })
  slug: string;

  @Column({ nullable: false })
  capacity: number;

  @Column({ nullable: false })
  make: string;

  @Column({ nullable: false })
  model: string;

  @Column({ name: 'image_url', nullable: true })
  imageUrl: string;

  @ManyToOne(() => VehicleType, (vehicleType) => vehicleType.vehicles)
  @JoinColumn({ name: 'vehicle_type_id' })
  vehicleType: VehicleType;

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

  @OneToMany(() => Driver, (driver) => driver.vehicle)
  drivers: Driver[];

  @OneToMany(() => Route, (route) => route.vehicle)
  routes: Route[];

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
