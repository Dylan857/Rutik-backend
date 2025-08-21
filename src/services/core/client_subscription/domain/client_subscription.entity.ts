import { BeforeInsert, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Client } from '../../client/domain/client.entity';
import { SubscriptionPlan } from '../../subscription_plan/domain/subscription_plan.entity';

@Entity()
export class ClientSubscription {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @ManyToOne(() => Client, (client) => client.clientSubscriptions, {
    nullable: false,
  })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @ManyToOne(() => SubscriptionPlan, (subscriptionPlan) => subscriptionPlan.clientSubscriptions, {
    nullable: false,
  })
  @JoinColumn({ name: 'subscription_plan_id' })
  subscriptionPlan: SubscriptionPlan;

  @Column({ nullable: false, name: 'start_date' })
  startDate: Date;

  @Column({ nullable: false, name: 'end_date' })
  endDate: Date;

  @Column({ nullable: false, default: false})
  trial: boolean;

  @Column({ nullable: false, name: 'billing_cycle' })
  billingCycle: string;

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
