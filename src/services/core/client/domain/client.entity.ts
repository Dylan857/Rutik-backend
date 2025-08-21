import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { ClientSubscription } from '../../client_subscription/domain/client_subscription.entity';
import { ClientDatabaseConnection } from '../../client_database_connection/domain/client_database_connection.entity';

@Entity()
export class Client {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ length: 255, nullable: false })
  name: string;

  @Column({ length: 255, nullable: false })
  slug: string;

  @Column({ nullable: false, unique: true })
  nit: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  neighborhood: string;

  @Column({ type: 'decimal', nullable: true })
  latitude: number;

  @Column({ type: 'decimal', nullable: true })
  longitude: number;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: false })
  phone: string;

  @Column({ name: 'logo_url', nullable: true })
  logoUrl: string;

  @OneToMany(
    () => ClientSubscription,
    (clientSubscription) => clientSubscription.client,
  )
  clientSubscriptions: ClientSubscription[];

  @OneToMany(
    () => ClientDatabaseConnection,
    (clientDatabaseConnection) => clientDatabaseConnection.client,
  )
  clientDatabaseConnections: ClientDatabaseConnection[];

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
