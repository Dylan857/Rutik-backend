import { Injectable } from '@nestjs/common';
import { IDriverRepository } from '../../domain/interface/driver.repository';
import { Driver } from '../../domain/entities/driver.entity';
import { CreateDriverDto } from '../api/dto/create-driver.dto';
import { UpdateDriverDto } from '../api/dto/update-driver.dto';
import { TenantContext } from 'src/shared/tenants/tenant-context';
import { AssignDriverToSchoolDto } from '../api/dto/assign-driver-to-school.dto';
import { DriverSchool } from '../../domain/entities/driver-school.entity';

@Injectable()
export class DriverRepositoryImpl implements IDriverRepository {
  constructor() {}

  async findAll(): Promise<Driver[]> {
    const repo = TenantContext.getDataSource().getRepository(Driver);
    return await repo.find({
      where: { isActive: true },
    });
  }

  async findById(id: string): Promise<Driver | null> {
    const repo = TenantContext.getDataSource().getRepository(Driver);
    return await repo
      .createQueryBuilder('driver')
      .innerJoinAndSelect('driver.driverSchools', 'driverSchool')
      .innerJoinAndSelect('driver.vehicle', 'vehicle')
      .innerJoinAndSelect('vehicle.vehicleType', 'vehicleType')
      .innerJoinAndSelect('driverSchool.school', 'school')
      .where('driver.userId = :id', { id })
      .getOne();
  }

  async findBySchoolId(schoolId: string): Promise<Driver | null> {
    const repo = TenantContext.getDataSource().getRepository(Driver);

    return await repo
      .createQueryBuilder('driver')
      .innerJoin('driver.driverSchools', 'driverSchool')
      .where('driverSchool.schoolId = :schoolId', { schoolId })
      .getOne();
  }

  async create(driver: CreateDriverDto): Promise<Driver> {
    const repo = TenantContext.getDataSource().getRepository(Driver);
    const newDriver = await repo.create({
      ...driver,
      userId: driver.id,
      vehicle: { id: driver.vehicleId },
    });
    return await repo.save(newDriver);
  }

  async update(id: string, driver: UpdateDriverDto): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Driver);
    await repo.update(id, driver);
  }

  async updateImageUrl(id: string, imageUrl: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Driver);
    await repo.update(id, { imageUrl });
  }

  async delete(id: string): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(Driver);
    await repo.delete(id);
  }

  async assignDriverToSchool(
    assignDriverToSchoolDto: AssignDriverToSchoolDto,
  ): Promise<void> {
    const repo = TenantContext.getDataSource().getRepository(DriverSchool);

    const drivers = assignDriverToSchoolDto.schoolIds.map((schoolId) =>
      repo.create({
        driver: { userId: assignDriverToSchoolDto.driverId },
        school: { id: schoolId },
      }),
    );

    await repo.save(drivers);
  }
}
