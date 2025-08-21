import { Client } from '../client.entity';
import { CreateClientDto } from '../../infrastructure/api/dto/create-client.dto';
import { UpdateClientDto } from '../../infrastructure/api/dto/update-client.dto';

export interface IClientRepository {
    findAll(): Promise<Client[]>;
    findById(id: string): Promise<Client | null>;
    findByName(name: string): Promise<Client | null>;
    findByNit(nit: string): Promise<Client | null>;
    findBySlug(slug: string): Promise<Client | null>;
    findByEmail(email: string): Promise<Client | null>;
    create(client: CreateClientDto): Promise<void>;
    update(id: string, client: UpdateClientDto): Promise<void>;
    delete(id: string): Promise<void>;
}