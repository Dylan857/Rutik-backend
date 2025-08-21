import { ClientSubscription } from '../client_subscription.entity';
import { CreateClientSubscriptionDto } from '../../infrastructure/api/dto/create-client_subscription.dto';
import { UpdateClientSubscriptionDto } from '../../infrastructure/api/dto/update-client_subscription.dto';

export interface IClientSubscriptionRepository {
    findAll(): Promise<ClientSubscription[]>;
    findById(id: string): Promise<ClientSubscription>;
    create(clientSubscription: CreateClientSubscriptionDto): Promise<void>;
    update(id: string, clientSubscription: UpdateClientSubscriptionDto): Promise<void>;
    delete(id: string): Promise<void>;
}