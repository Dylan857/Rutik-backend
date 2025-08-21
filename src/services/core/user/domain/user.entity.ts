import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { TypeIdentification } from '../../type_identification/domain/type_identification.entity';
import { Role } from '../../role/domain/role.entity';
import { Client } from '../../client/domain/client.entity';

@Entity()
export class User {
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

  @Column({ unique: true, nullable: false })
  email: string;

  @Column({ nullable: false })
  phone: string;

  @Column({ nullable: false })
  password: string;

  @Column({ name: 'must_change_password', nullable: false, default: false })
  mustChangePassword: boolean;

  @ManyToOne(() => TypeIdentification, { eager: true })
  @JoinColumn({ name: 'type_identification_id' })
  typeIdentification: TypeIdentification;

  @Column({ nullable: false, name: 'document_number' })
  documentNumber: string;

  @ManyToOne(() => Client, { eager: true })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @ManyToOne(() => Role, { eager: true })
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @Column({ default: true, name: 'is_active' })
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
