import { Inject, Injectable } from '@nestjs/common';
import { IClientSubscriptionRepository } from '../domain/interface/client_subscription.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateClientSubscriptionDto } from '../infrastructure/api/dto/create-client_subscription.dto';
import { UpdateClientSubscriptionDto } from '../infrastructure/api/dto/update-client_subscription.dto';

@Injectable()
export class ClientSubscriptionService {
    constructor(@Inject('CLIENTSUBSCRIPTIONREPOSITORY') private readonly clientSubscriptionRepository: IClientSubscriptionRepository) {}

    async findAll(): Promise<ApiResponse> {
        const clientSubscriptions = await this.clientSubscriptionRepository.findAll()
        return new ApiResponse(200, clientSubscriptions)
    }

    async findById(id: string): Promise<ApiResponse> {
        const clientSubscription = await this.clientSubscriptionRepository.findById(id)
        return new ApiResponse(200, clientSubscription)
    }

    async create(clientSubscription: CreateClientSubscriptionDto): Promise<ApiResponse> {
        await this.clientSubscriptionRepository.create(clientSubscription)
        return new ApiResponse(200, 'Client_subscription created successfully')
    }

    async update(id: string, clientSubscription: UpdateClientSubscriptionDto): Promise<ApiResponse> {
        throw new CustomException('Client_subscription not found', 404)
    }
}