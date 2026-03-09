import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { VehicleTypeService } from '../../../application/vehicle_type.service';
import { CreateVehicleTypeDto } from '../dto/create-vehicle_type.dto';
import { UpdateVehicleTypeDto } from '../dto/update-vehicle_type.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('vehicle_type')
export class VehicleTypeController {
  constructor(private readonly vehicleTypeService: VehicleTypeService) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    return await this.vehicleTypeService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse> {
    return await this.vehicleTypeService.findById(id);
  }

  @Post()
  async create(
    @Body() vehicleType: CreateVehicleTypeDto,
  ): Promise<ApiResponse> {
    return await this.vehicleTypeService.create(vehicleType);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() vehicleType: UpdateVehicleTypeDto,
  ): Promise<ApiResponse> {
    return await this.vehicleTypeService.update(id, vehicleType);
  }

  @Put('/inactive/:id')
  async delete(@Param('id') id: string): Promise<ApiResponse> {
    return await this.vehicleTypeService.delete(id);
  }
}
