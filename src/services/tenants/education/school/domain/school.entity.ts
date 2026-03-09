import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Student } from '../../students/domain/student.entity';
import { DriverSchool } from 'src/services/tenants/transport/driver/domain/entities/driver-school.entity';
import { Route } from 'src/services/tenants/transport/route/domain/route.entity';

@Entity('schools')
export class School {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ nullable: false })
  name: string;

  @Column({ unique: true, nullable: true })
  slug: string;

  @Column({ nullable: false })
  address: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: false })
  neighborhood: string;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ type: 'decimal', nullable: false })
  latitude: number;

  @Column({ type: 'decimal', nullable: false })
  longitude: number;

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

  @OneToMany(() => Student, (student) => student.school)
  students: Student[];

  @OneToMany(() => DriverSchool, (driverSchool) => driverSchool.school)
  driverSchools: DriverSchool[];

  @OneToMany(() => Route, (route) => route.school)
  routes: Route[];

  @BeforeInsert()
  generateId() {
    if (!this.id) {
      this.id = uuidv4();
    }
  }
}
