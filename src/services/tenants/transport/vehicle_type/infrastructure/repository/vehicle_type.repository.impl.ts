import { Injectable } from '@nestjs/common';
import { IVehicleTypeRepository } from '../../domain/interface/vehicle_type.repository';
import { VehicleType } from '../../domain/vehicle_type.entity';
import { CreateVehicleTypeDto } from '../api/dto/create-vehicle_type.dto';
import { UpdateVehicleTypeDto } from '../api/dto/update-vehicle_type.dto';
import { TenantContext } from 'src/shared/tenants/tenant-context';

@Injectable()
export class VehicleTypeRepositoryImpl implements IVehicleTypeRepository {
  constructor() {}

  async findAll(): Promise<VehicleType[]> {
    const repo = TenantContext.getDataSource().getRepository(VehicleType);
    return await repo.find({ where: { isActive: true } });
  }

  async findById(id: string): Promise<VehicleType | null> {
    const repo = TenantContext.getDataSource().getRepository(VehicleType);
    return await repo.findOne({ where: { id, isActive: true } });
  }

  async findBySlug(slug: string): Promise<VehicleType | null> {
    const repo = TenantContext.getDataSource().getRepository(VehicleType);
    return await repo.findOne({ where: { slug, isActive: true } });
  }

  async create(vehicleType: CreateVehicleTypeDto): Promise<VehicleType> {
    const repo = TenantContext.getDataSource().getRepository(VehicleType);
    const newVehicleType = repo.create(vehicleType);
    return await repo.save(newVehicleType);
  }

  async update(id: string, vehicleType: UpdateVehicleTypeDto): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(VehicleType);
    await repo.update(id, vehicleType);
  }

  async delete(id: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(VehicleType);
    await repo.update(id, { isActive: false });
  }
}
