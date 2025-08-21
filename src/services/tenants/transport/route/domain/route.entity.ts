import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Driver } from '../../driver/domain/entities/driver.entity';
import { Vehicle } from '../../vehicle/domain/vehicle.entity';
import { School } from 'src/services/tenants/education/school/domain/school.entity';

@Entity('routes')
export class Route {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @ManyToOne(() => Driver, (driver) => driver.routes, { nullable: false })
  @JoinColumn({name: 'driver_id'})
  driver: Driver;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.routes, { nullable: false })
  @JoinColumn({name: 'vehicle_id'})
  vehicle: Vehicle;

  @ManyToOne(() => School, (school) => school.routes, {nullable: false})
  @JoinColumn({name: 'school_id'})
  school: School;
  
  @Column({nullable: false})
  date: Date;

  @Column({name: 'is_started'})
  isStarted: boolean;

  @Column({name: 'is_completed'})
  isCompleted: boolean;

  @Column({ default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
  createdAt: Date;

  @Column({
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
    name: 'updated_at',
  })
  updatedAt: Date;

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
