import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { SubscriptionPlanService } from '../../../application/subscription_plan.service';
import { CreateSubscriptionPlanDto } from '../dto/create-subscription_plan.dto';
import { UpdateSubscriptionPlanDto } from '../dto/update-subscription_plan.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('subscription_plan')
export class SubscriptionPlanController {
    constructor(private readonly subscriptionPlanService: SubscriptionPlanService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.subscriptionPlanService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.subscriptionPlanService.findById(id);
    }

    @Post()
    async create(@Body() subscriptionPlan: CreateSubscriptionPlanDto): Promise<ApiResponse> {
        return await this.subscriptionPlanService.create(subscriptionPlan);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() subscriptionPlan: UpdateSubscriptionPlanDto): Promise<ApiResponse> {
        return await this.subscriptionPlanService.update(id, subscriptionPlan);
    }
}