import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Client } from '../../client/domain/client.entity';

@Entity()
export class ClientDatabaseConnection {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @ManyToOne(() => Client, (client) => client.clientDatabaseConnections, {
    nullable: false,
  })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ nullable: false, unique: true, name: 'db_name' })
  dbName: string;

  @Column({ nullable: false, unique: true, name: 'db_user' })
  dbUser: string;

  @Column({ nullable: false, name: 'db_port' })
  dbPort: number;

  @Column({ nullable: false, name: 'db_host' })
  dbHost: string;

  @Column({ length: 255, nullable: false, name: 'db_password' })
  dbPassword: string;

  @Column({ nullable: false, default: true, name: 'is_active' })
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
