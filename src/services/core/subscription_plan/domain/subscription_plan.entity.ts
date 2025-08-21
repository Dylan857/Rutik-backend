import { BeforeInsert, Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { ClientSubscription } from '../../client_subscription/domain/client_subscription.entity';

@Entity()
export class SubscriptionPlan {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false })
  price: number;

  @Column({ nullable: false, name: 'include_wompy' })
  includeWompy: boolean;

  @Column({ nullable: false, name: 'include_qr_payment' })
  includeQrPayment: boolean;

  @Column({ nullable: false, name: 'max_routes' })
  maxRoutes: number;

  @Column({ nullable: false, name: 'include_ocr' })
  includeOcr: boolean;

  @OneToMany(() => ClientSubscription, (clientSubscription) => clientSubscription.subscriptionPlan)
  clientSubscriptions: ClientSubscription[];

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
