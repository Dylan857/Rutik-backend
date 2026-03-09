import { Controller, Get, Post, Put, Body, Param, Req } from '@nestjs/common';
import { DriverService } from '../../../application/driver.service';
import { CreateDriverDto } from '../dto/create-driver.dto';
import { UpdateDriverDto } from '../dto/update-driver.dto';
import { ApiResponse } from 'src/shared/response/api-response';
import { AssignDriverToSchoolDto } from '../dto/assign-driver-to-school.dto';

@Controller('driver')
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    return await this.driverService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse> {
    return await this.driverService.findById(id);
  }

  @Post()
  async create(
    @Body() driver: CreateDriverDto,
    @Req() request,
  ): Promise<ApiResponse> {
    const clientId = (request as any).clientId;
    return await this.driverService.create({
      ...driver,
      clientId: clientId,
    });
  }

  @Post('/assign_driver_to_school')
  async assignDriverToSchool(
    @Body() assignDriverToSchool: AssignDriverToSchoolDto,
  ) {
    return await this.driverService.assignDriverToSchool(assignDriverToSchool);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() driver: UpdateDriverDto,
  ): Promise<ApiResponse> {
    return await this.driverService.update(id, driver);
  }

  @Put('/imageUrl/:id')
  async updateImageUrl(
    @Param('id') id: string,
    @Body('imageUrl') imageUrl: string,
  ): Promise<ApiResponse> {
    return await this.driverService.updateImageUrl(id, imageUrl);
  }

  @Put('/inactive/:id')
  async delete(@Param('id') id: string): Promise<ApiResponse> {
    return await this.driverService.delete(id);
  }
}
