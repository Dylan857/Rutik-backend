import { Inject, Injectable } from '@nestjs/common';
import { ISubscriptionPlanRepository } from '../domain/interface/subscription_plan.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateSubscriptionPlanDto } from '../infrastructure/api/dto/create-subscription_plan.dto';
import { UpdateSubscriptionPlanDto } from '../infrastructure/api/dto/update-subscription_plan.dto';

@Injectable()
export class SubscriptionPlanService {
    constructor(@Inject('SUBSCRIPTIONPLANREPOSITORY') private readonly subscriptionPlanRepository: ISubscriptionPlanRepository) {}

    async findAll(): Promise<ApiResponse> {
        const subscriptionPlans = await this.subscriptionPlanRepository.findAll()
        return new ApiResponse(200, subscriptionPlans)
    }

    async findById(id: string): Promise<ApiResponse> {
        const subscriptionPlan = await this.subscriptionPlanRepository.findById(id)
        return new ApiResponse(200, subscriptionPlan)
    }

    async create(subscriptionPlan: CreateSubscriptionPlanDto): Promise<ApiResponse> {
        await this.subscriptionPlanRepository.create(subscriptionPlan)
        return new ApiResponse(200, 'Subscription_plan created successfully')
    }

    async update(id: string, subscriptionPlan: UpdateSubscriptionPlanDto): Promise<ApiResponse> {
        throw new CustomException('Subscription_plan not found', 404)
    }
}