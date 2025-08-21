import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { School } from '../../school/domain/school.entity';

@Entity()
export class Student {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ name: 'first_name', nullable: false })
  firstName: string;

  @Column({ nullable: true, name: 'middle_name' })
  middleName?: string;

  @Column({ nullable: false, name: 'last_name' })
  lastName: string;

  @Column({ nullable: true, name: 'second_last_name' })
  secondLastName: string;

  @Column({ nullable: false })
  address: string;

  @Column({ nullable: false })
  neighborhood: string;

  @Column({ type: 'decimal', nullable: false })
  latitude: number;

  @Column({ type: 'decimal', nullable: false })
  longitude: number;

  @Column({ name: 'attendant_id', nullable: false })
  attendantId: string;

  @ManyToOne(() => School, (school) => school.students, { nullable: false })
  @JoinColumn({ name: 'school_id' })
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
