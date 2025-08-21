import { ClientDatabaseConnection } from '../client_database_connection.entity';
import { CreateClientDatabaseConnectionDto } from '../../infrastructure/api/dto/create-client_database_connection.dto';
import { UpdateClientDatabaseConnectionDto } from '../../infrastructure/api/dto/update-client_database_connection.dto';

export interface IClientDatabaseConnectionRepository {
    findAll(): Promise<ClientDatabaseConnection[]>;
    findById(id: string): Promise<ClientDatabaseConnection>;
    findByClientId(clientId: string): Promise<ClientDatabaseConnection | null>;
    create(clientDatabaseConnection: CreateClientDatabaseConnectionDto): Promise<void>;
    update(id: string, clientDatabaseConnection: UpdateClientDatabaseConnectionDto): Promise<void>;
    delete(id: string): Promise<void>;
}