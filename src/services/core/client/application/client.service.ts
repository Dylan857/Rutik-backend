import { Inject, Injectable } from '@nestjs/common';
import { IClientRepository } from '../domain/interface/client.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateClientDto } from '../infrastructure/api/dto/create-client.dto';
import { UpdateClientDto } from '../infrastructure/api/dto/update-client.dto';
import { ClientDatabaseConnectionService } from '../../client_database_connection/application/client_database_connection.service';
import slugify from 'slugify';

@Injectable()
export class ClientService {
  constructor(
    @Inject('CLIENTREPOSITORY')
    private readonly clientRepository: IClientRepository,
    private readonly clientDatabaseConnectionService: ClientDatabaseConnectionService,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const clients = await this.clientRepository.findAll();
    return new ApiResponse(200, clients);
  }

  async findById(id: string): Promise<ApiResponse> {
    const client = await this.clientRepository.findById(id);
    return new ApiResponse(200, client);
  }

  async findByName(name: string): Promise<ApiResponse> {
    const client = await this.clientRepository.findByName(name);
    return new ApiResponse(200, client);
  }

  async findByEmail(email: string): Promise<ApiResponse> {
    const client = await this.clientRepository.findByEmail(email);
    if (!client) {
      throw new CustomException('Client not found', 404);
    }
    return new ApiResponse(200, client);
  }

  async create(client: CreateClientDto): Promise<ApiResponse> {
    const { name } = client;
    const slug = slugify(name, {
      lower: true,
    });
    const existingClient = await this.clientRepository.findBySlug(slug);

    if (existingClient) {
      throw new CustomException('Client already exists', 400);
    }

    await this.clientRepository.create({
      ...client,
      slug,
    });

    const newClient = await this.clientRepository.findByName(name);

    if (newClient) {
      await this.clientDatabaseConnectionService.create(
        client.nit,
        client.name,
        newClient.id,
      );
    }
    return new ApiResponse(200, 'Client created successfully');
  }

  async update(id: string, client: UpdateClientDto): Promise<ApiResponse> {
    throw new CustomException('Client not found', 404);
  }
}
