import { Injectable } from '@nestjs/common';
import { ISubscriptionPlanRepository } from '../../domain/interface/subscription_plan.repository';
import { SubscriptionPlan } from '../../domain/subscription_plan.entity';
import { CreateSubscriptionPlanDto } from '../api/dto/create-subscription_plan.dto';
import { UpdateSubscriptionPlanDto } from '../api/dto/update-subscription_plan.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class SubscriptionPlanRepositoryImpl
  implements ISubscriptionPlanRepository
{
  constructor(
    @InjectRepository(SubscriptionPlan)
    private readonly repository: Repository<SubscriptionPlan>,
  ) {}

  async findAll(): Promise<SubscriptionPlan[]> {
    return await this.repository.find();
  }

  async findById(id: string): Promise<SubscriptionPlan | null> {
    return await this.repository.findOne({ where: { id } });
  }

  async create(subscriptionPlan: CreateSubscriptionPlanDto): Promise<void> {
    const newSubscriptionPlan = this.repository.create(subscriptionPlan);
    await this.repository.save(newSubscriptionPlan);
  }

  async update(
    id: string,
    subscriptionPlan: UpdateSubscriptionPlanDto,
  ): Promise<void> {
    const existingSubscriptionPlan = await this.repository.findOne({
      where: { id },
    });
    if (!existingSubscriptionPlan) {
      throw new Error('Subscription plan not found');
    }
    this.repository.merge(existingSubscriptionPlan, subscriptionPlan);
    await this.repository.save(existingSubscriptionPlan);
  }

  async delete(id: string): Promise<void> {}
}
