import { Injectable } from '@nestjs/common';
import { IVehicleRepository } from '../../domain/interface/vehicle.repository';
import { Vehicle } from '../../domain/vehicle.entity';
import { CreateVehicleDto } from '../api/dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../api/dto/update-vehicle.dto';
import { TenantContext } from 'src/shared/tenants/tenant-context';

@Injectable()
export class VehicleRepositoryImpl implements IVehicleRepository {
  constructor() {}

  async findAll(): Promise<Vehicle[]> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);
    return await repo.find({
      where: { isActive: true },
      relations: {
        vehicleType: true,
      },
    });
  }

  async findById(id: string): Promise<Vehicle | null> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);
    return await repo.findOne({
      where: { id, isActive: true },
      relations: {
        vehicleType: true,
      },
    });
  }

  async findBySlug(slug: string): Promise<Vehicle | null> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);
    return await repo.findOne({ where: { slug, isActive: true } });
  }

  async create(vehicle: CreateVehicleDto): Promise<Vehicle | null> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);
    const newVehicleType = repo.create({
      ...vehicle,
      vehicleType: { id: vehicle.vehicleTypeId },
    });
    const vehicleSaved = await repo.save(newVehicleType);
    return this.findById(vehicleSaved.id);
  }

  async update(id: string, vehicle: UpdateVehicleDto): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);

    const entity = await repo.findOneBy({ id });

    repo.merge(entity!, {
      ...vehicle,
      vehicleType: { id: vehicle.vehicleTypeId },
    });

    await repo.save(entity!);
  }

  async updateImageUrl(id: string, imageUrl: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);
    await repo.update(id, { imageUrl });
  }

  async delete(id: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Vehicle);
    repo.update(id, { isActive: false });
  }
}
