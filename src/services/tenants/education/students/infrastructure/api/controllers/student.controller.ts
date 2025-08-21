import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { StudentsService } from '../../../application/student.service';
import { CreateStudentsDto } from '../dto/create-student.dto';
import { UpdateStudentsDto } from '../dto/update-student.dto';
import { ApiResponse } from 'src/shared/response/api-response';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    return await this.studentsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ApiResponse> {
    return await this.studentsService.findById(id);
  }

  @Post()
  async create(@Body() students: CreateStudentsDto): Promise<ApiResponse> {
    return await this.studentsService.create(students);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() students: UpdateStudentsDto,
  ): Promise<ApiResponse> {
    return await this.studentsService.update(id, students);
  }
}
