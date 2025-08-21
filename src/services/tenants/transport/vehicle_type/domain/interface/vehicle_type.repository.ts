import { VehicleType } from '../vehicle_type.entity';
import { CreateVehicleTypeDto } from '../../infrastructure/api/dto/create-vehicle_type.dto';
import { UpdateVehicleTypeDto } from '../../infrastructure/api/dto/update-vehicle_type.dto';

export interface IVehicleTypeRepository {
    findAll(): Promise<VehicleType[]>;
    findById(id: string): Promise<VehicleType | null>;
    findBySlug(slug: string): Promise<VehicleType | null>
    create(vehicleType: CreateVehicleTypeDto): Promise<void>;
    update(id: string, vehicle_type: UpdateVehicleTypeDto): Promise<void>;
    delete(id: string): Promise<void>;
}