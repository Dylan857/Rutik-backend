import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { SchoolService } from '../../../application/school.service';
import { CreateSchoolDto } from '../dto/create-school.dto';
import { UpdateSchoolDto } from '../dto/update-school.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('school')
export class SchoolController {
  constructor(private readonly schoolService: SchoolService) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    return await this.schoolService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse> {
    return await this.schoolService.findById(id);
  }

  @Post()
  async create(@Body() school: CreateSchoolDto): Promise<ApiResponse> {
    return await this.schoolService.create(school);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() school: UpdateSchoolDto,
  ): Promise<ApiResponse> {
    return await this.schoolService.update(id, school);
  }
}
