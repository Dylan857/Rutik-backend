import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientSubscription } from './domain/client_subscription.entity';
import { ClientSubscriptionController } from './infrastructure/api/controllers/client_subscription.controller';
import { ClientSubscriptionService } from './application/client_subscription.service';
import { ClientSubscriptionRepositoryImpl } from './infrastructure/repository/client_subscription.repository.impl';

@Module({
  imports: [TypeOrmModule.forFeature([ClientSubscription])],
  controllers: [ClientSubscriptionController],
  providers: [
    ClientSubscriptionService,
    {
      provide: 'CLIENTSUBSCRIPTIONREPOSITORY',
      useClass: ClientSubscriptionRepositoryImpl,
    },
  ],
  exports: [],
})
export class ClientSubscriptionModule {}
