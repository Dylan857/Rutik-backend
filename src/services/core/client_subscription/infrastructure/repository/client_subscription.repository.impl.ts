import { Injectable } from '@nestjs/common';
import { IClientSubscriptionRepository } from '../../domain/interface/client_subscription.repository';
import { ClientSubscription } from '../../domain/client_subscription.entity';
import { CreateClientSubscriptionDto } from '../api/dto/create-client_subscription.dto';
import { UpdateClientSubscriptionDto } from '../api/dto/update-client_subscription.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class ClientSubscriptionRepositoryImpl implements IClientSubscriptionRepository {
     constructor(@InjectRepository(ClientSubscription) private readonly repository: Repository<ClientSubscription>) {}

    async findAll(): Promise<ClientSubscription[]> {
        return await this.repository.find();
    }

    async findById(id: string): Promise<ClientSubscription> {
        const client_subscription = await this.repository.findOne({ where: { id } });
        if (!client_subscription) {
            throw new Error('Client_subscription not found');
        }
        return client_subscription;
    }

    async create(client_subscription: CreateClientSubscriptionDto): Promise<void> {
        const newClient_subscription = this.repository.create(client_subscription);
        await this.repository.save(newClient_subscription);
    }

    async update(id: string, client_subscription: UpdateClientSubscriptionDto): Promise<void> {
        const existingClient_subscription = await this.repository.findOne({ where: { id } });
        if (!existingClient_subscription) {
            throw new Error('Client_subscription not found');
        }
        await this.repository.update(id, client_subscription);
    }

    async delete(id: string): Promise<void> {
    }
}