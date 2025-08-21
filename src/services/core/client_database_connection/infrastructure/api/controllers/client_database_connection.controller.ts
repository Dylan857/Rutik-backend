import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { ClientDatabaseConnectionService } from '../../../application/client_database_connection.service';
import { UpdateClientDatabaseConnectionDto } from '../dto/update-client_database_connection.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('client_database_connection')
export class ClientDatabaseConnectionController {
    constructor(private readonly clientDatabaseConnectionService: ClientDatabaseConnectionService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.clientDatabaseConnectionService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.clientDatabaseConnectionService.findById(id);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() clientDatabaseConnection: UpdateClientDatabaseConnectionDto): Promise<ApiResponse> {
        return await this.clientDatabaseConnectionService.update(id, clientDatabaseConnection);
    }
}