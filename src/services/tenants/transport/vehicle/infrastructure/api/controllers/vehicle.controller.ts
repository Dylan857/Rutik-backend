import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Inject,
} from '@nestjs/common';
import { VehicleService } from '../../../application/vehicle.service';
import { CreateVehicleDto } from '../dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../dto/update-vehicle.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('vehicle')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    return await this.vehicleService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse> {
    return await this.vehicleService.findById(id);
  }

  @Post()
  async create(@Body() vehicle: CreateVehicleDto): Promise<ApiResponse> {
    return await this.vehicleService.create(vehicle);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() vehicle: UpdateVehicleDto,
  ): Promise<ApiResponse> {
    return await this.vehicleService.update(id, vehicle);
  }

  @Put('/inactive/:id')
  async delete(@Param('id') id: string): Promise<ApiResponse> {
    return await this.vehicleService.delete(id);
  }

  @Put('/imageUrl/:id')
  async updateImageUrl(
    @Param('id') id: string,
    @Body('imageUrl') imageUrl: string,
  ): Promise<ApiResponse> {
    console.log('id', id);
    console.log('imageUrl', imageUrl);
    return await this.vehicleService.updateImageUrl(id, imageUrl);
  }
}
