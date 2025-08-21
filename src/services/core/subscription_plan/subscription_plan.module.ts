import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubscriptionPlan } from './domain/subscription_plan.entity';
import { SubscriptionPlanController } from './infrastructure/api/controllers/subscription_plan.controller';
import { SubscriptionPlanService } from './application/subscription_plan.service';
import { SubscriptionPlanRepositoryImpl } from './infrastructure/repository/subscription_plan.repository.impl';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            SubscriptionPlan
        ]),
    ],
    controllers: [
        SubscriptionPlanController,
    ],
    providers: [
        SubscriptionPlanService,
        {
            provide: 'SUBSCRIPTIONPLANREPOSITORY',
            useClass: SubscriptionPlanRepositoryImpl,
        }
    ],
    exports: []
})
export class SubscriptionPlanModule {}
