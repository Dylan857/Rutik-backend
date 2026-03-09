import { Inject, Injectable } from '@nestjs/common';
import { IVehicleRepository } from '../domain/interface/vehicle.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateVehicleDto } from '../infrastructure/api/dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../infrastructure/api/dto/update-vehicle.dto';
import slugify from 'slugify';
import { VehicleTypeService } from '../../vehicle_type/application/vehicle_type.service';
import { validate as isUuid } from 'uuid';

@Injectable()
export class VehicleService {
  constructor(
    @Inject('VEHICLEREPOSITORY')
    private readonly vehicleRepository: IVehicleRepository,
    private readonly vehicleTypeService: VehicleTypeService,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const vehicles = await this.vehicleRepository.findAll();
    return new ApiResponse(200, vehicles);
  }

  async findById(id: string): Promise<ApiResponse> {
    const vehicle = await this.vehicleRepository.findById(id);
    return new ApiResponse(200, vehicle);
  }

  async findBySlug(slug: string): Promise<ApiResponse> {
    const vehicle = await this.vehicleRepository.findBySlug(slug);
    return new ApiResponse(200, vehicle);
  }

  async create(vehicle: CreateVehicleDto): Promise<ApiResponse> {
    const { licensePlate, vehicleTypeId } = vehicle;
    const slug = slugify(licensePlate, { lower: true });
    await this.validateName(slug);
    await this.validateVehicleType(vehicleTypeId);

    const newVehicle = await this.vehicleRepository.create({
      ...vehicle,
      slug,
    });
    return new ApiResponse(200, newVehicle);
  }

  async update(id: string, vehicle: UpdateVehicleDto): Promise<ApiResponse> {
    const { licensePlate } = vehicle;
    const slug = slugify(licensePlate, { lower: true });
    await this.vehicleRepository.update(id, {
      ...vehicle,
      slug,
    });
    return new ApiResponse(200, await this.vehicleRepository.findById(id));
  }

  async delete(id: string): Promise<ApiResponse> {
    await this.vehicleRepository.delete(id);
    return new ApiResponse(200, 'Deleted succesfully');
  }

  async updateImageUrl(id: string, imageUrl: string): Promise<ApiResponse> {
    await this.vehicleRepository.updateImageUrl(id, imageUrl);
    const vehicleUpdated = await this.vehicleRepository.findById(id);
    return new ApiResponse(200, vehicleUpdated);
  }

  private async validateName(slug: string): Promise<void> {
    const vehicle = await this.findBySlug(slug);

    if (vehicle.data) {
      throw new CustomException('Vehicle type already exists');
    }
  }

  private async validateVehicleType(vehicleTypeId: string): Promise<void> {
    if (!isUuid(vehicleTypeId)) {
      throw new CustomException('Vehicle type does not exists');
    }

    const vehicleType = await this.vehicleTypeService.findById(vehicleTypeId);

    if (!vehicleType.data) {
      throw new CustomException('Vehicle type does not exists');
    }
  }
}
