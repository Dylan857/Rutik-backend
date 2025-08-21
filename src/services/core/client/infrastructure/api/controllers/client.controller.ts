import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { ClientService } from '../../../application/client.service';
import { CreateClientDto } from '../dto/create-client.dto';
import { UpdateClientDto } from '../dto/update-client.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('client')
export class ClientController {
    constructor(private readonly clientService: ClientService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.clientService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.clientService.findById(id);
    }

    @Post()
    async create(@Body() client: CreateClientDto): Promise<ApiResponse> {
        return await this.clientService.create(client);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() client: UpdateClientDto): Promise<ApiResponse> {
        return await this.clientService.update(id, client);
    }
}