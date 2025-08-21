import { BeforeInsert, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Driver } from './driver.entity';
import { School } from 'src/services/tenants/education/school/domain/school.entity';

@Entity()
export class DriverSchool {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @ManyToOne(() => Driver, (driver) => driver.driverSchools, {nullable: false})
  @JoinColumn({name: 'driver_id'})
  driver: Driver;

  @ManyToOne(() => School, (school) => school.driverSchools, {nullable: false})
  @JoinColumn({name: 'school_id'})
  school: School;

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

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
