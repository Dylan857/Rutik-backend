import { Inject, Injectable } from '@nestjs/common';
import { IClientDatabaseConnectionRepository } from '../domain/interface/client_database_connection.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateClientDatabaseConnectionDto } from '../infrastructure/api/dto/create-client_database_connection.dto';
import { UpdateClientDatabaseConnectionDto } from '../infrastructure/api/dto/update-client_database_connection.dto';
import { Client } from 'pg';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class ClientDatabaseConnectionService {
  constructor(
    @Inject('CLIENTDATABASECONNECTIONREPOSITORY')
    private readonly clientDatabaseConnectionRepository: IClientDatabaseConnectionRepository,
    private readonly configService: ConfigService,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const clientDatabaseConnections =
      await this.clientDatabaseConnectionRepository.findAll();
    return new ApiResponse(200, clientDatabaseConnections);
  }

  async findById(id: string): Promise<ApiResponse> {
    const clientDatabaseConnection =
      await this.clientDatabaseConnectionRepository.findById(id);
    return new ApiResponse(200, clientDatabaseConnection);
  }

  async findByClientId(clientId: string): Promise<ApiResponse> {
    const clientDatabaseConnection =
      await this.clientDatabaseConnectionRepository.findByClientId(clientId);
    return new ApiResponse(200, clientDatabaseConnection);
  }

  async create(
    nit: string,
    clientName: string,
    newClient: string,
  ): Promise<ApiResponse> {
    const databaseConnection = await this.createClientDatabaseConnection(
      nit,
      clientName,
      newClient,
    );

    await this.clientDatabaseConnectionRepository.create(databaseConnection);
    return new ApiResponse(
      200,
      'Client_database_connection created successfully',
    );
  }

  async update(
    id: string,
    clientDatabaseConnection: UpdateClientDatabaseConnectionDto,
  ): Promise<ApiResponse> {
    throw new CustomException('Client_database_connection not found', 404);
  }

  private async createClientDatabaseConnection(
    nit: string,
    clientName: string,
    newClient: string,
  ): Promise<CreateClientDatabaseConnectionDto> {
    const dbNameRaw = `${clientName}_${nit}`;
    const dbName = this.sanitizeIdentifier(dbNameRaw);
    const dbUserRaw = `${clientName}_${nit}`;
    const dbUser = this.sanitizeIdentifier(dbUserRaw);
    const dbPassword = this.generateSecurePassword(clientName, nit);
    const pgClient = new Client({
      user: this.configService.get<string>('DB_USERNAME'),
      host: this.configService.get<string>('DB_HOST'),
      password: this.configService.get<string>('DB_PASSWORD'),
      database: this.configService.get<string>('DB_NAME'),
    });

    try {
      await pgClient.connect();

      await pgClient.query(`CREATE DATABASE ${dbName}`);
      await pgClient.query(
        `CREATE USER ${dbUser} WITH ENCRYPTED PASSWORD '${dbPassword}'`,
      );
      await pgClient.query(
        `GRANT ALL PRIVILEGES ON DATABASE ${dbName} TO ${dbUser}`,
      );

      await pgClient.end();

      const tenantClient = new Client({
        user: this.configService.get('DB_USERNAME'),
        host: this.configService.get('DB_HOST'),
        port: this.configService.get('DB_PORT'),
        database: dbName,
        password: this.configService.get('DB_PASSWORD'),
      });

      await tenantClient.connect();

      await tenantClient.query(`GRANT ALL ON SCHEMA public TO ${dbUser};`);
      await tenantClient.query(`ALTER SCHEMA public OWNER TO ${dbUser};`);
      await tenantClient.query(
        `ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO ${dbUser};`,
      );

      await tenantClient.end();

      const clientDatabaseConnection: CreateClientDatabaseConnectionDto = {
        dbName,
        dbUser,
        dbPassword,
        dbHost: this.configService.get<string>('DB_HOST') || '192.168.1.96',
        dbPort: this.configService.get<number>('DB_PORT') || 5432,
        clientId: newClient,
      };

      return clientDatabaseConnection;
    } catch (error) {
      console.log('Error creating database connection:', error);
      throw new CustomException('Error creating database connection', 500);
    } finally {
      await pgClient.end();
    }
  }

  private generateSecurePassword(name: string, nit: string): string {
    const year = new Date().getFullYear();
    const cleanName = name.replace(/\s+/g, '').slice(0, 5);
    const randomSuffix = crypto.randomBytes(2).toString('hex');
    return `${year}${cleanName}${nit}*${randomSuffix}`;
  }

  private sanitizeIdentifier(name: string): string {
    const normalized = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_]/g, '_');

    const sanitized = normalized.replace(/^([^a-z_])/, '_$1');

    return sanitized.slice(0, 63);
  }
}
