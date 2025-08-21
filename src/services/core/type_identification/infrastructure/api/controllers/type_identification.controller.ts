import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import { TypeIdentificationService } from '../../../application/type_identification.service';
import { CreateTypeIdentificationDto } from '../dto/create-type_identification.dto';
import { UpdateTypeIdentificationDto } from '../dto/update-type_identification.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('type_identification')
export class TypeIdentificationController {
    constructor(private readonly type_identificationService: TypeIdentificationService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.type_identificationService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.type_identificationService.findById(id);
    }

    @Post()
    async create(@Body() type_identification: CreateTypeIdentificationDto): Promise<ApiResponse> {
        return await this.type_identificationService.create(type_identification);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() type_identification: UpdateTypeIdentificationDto): Promise<ApiResponse> {
        return await this.type_identificationService.update(id, type_identification);
    }
}