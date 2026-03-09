import { Vehicle } from '../vehicle.entity';
import { CreateVehicleDto } from '../../infrastructure/api/dto/create-vehicle.dto';
import { UpdateVehicleDto } from '../../infrastructure/api/dto/update-vehicle.dto';

export interface IVehicleRepository {
  findAll(): Promise<Vehicle[]>;
  findById(id: string): Promise<Vehicle | null>;
  findBySlug(slug: string): Promise<Vehicle | null>;
  create(vehicle: CreateVehicleDto): Promise<Vehicle | null>;
  update(id: string, vehicle: UpdateVehicleDto): Promise<void>;
  updateImageUrl(id: string, imageUrl: string): Promise<void>;
  delete(id: string): Promise<void>;
}
