import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './domain/client.entity';
import { ClientController } from './infrastructure/api/controllers/client.controller';
import { ClientRepositoryImpl } from './infrastructure/repository/client.repository.impl';
import { ClientService } from './application/client.service';
import { ClientDatabaseConnectionModule } from '../client_database_connection/client_database_connection.module';

@Module({
  imports: [TypeOrmModule.forFeature([Client]), ClientDatabaseConnectionModule],
  controllers: [ClientController],
  providers: [
    ClientService,
    {
      provide: 'CLIENTREPOSITORY',
      useClass: ClientRepositoryImpl,
    },
  ],
  exports: [ClientService],
})
export class ClientModule {}
