import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientDatabaseConnection } from './domain/client_database_connection.entity';
import { ClientDatabaseConnectionController } from './infrastructure/api/controllers/client_database_connection.controller';
import { ClientDatabaseConnectionService } from './application/client_database_connection.service';
import { ClientDatabaseConnectionRepositoryImpl } from './infrastructure/repository/client_database_connection.repository.impl';

@Module({
    imports: [
        TypeOrmModule.forFeature([ClientDatabaseConnection]),
    ],
    controllers: [
        ClientDatabaseConnectionController,
    ],
    providers: [
        ClientDatabaseConnectionService,
        {
            provide: 'CLIENTDATABASECONNECTIONREPOSITORY',
            useClass: ClientDatabaseConnectionRepositoryImpl,
        },
    ],
    exports: [ClientDatabaseConnectionService],
})
export class ClientDatabaseConnectionModule {}
