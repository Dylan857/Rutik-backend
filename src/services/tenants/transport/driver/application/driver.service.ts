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
    const users = await this.userService.findAll(this.ROLEDRIVER);
    const driversWithUserInfo = drivers.map((driver) => {
      const user = users.data.find((user) => user.id === driver.userId);
      return {
        ...driver,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        documentNumber: user.documentNumber,
        phone: user.phone,
        typeIdentification: {
          abbreviation: user.typeIdentification.abbreviation,
          name: user.typeIdentification.name,
        },
      };
    });

    return new ApiResponse(200, driversWithUserInfo);
  }

  async findById(id: string): Promise<ApiResponse> {
    const driver = await this.driverRepository.findById(id);
    const user = (await this.userService.findById(driver!.userId)).data;
    console.log(user.documentNumber);
    const driverWithUserInfo = {
      ...driver,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      documentNumber: user.documentNumber,
      phone: user.phone,
      typeIdentification: {
        abbreviation: user.typeIdentification.abbreviation,
        name: user.typeIdentification.name,
      },
    };
    return new ApiResponse(200, driverWithUserInfo);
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

    const user = await this.userService.findByEmail(driver.email);

    const driverCreated = await this.driverRepository.create({
      ...driver,
      id: (await user).data.id,
    });
    return new ApiResponse(200, driverCreated);
  }

  async update(id: string, driver: UpdateDriverDto): Promise<ApiResponse> {
    const driverUpdated = await this.driverRepository.update(id, driver);
    return new ApiResponse(200, driverUpdated);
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

  async updateImageUrl(id: string, imageUrl: string): Promise<ApiResponse> {
    await this.driverRepository.updateImageUrl(id, imageUrl);
    return new ApiResponse(200, (await this.findById(id)).data);
  }

  async delete(id: string): Promise<ApiResponse> {
    await this.driverRepository.delete(id);
    return new ApiResponse(200, 'Driver deleted successfully');
  }
}
