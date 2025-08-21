import { Controller, Get, Post, Put, Delete, Body, Param, Inject, UseGuards } from '@nestjs/common';
import { VehicleTypeService } from '../../../application/vehicle_type.service';
import { CreateVehicleTypeDto } from '../dto/create-vehicle_type.dto';
import { UpdateVehicleTypeDto } from '../dto/update-vehicle_type.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('vehicle_type')
export class VehicleTypeController {
    constructor(private readonly vehicle_typeService: VehicleTypeService) {}

    @Get()
    async findAll(): Promise<ApiResponse> {
        return await this.vehicle_typeService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<ApiResponse> {
        return await this.vehicle_typeService.findById(id);
    }

    @Post()
    async create(@Body() vehicleType: CreateVehicleTypeDto): Promise<ApiResponse> {
        return await this.vehicle_typeService.create(vehicleType);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() vehicleType: UpdateVehicleTypeDto): Promise<ApiResponse> {
        return await this.vehicle_typeService.update(id, vehicleType);
    }
}