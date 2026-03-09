import { Driver } from '../entities/driver.entity';
import { CreateDriverDto } from '../../infrastructure/api/dto/create-driver.dto';
import { UpdateDriverDto } from '../../infrastructure/api/dto/update-driver.dto';
import { AssignDriverToSchoolDto } from '../../infrastructure/api/dto/assign-driver-to-school.dto';

export interface IDriverRepository {
    findAll(): Promise<Driver[]>;
    findById(id: string): Promise<Driver | null>;
    findBySchoolId(schoolId: string);
    create(driver: CreateDriverDto): Promise<Driver>;
    update(id: string, driver: UpdateDriverDto): Promise<void>;
    updateImageUrl(id: string, imageUrl: string): Promise<void>;
    delete(id: string): Promise<void>;
    assignDriverToSchool(assignDriverToSchoolDto: AssignDriverToSchoolDto): Promise<void>
}