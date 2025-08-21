import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { ClientSubscriptionService } from '../../../application/client_subscription.service';
import { CreateClientSubscriptionDto } from '../dto/create-client_subscription.dto';
import { UpdateClientSubscriptionDto } from '../dto/update-client_subscription.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('client_subscription')
export class ClientSubscriptionController {
  constructor(
    private readonly clientSubscriptionService: ClientSubscriptionService,
  ) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    return await this.clientSubscriptionService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse> {
    return await this.clientSubscriptionService.findById(id);
  }

  @Post()
  async create(
    @Body() clientSubscription: CreateClientSubscriptionDto,
  ): Promise<ApiResponse> {
    return await this.clientSubscriptionService.create(clientSubscription);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() clientSubscription: UpdateClientSubscriptionDto,
  ): Promise<ApiResponse> {
    return await this.clientSubscriptionService.update(id, clientSubscription);
  }
}
