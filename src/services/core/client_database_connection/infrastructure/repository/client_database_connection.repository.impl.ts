import { Injectable } from '@nestjs/common';
import { IClientDatabaseConnectionRepository } from '../../domain/interface/client_database_connection.repository';
import { ClientDatabaseConnection } from '../../domain/client_database_connection.entity';
import { CreateClientDatabaseConnectionDto } from '../api/dto/create-client_database_connection.dto';
import { UpdateClientDatabaseConnectionDto } from '../api/dto/update-client_database_connection.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ClientDatabaseConnectionRepositoryImpl
  implements IClientDatabaseConnectionRepository
{
  constructor(
    @InjectRepository(ClientDatabaseConnection)
    private readonly repository: Repository<ClientDatabaseConnection>,
  ) {}

  async findAll(): Promise<ClientDatabaseConnection[]> {
    return await this.repository.find();
  }

  async findById(id: string): Promise<ClientDatabaseConnection> {
    const clientDatabaseConnection = await this.repository.findOne({
      where: { id },
    });
    if (!clientDatabaseConnection) {
      throw new Error('ClientDatabaseConnection not found');
    }
    return clientDatabaseConnection;
  }

  async findByClientId(clientId: string): Promise<ClientDatabaseConnection | null> {
    return this.repository
      .createQueryBuilder('clientDatabaseConnection')
      .where('clientDatabaseConnection.client = :clientId', { clientId })
      .andWhere('clientDatabaseConnection.isActive = :active', { active: true })
      .getOne();
  }

  async create(
    client_database_connection: CreateClientDatabaseConnectionDto,
  ): Promise<void> {
    const newClientDatabaseConnection = this.repository.create({
      ...client_database_connection,
      client: { id: client_database_connection.clientId },
    });
    await this.repository.save(newClientDatabaseConnection);
  }

  async update(
    id: string,
    client_database_connection: UpdateClientDatabaseConnectionDto,
  ): Promise<void> {}

  async delete(id: string): Promise<void> {}
}
