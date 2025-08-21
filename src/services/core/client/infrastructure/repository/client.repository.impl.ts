import { Injectable } from '@nestjs/common';
import { IClientRepository } from '../../domain/interface/client.repository';
import { Client } from '../../domain/client.entity';
import { CreateClientDto } from '../api/dto/create-client.dto';
import { UpdateClientDto } from '../api/dto/update-client.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class ClientRepositoryImpl implements IClientRepository {
     constructor(@InjectRepository(Client) private readonly repository: Repository<Client>) {}

    async findAll(): Promise<Client[]> {
        return this.repository.find();
    }

    async findById(id: string): Promise<Client | null> {
        return this.repository.findOne({ where: { id } });
    }

    async findByName(name: string): Promise<Client | null> {
        return this.repository.findOne({ where: { name, isActive: true } });
    }

    async findByNit(nit: string): Promise<Client | null> {
        return this.repository.findOne({ where: { nit, isActive: true } });
    }

    async findBySlug(slug: string): Promise<Client | null> {
        return this.repository.findOne({ where: { slug, isActive: true } });
    }

    async findByEmail(email: string): Promise<Client | null> {
        return this.repository.findOne({ where: { email, isActive: true } });
    }

    async create(client: CreateClientDto): Promise<void> {
        const newClient = this.repository.create(client);
        await this.repository.save(newClient);
    }

    async update(id: string, client: UpdateClientDto): Promise<void> {
        const existingClient = await this.repository.findOne({ where: { id } });
        if (!existingClient) {
            throw new Error('Client not found');
        }
        await this.repository.update(id, client);
    }

    async delete(id: string): Promise<void> {
    }
}