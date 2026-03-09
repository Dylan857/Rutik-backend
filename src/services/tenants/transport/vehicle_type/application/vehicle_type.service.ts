import { Inject, Injectable } from '@nestjs/common';
import { IVehicleTypeRepository } from '../domain/interface/vehicle_type.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateVehicleTypeDto } from '../infrastructure/api/dto/create-vehicle_type.dto';
import { UpdateVehicleTypeDto } from '../infrastructure/api/dto/update-vehicle_type.dto';
import slugify from 'slugify';
import { validate as isUuid } from 'uuid';
import { VehicleType } from '../domain/vehicle_type.entity';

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

    const newVehicleType = await this.vehicleTypeRepository.create({
      ...vehicleType,
      slug,
    });
    return new ApiResponse(200, newVehicleType);
  }

  async update(
    id: string,
    vehicleType: UpdateVehicleTypeDto,
  ): Promise<ApiResponse> {
    if (!isUuid(id)) {
      throw new CustomException('Vehicle type not found');
    }

    let vehicleTypeFound = await this.vehicleTypeRepository.findById(id);

    if (!vehicleTypeFound) {
      throw new CustomException('Vehicle type not found');
    }

    const { name } = vehicleType;
    const slug = slugify(name!, { lower: true });

    await this.validateName(slug, true, vehicleTypeFound);

    await this.vehicleTypeRepository.update(id, {
      ...vehicleType,
      slug,
    });

    vehicleTypeFound = await this.vehicleTypeRepository.findById(id);

    return new ApiResponse(200, vehicleTypeFound);
  }

  async delete(id: string): Promise<ApiResponse> {
    await this.vehicleTypeRepository.delete(id);
    return new ApiResponse(200, 'Vehicle_type deleted successfully');
  }

  async validateName(
    slug: string,
    updated = false,
    vehicleTypeFound?: VehicleType,
  ): Promise<void> {
    const vehicleType = await this.findBySlug(slug);

    if (!updated) {
      if (vehicleType.data) {
        throw new CustomException('Vehicle type already exists');
      }
    } else if (vehicleTypeFound) {
      const isChangingSlug = slug !== vehicleTypeFound.slug;
      if (isChangingSlug && vehicleType.data) {
        throw new CustomException('Vehicle type already exists');
      }
    }
  }
}
