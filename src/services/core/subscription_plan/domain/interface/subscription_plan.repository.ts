import { SubscriptionPlan } from '../subscription_plan.entity';
import { CreateSubscriptionPlanDto } from '../../infrastructure/api/dto/create-subscription_plan.dto';
import { UpdateSubscriptionPlanDto } from '../../infrastructure/api/dto/update-subscription_plan.dto';

export interface ISubscriptionPlanRepository {
    findAll(): Promise<SubscriptionPlan[]>;
    findById(id: string): Promise<SubscriptionPlan | null>;
    create(subscription_plan: CreateSubscriptionPlanDto): Promise<void>;
    update(id: string, subscription_plan: UpdateSubscriptionPlanDto): Promise<void>;
    delete(id: string): Promise<void>;
}