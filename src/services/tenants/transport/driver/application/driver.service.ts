import { Inject, Injectable } from '@nestjs/common';
import { IDriverRepository } from '../domain/interface/driver.repository';
import { ApiResponse } from 'src/shared/response/api-response';
import { CustomException } from 'src/shared/exceptions/custom-exception';
import { CreateDriverDto } from '../infrastructure/api/dto/create-driver.dto';
import { UpdateDriverDto } from '../infrastructure/api/dto/update-driver.dto';
import { UserService } from 'src/services/core/user/application/user.service';
import { AssignDriverToSchoolDto } from '../infrastructure/api/dto/assign-driver-to-school.dto';
import { SchoolService } from 'src/services/tenants/education/school/application/school.service';
import { validate as isUuid } from 'uuid';

@Injectable()
export class DriverService {
  private readonly ROLEDRIVER = 2;

  constructor(
    @Inject('DRIVERREPOSITORY')
    private readonly driverRepository: IDriverRepository,
    private readonly userService: UserService,
    private readonly SchoolService: SchoolService,
  ) {}

  async findAll(): Promise<ApiResponse> {
    const drivers = await this.driverRepository.findAll();
    return new ApiResponse(200, drivers);
  }

  async findById(id: string): Promise<ApiResponse> {
    const driver = await this.driverRepository.findById(id);
    return new ApiResponse(200, driver);
  }

  async findBySchoolId(schoolId: string): Promise<ApiResponse> {
    const driver = await this.driverRepository.findBySchoolId(schoolId);
    return new ApiResponse(200, driver);
  }

  async create(driver: CreateDriverDto): Promise<ApiResponse> {
    await this.userService.create({
      ...driver,
      roleId: this.ROLEDRIVER,
      clientId: driver.clientId,
      password: driver.documentNumber,
      mustChangePassword: true,
    });

    const user = this.userService.findByEmail(driver.email);

    await this.driverRepository.create({
      ...driver,
      id: (await user).data.id,
    });
    return new ApiResponse(200, 'Driver created successfully');
  }

  async update(id: string, driver: UpdateDriverDto): Promise<ApiResponse> {
    throw new CustomException('Driver not found', 404);
  }

  async assignDriverToSchool(
    assignDriverToSchool: AssignDriverToSchoolDto,
  ): Promise<ApiResponse> {
    const invalidId = assignDriverToSchool.schoolIds.find((id) => !isUuid(id));
    if (invalidId) {
      throw new CustomException('School not found');
    }

    const schools = await Promise.all(
      assignDriverToSchool.schoolIds.map((id) =>
        this.SchoolService.findById(id),
      ),
    );

    if (schools.some((school) => !school.data)) {
      throw new CustomException('School not found');
    }

    await this.driverRepository.assignDriverToSchool(assignDriverToSchool);
    return new ApiResponse(200, 'Driver associated to school');
  }
}
