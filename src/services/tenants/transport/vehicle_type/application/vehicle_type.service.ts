import { Inject, Injectable } from '@nestjs/common';
import { IVehicleTypeRepository } from '../domain/interface/vehicle_type.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateVehicleTypeDto } from '../infrastructure/api/dto/create-vehicle_type.dto';
import { UpdateVehicleTypeDto } from '../infrastructure/api/dto/update-vehicle_type.dto';
import slugify from 'slugify';

@Injectable()
export class VehicleTypeService {
  constructor(
    @Inject('VEHICLETYPEREPOSITORY')
    private readonly vehicleTypeRepository: IVehicleTypeRepository,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const vehicleTypes = await this.vehicleTypeRepository.findAll();
    return new ApiResponse(200, vehicleTypes);
  }

  async findById(id: string): Promise<ApiResponse> {
    const vehicleType = await this.vehicleTypeRepository.findById(id);
    return new ApiResponse(200, vehicleType);
  }

  async findBySlug(slug: string): Promise<ApiResponse> {
    const vehicleType = await this.vehicleTypeRepository.findBySlug(slug);
    return new ApiResponse(200, vehicleType);
  }

  async create(vehicleType: CreateVehicleTypeDto): Promise<ApiResponse> {
    const { name } = vehicleType;
    const slug = slugify(name, { lower: true });

    await this.validateName(slug);

    await this.vehicleTypeRepository.create({
      ...vehicleType,
      slug,
    });
    return new ApiResponse(200, 'Vehicle_type created successfully');
  }

  async update(
    id: string,
    vehicleType: UpdateVehicleTypeDto,
  ): Promise<ApiResponse> {
    throw new CustomException('Vehicle_type not found', 404);
  }

  async validateName(slug: string): Promise<void> {
    const vehicleType = await this.findBySlug(slug);

    if (vehicleType.data) {
      throw new CustomException('Vehicle type already exists');
    }
  }
}
