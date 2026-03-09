import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Delete,
} from '@nestjs/common';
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

  @Put('/imageUrl/:id')
  async updateImageUrl(
    @Param('id') id: string,
    @Body('imageUrl') imageUrl: string,
  ): Promise<ApiResponse> {
    return await this.schoolService.updateImageUrl(id, imageUrl);
  }

  @Put('/inactive/:id')
  async delete(@Param('id') id: string): Promise<ApiResponse> {
    return await this.schoolService.delete(id);
  }
}
